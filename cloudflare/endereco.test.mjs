import { expect, it } from "vitest";
import { desvio } from "./endereco.mjs";

it("tudo leva ao endereço oficial, com www e https", () => {
  expect(desvio("https://vidagua.com.br/blog?a=1")).toBe("https://www.vidagua.com.br/blog?a=1");
  expect(desvio("http://vidagua.com.br/")).toBe("https://www.vidagua.com.br/");
  expect(desvio("http://www.vidagua.com.br/contato")).toBe("https://www.vidagua.com.br/contato");
});
it("o oficial e o provisório não desviam", () => {
  expect(desvio("https://www.vidagua.com.br/blog")).toBeNull();
  expect(desvio("https://vidagua.isaquesestudios.workers.dev/blog")).toBeNull();
});
