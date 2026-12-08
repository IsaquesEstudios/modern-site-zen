import type { FormEvent } from "react";

const TURNSTILE_SITE_KEY = "0x4AAAAAAGldyssik7op0rqM";

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  execute: (id: string) => void;
};
declare global {
  interface Window { turnstile?: Turnstile }
}

let scriptPromise: Promise<Turnstile> | null = null;
function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  scriptPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile")));
    s.onerror = () => { scriptPromise = null; reject(new Error("Não foi possível carregar a verificação anti-spam.")); };
    document.head.appendChild(s);
  });
  return scriptPromise;
}

/** Gera um token Turnstile (normalmente invisível; mostra desafio só se necessário). */
async function getTurnstileToken(form: HTMLFormElement): Promise<string> {
  const ts = await loadTurnstile();
  let box = form.querySelector<HTMLDivElement>("[data-turnstile]");
  if (!box) {
    box = document.createElement("div");
    box.dataset["turnstile"] = "";
    form.appendChild(box);
  }
  return new Promise((resolve, reject) => {
    const opts = {
      sitekey: TURNSTILE_SITE_KEY,
      execution: "execute",
      appearance: "interaction-only",
      language: "pt-br",
      callback: (t: string) => resolve(t),
      "error-callback": () => reject(new Error("Falha na verificação anti-spam. Tente novamente.")),
      "expired-callback": () => reject(new Error("Verificação expirada. Tente novamente.")),
    };
    box.innerHTML = "";
    const id = ts.render(box, opts);
    ts.execute(id);
  });
}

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
    if (typeof v === "string" && k !== "cf-turnstile-response") campos[k] = v;
  });
  const original = btn?.textContent ?? "";
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Enviando...";
  }
  status.textContent = "";
  try {
    const turnstileToken = await getTurnstileToken(form);
    const res = await fetch("/api/contato", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pagina: `${document.title} (${location.pathname})`, campos, turnstileToken }),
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
