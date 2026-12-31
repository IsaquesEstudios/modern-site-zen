// Porta de entrada na Cloudflare: cuida do endereço oficial; o resto é o site.
import site from "./index.js";
import { desvio } from "./endereco.mjs";

export * from "./index.js";

export default {
  ...site,
  async fetch(request, env, ctx) {
    const destino = desvio(request.url);
    if (destino) return Response.redirect(destino, 301);
    const resposta = await site.fetch(request, env, ctx);
    if (!new URL(request.url).hostname.endsWith(".workers.dev")) return resposta;
    // Endereço provisório: fora do Google.
    const provisoria = new Response(resposta.body, resposta);
    provisoria.headers.set("x-robots-tag", "noindex");
    return provisoria;
  },
};
