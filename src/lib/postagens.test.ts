import { describe, expect, it } from "vitest";
import { cartao, enderecosDoMapa, pagina, porData, type Resumo } from "./postagens";
import { articleSchema } from "./schema";
import { headFor } from "./site";

const p = (slug: string, data: string): Resumo => ({
  slug, data, titulo: `Título de ${slug}`, descricao: "Descrição da postagem.", categoria: "Manutenção",
  capa: { src: `/images/blog/${slug}.jpg`, alt: "Imagem ilustrativa: filtro" },
});

describe("postagens do painel", () => {
  it("a mais nova vem primeiro", () => {
    expect(porData([p("a", "2026-12-01"), p("b", "2026-12-30")]).map((x) => x.slug)).toEqual(["b", "a"]);
  });
  it("vira cartão da lista, com endereço em /blog", () => {
    expect(cartao(p("a", "2026-12-01"))).toMatchObject({ to: "/blog/a", cat: "Manutenção", title: "Título de a", image: "/images/blog/a.jpg", date: "2026-12-01" });
  });
  it("entra no mapa do site", () => {
    expect(enderecosDoMapa([p("a", "2026-12-01")])).toEqual(["/blog/a"]);
  });
  it("a página tem título, endereço oficial completo e imagem própria", () => {
    const h = headFor(pagina(p("a", "2026-12-01")));
    expect(h.links).toContainEqual({ rel: "canonical", href: "https://www.vidagua.com.br/blog/a" });
    expect(h.meta).toContainEqual({ title: "Título de a" });
  });
  it("o Google recebe data e imagem do artigo", () => {
    const x = p("a", "2026-12-01");
    expect(articleSchema(pagina(x), "/blog/a", cartao(x))).toMatchObject({ headline: "Título de a", datePublished: "2026-12-01", image: "https://www.vidagua.com.br/images/blog/a.jpg" });
  });
});
