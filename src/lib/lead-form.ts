import type { FormEvent } from "react";

/** Envia qualquer formulário do site para /api/contato (Resend). */
export async function submitLead(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const form = e.currentTarget;
  const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  let status = form.querySelector<HTMLParagraphElement>("[data-lead-status]");
  if (!status) {
    status = document.createElement("p");
    status.dataset["leadStatus"] = "";
    status.setAttribute("role", "status");
    status.className = "text-sm font-semibold";
    form.appendChild(status);
  }
  const campos: Record<string, string> = {};
  new FormData(form).forEach((v, k) => {
    if (typeof v === "string") campos[k] = v;
  });
  const original = btn?.textContent ?? "";
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Enviando...";
  }
  status.textContent = "";
  try {
    const res = await fetch("/api/contato", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pagina: `${document.title} (${location.pathname})`, campos }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) throw new Error(data.error || "Não foi possível enviar agora.");
    form.reset();
    status.className = "text-sm font-semibold text-primary";
    status.textContent = "Mensagem enviada com sucesso! Em breve entraremos em contato.";
  } catch (err) {
    status.className = "text-sm font-semibold text-foreground";
    status.textContent = err instanceof Error ? err.message : "Erro ao enviar.";
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = original;
    }
  }
}
