// Depois do build: completa a configuração da Cloudflare.
import { appendFile, copyFile, readFile, writeFile } from "node:fs/promises";

const regras = [
  ["/assets/*", "public, max-age=31536000, immutable"],
  ["/images/*", "public, max-age=86400"],
];
await appendFile(
  "dist/client/_headers",
  regras.map(([caminho, valor]) => `\n${caminho}\n  cache-control: ${valor}\n`).join(""),
);

for (const f of ["entrada.mjs", "endereco.mjs"]) await copyFile(`cloudflare/${f}`, `dist/server/${f}`);

const arquivo = "dist/server/wrangler.json";
const config = JSON.parse(await readFile(arquivo, "utf8"));
await writeFile(
  arquivo,
  JSON.stringify({ ...config, main: "entrada.mjs", name: "vidagua", workers_dev: true, routes: ["vidagua.com.br/*", "www.vidagua.com.br/*"].map((pattern) => ({ pattern, zone_name: "vidagua.com.br" })) }, null, 2),
);
console.log("Pronto para publicar.");
