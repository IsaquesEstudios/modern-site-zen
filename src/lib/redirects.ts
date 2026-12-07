// Redirecionamentos 301 dos endereços do site antigo para a página nova do mesmo assunto.
const EXACT: Record<string, string> = {
  "/empresa": "/sobre",
  "/informacoes": "/sobre",
  "/mapa-site": "/",
  "/index.php": "/",
  "/index.htm": "/",
  "/produtos.htm": "/produtos",
  "/maps": "/contato",
  "/autor/admin": "/blog",
  "/autor/redator": "/blog",
  "/autor/vidagua": "/blog",
  "/admin": "/blog",
  "/redator": "/blog",
  "/abrandador-agua": "/produtos/abrandador-de-agua",
  "/valvula-abrandadora": "/produtos/abrandador-de-agua",
  "/manutencao-abrandador": "/servicos/manutencao-sistemas-tratamento",
  "/desmineralizador-agua": "/produtos/desmineralizador-de-agua",
  "/desmineralizador-agua-industrial": "/produtos/desmineralizador-de-agua",
  "/desmineralizacao-da-agua-caldeiras": "/produtos/desmineralizador-de-agua",
  "/bomba-dosadora": "/produtos/bomba-dosadora-agua",
  "/bomba-dosadora-cloro-preco": "/produtos/bomba-dosadora-cloro",
  "/dosadora-cloro-poco-artesiano": "/produtos/bomba-dosadora-cloro",
  "/elementos-filtrantes-agua": "/produtos/filtros-de-agua",
  "/filtro-areia-agua-potavel": "/produtos/filtros-de-agua",
  "/filtro-areia-tratamento-agua": "/produtos/filtros-de-agua",
  "/filtro-carvao-ativado-tratamento-agua": "/produtos/filtros-de-agua",
  "/filtro-central-agua": "/produtos/filtros-de-agua",
  "/filtro-estacao-tratamento-agua": "/produtos/filtros-de-agua",
  "/filtro-poco-artesiano": "/produtos/filtros-de-agua",
  "/filtro-remocao-ferro-manganes": "/produtos/filtros-de-agua",
  "/filtro-tratamento-agua-poco-artesiano": "/produtos/filtros-de-agua",
  "/filtracao-remocao-impurezas-agua": "/produtos/filtros-de-agua",
  "/valvula-filtro-tratamento-agua": "/produtos/filtros-de-agua",
  "/manutencao-filtro-agua": "/servicos/manutencao-sistemas-tratamento",
  "/manutencao de filtro de agua": "/servicos/manutencao-sistemas-tratamento",
  "/produtos/elementos-filtrantes": "/produtos/filtros-de-agua",
  "/carvao-ativado-tratamento-agua": "/produtos/produtos-quimicos-agua",
  "/cloro-tratamento-agua": "/produtos/produtos-quimicos-agua",
  "/soda-tratamento-agua": "/produtos/produtos-quimicos-agua",
  "/zeolita-tratamento-agua": "/produtos/produtos-quimicos-agua",
  "/produtos-quimicos-tratamento-agua": "/produtos/produtos-quimicos-agua",
  "/produtos/produtos-quimicos": "/produtos/produtos-quimicos-agua",
  "/produtos/estacao-de-tratamento-de-agua-de-poco-artesiano": "/servicos/tratamento-de-agua",
  "/produtos/estacao-de-tratamento-de-agua-de-poco-cacimba-mina-rebaixamento-de-lencol-freatico": "/servicos/tratamento-de-agua",
  "/produtos/conheca-a-estacao-para-tratamento-de-agua-de-rios-e-lagos": "/servicos/tratamento-de-agua",
  "/analise-agua": "/servicos/analise-de-agua",
  "/analise-agua-tratada": "/servicos/analise-de-agua",
  "/analise-potabilidade-agua-segundo-portaria-888": "/servicos/analise-de-agua",
  "/analise-potabilidade-agua-segundo-portaria-2914": "/servicos/analise-de-agua",
  "/servicos/analise-de-agua-portaria-888": "/servicos/analise-de-agua",
  "/servicos/analise-de-agua-ss-65": "/servicos/analise-de-agua",
  "/servicos/contrato-de-monitoramento-da-qualidade-de-agua-de-poco-artesiano": "/servicos/monitoramento-poco-artesiano",
  "/servicos/contrato-de-monitoramento-de-equipamento-de-tratamento-de-agua": "/servicos/manutencao-sistemas-tratamento",
  "/monitoramento-poco-artesiano": "/servicos/monitoramento-poco-artesiano",
  "/tratamento-agua-reuso": "/servicos/agua-de-reuso",
  "/sistemas-purificacao-agua-industrial": "/servicos/tratamento-de-agua-industrial",
  "/tratamento-agua-industrias": "/servicos/tratamento-de-agua-industrial",
  "/tratamento de agua para industrias": "/servicos/tratamento-de-agua-industrial",
  "/sistema-tratamento-agua": "/servicos/tratamento-de-agua",
  "/sistema de tratamento de agua": "/servicos/tratamento-de-agua",
  "/sistema-tratamento-agua-poco-artesiano": "/servicos/tratamento-de-agua",
  "/tratamento-agua-poco-artesiano": "/servicos/tratamento-de-agua",
  "/tratamento-agua-condominios": "/tratamento-agua-comercial",
  "/tratamento de agua para condominios": "/tratamento-agua-comercial",
  "/tratamento-agua-hoteis": "/tratamento-agua-hotel",
  "/tratamento-agua-remocao-dureza": "/agua-dura",
  "/tratamento-agua-remocao-ferro": "/agua-com-ferro-manganes",
};

