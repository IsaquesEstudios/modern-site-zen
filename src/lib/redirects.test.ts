import { describe, expect, it } from "vitest";
import { redirectFor } from "./redirects";

describe("redirecionamentos 301 por assunto", () => {
  it("outorga/legalização vai para monitoramento de poço", () => {
    expect(redirectFor("/outorga-poco-artesiano")).toBe("/servicos/monitoramento-poco-artesiano");
  });
  it("artigo antigo de bomba dosadora vai para o produto", () => {
    expect(redirectFor("/blog/bomba-dosadora-otimize-processos")).toBe("/produtos/bomba-dosadora-agua");
  });
  it("tag com espaços vai para o tema", () => {
    expect(redirectFor("/blog-tags/abrandador%20de%20agua")).toBe("/produtos/abrandador-de-agua");
  });
  it("prefixo interno /_site é removido", () => {
    expect(redirectFor("/_site/contato")).toBe("/contato");
  });
  it("página atual desconhecida não redireciona", () => {
    expect(redirectFor("/nada-a-ver/x")).toBeNull();
  });
});
