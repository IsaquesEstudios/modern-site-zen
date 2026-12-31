import type { PageDef } from "./site";

/**
 * Postagens gravadas pelo painel em src/data/postagens, um arquivo JSON para cada uma.
 * O arquivo tem duas partes: `resumo`, usado nas listas, e `html`, o texto já conferido.
 */
export type Resumo = {
  slug: string;
  titulo: string;
  descricao: string;
  /** AAAA-MM-DD */
  data: string;
  categoria: string;
  capa: { src: string; alt: string };
};

/** O que a lista do blog, a página inicial e a coluna lateral mostram. */
export type Cartao = {
  cat: string;
  title: string;
  body: string;
  to: string;
  image: string;
  alt: string;
  date?: string;
};

const resumos = import.meta.glob<Resumo>("../data/postagens/*.json", { eager: true, import: "resumo" });
// Lido à parte e só quando a página abre, para os textos não pesarem no site inteiro.
const textos = import.meta.glob<string>("../data/postagens/*.json", { query: "?raw", import: "default" });

export const porData = (l: Resumo[]) =>
  [...l].sort((a, b) => b.data.localeCompare(a.data) || a.slug.localeCompare(b.slug));

export const POSTAGENS = porData(Object.values(resumos));

export async function abrirPostagem(slug: string) {
  const resumo = POSTAGENS.find((p) => p.slug === slug);
  const texto = resumo && textos[`../data/postagens/${slug}.json`];
  if (!texto) return null;
  return { resumo, html: (JSON.parse(await texto()) as { html: string }).html };
}

const endereco = (slug: string) => `/blog/${slug}`;

export const cartao = (p: Resumo): Cartao => ({
  cat: p.categoria,
  title: p.titulo,
  body: p.descricao,
  to: endereco(p.slug),
  image: p.capa.src,
  alt: p.capa.alt,
  date: p.data,
});

export const enderecosDoMapa = (l: Resumo[] = POSTAGENS) => l.map((p) => endereco(p.slug));

export const pagina = (p: Resumo): PageDef => ({
  slug: `blog/${p.slug}`,
  nav: p.titulo,
  type: "Blog",
  priority: "Média",
  keyword: p.titulo,
  secondary: [],
  title: p.titulo,
  description: p.descricao,
  h1: p.titulo,
  intro: p.descricao,
  sections: [],
});

const MESES = "janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro".split(" ");
export function dataPorExtenso(iso: string) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return `${dia} de ${MESES[(mes ?? 1) - 1]} de ${ano}`;
}