const POCO = "/servicos/monitoramento-poco-artesiano";
for (const p of [
  "/outorga-poco-artesiano", "/outorga-pocos-artesianos-sp", "/outorga para poco artesiano",
  "/legalizacao-pocos-artesianos", "/legalizacao-pocos-artesianos-sp",
  "/regularizacao-pocos-artesianos", "/regularizacao-pocos-artesianos-sp",
  "/dispensa-outorga-poco", "/dispensa-outorga-recursos-hidricos",
  "/cadastro-poco-artesiano-vigilancia-sanitaria",
]) EXACT[p] = POCO;

// Regras por assunto (ordem importa: mais específicas primeiro).
const TOPICS: [RegExp, string][] = [
  [/clor.*(bomba|dosador)|(bomba|dosador).*clor/, "/produtos/bomba-dosadora-cloro"],
  [/bomba|dosador/, "/produtos/bomba-dosadora-agua"],
  [/manutencao.*filtro|manutencao.*(sistema|equipamento)/, "/servicos/manutencao-sistemas-tratamento"],
  [/outorga|legaliza|regulariza|cadastro.*poco/, POCO],
  [/abrandador/, "/produtos/abrandador-de-agua"],
  [/desmineraliz/, "/produtos/desmineralizador-de-agua"],
  [/filtr/, "/produtos/filtros-de-agua"],
  [/quimic/, "/produtos/produtos-quimicos-agua"],
  [/sistemas?-de-tratamento|sistema-eficiente/, "/servicos/tratamento-de-agua"],
  [/analise|potabilidade|qualidade/, "/servicos/analise-de-agua"],
  [/condominio/, "/tratamento-agua-comercial"],
  [/hote/, "/tratamento-agua-hotel"],
  [/reuso/, "/servicos/agua-de-reuso"],
  [/industri/, "/servicos/tratamento-de-agua-industrial"],
  [/dureza/, "/agua-dura"],
  [/ferro|mangan/, "/agua-com-ferro-manganes"],
  [/tratamento/, "/servicos/tratamento-de-agua"],
];

function normalize(pathname: string): string {
  let p = pathname;
  try { p = decodeURIComponent(p); } catch { /* mantém */ }
  p = p.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  if (p.length > 1) p = p.replace(/\/+$/, "");
  return p;
}

/** Retorna o destino do 301 para um endereço antigo, ou null se não houver. */
export function redirectFor(pathname: string): string | null {
  const p = normalize(pathname);
  if (p.startsWith("/_site/")) return p.slice("/_site".length);
  if (p === "/_site") return "/";
  const exact = EXACT[p];
  if (exact) return exact;
  if (p.startsWith("/blog/") || p.startsWith("/blog-tags/") || !p.slice(1).includes("/")) {
    const slug = p.replace(/^\/(blog|blog-tags)\//, "/");
    for (const [re, to] of TOPICS) if (re.test(slug)) return to;
    if (p.startsWith("/blog/") || p.startsWith("/blog-tags/") || p.startsWith("/autor")) return "/blog";
  }
  if (p.startsWith("/autor/")) return "/blog";
  return null;
}
