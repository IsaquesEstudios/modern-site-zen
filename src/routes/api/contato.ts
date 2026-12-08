import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const TO = "vidagua@vidagua.com.br";
const FROM = "Vid'Água <contato@envio.vidagua.com.br>";

const LABELS: Record<string, string> = {
  nome: "Nome",
  email: "E-mail",
  telefone: "WhatsApp / Telefone",
  whatsapp: "WhatsApp",
};

const schema = z.object({
  pagina: z.string().trim().max(300).default(""),
  turnstileToken: z.string().max(4096).default(""),
  campos: z.record(z.string().max(80), z.string().trim().max(3000)).refine((c) => Object.keys(c).length <= 30),
});

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const label = (k: string) => LABELS[k] ?? k.charAt(0).toUpperCase() + k.slice(1).replace(/[-_]/g, " ");

export const Route = createFileRoute("/api/contato")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env["RESEND_API_KEY"];
        if (!apiKey) return Response.json({ error: "Envio não configurado." }, { status: 500 });

        let parsed;
        try {
          parsed = schema.safeParse(await request.json());
        } catch {
          return Response.json({ error: "Dados inválidos." }, { status: 400 });
        }
        if (!parsed.success) return Response.json({ error: "Dados inválidos." }, { status: 400 });
        const { pagina, campos, turnstileToken } = parsed.data;

        // Honeypot anti-spam
        if (campos["site"]) return Response.json({ ok: true });
        delete campos["site"];

        // Cloudflare Turnstile
        const tsSecret = process.env["TURNSTILE_SECRET_KEY"];
        if (!tsSecret) return Response.json({ error: "Verificação anti-spam não configurada." }, { status: 500 });
        if (!turnstileToken) return Response.json({ error: "Verificação anti-spam ausente." }, { status: 400 });
        const body = new URLSearchParams({ secret: tsSecret, response: turnstileToken });
        const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
        if (ip) body.set("remoteip", ip);
        const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body })
          .then((r) => r.json() as Promise<{ success?: boolean }>)
          .catch(() => ({ success: false }));
        if (!verify.success) return Response.json({ error: "Não foi possível confirmar que você não é um robô. Tente novamente." }, { status: 403 });

        const nome = campos["nome"] ?? "";
        const email = campos["email"] ?? "";
        const fone = campos["telefone"] ?? campos["whatsapp"] ?? "";
        if (!nome) return Response.json({ error: "Informe seu nome." }, { status: 400 });
        if (!email && !fone) return Response.json({ error: "Informe um e-mail ou telefone." }, { status: 400 });
        const emailOk = email ? z.string().email().safeParse(email).success : false;
        if (email && !emailOk) return Response.json({ error: "E-mail inválido." }, { status: 400 });

        const rows = Object.entries(campos)
          .filter(([, v]) => v)
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 12px;font-weight:bold;vertical-align:top">${esc(label(k))}</td><td style="padding:6px 12px;white-space:pre-wrap">${esc(v)}</td></tr>`,
          )
          .join("");
        const html = `<h2>Novo contato pelo site</h2><table>${rows}<tr><td style="padding:6px 12px;font-weight:bold">Página</td><td style="padding:6px 12px">${esc(pagina || "-")}</td></tr></table>`;
        const text = Object.entries(campos).map(([k, v]) => `${label(k)}: ${v}`).join("\n") + `\nPágina: ${pagina}`;

        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: FROM,
            to: [TO],
            subject: `Novo contato pelo site — ${nome}`.slice(0, 200),
            html,
            text,
            ...(emailOk ? { reply_to: email } : {}),
          }),
        });
        if (!res.ok) {
          console.error(`Resend falhou [${res.status}]: ${await res.text()}`);
          return Response.json({ error: "Não foi possível enviar agora. Tente pelo WhatsApp." }, { status: 502 });
        }
        return Response.json({ ok: true });
      },
    },
  },
});
