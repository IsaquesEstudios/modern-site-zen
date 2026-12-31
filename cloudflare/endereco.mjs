const OFICIAL = "www.vidagua.com.br";
const OUTRO = "vidagua.com.br";

/** Um endereço só: o outro domínio e o http levam ao oficial, para o Google não ver cópias. */
export function desvio(endereco) {
  const url = new URL(endereco);
  if (url.hostname !== OUTRO && (url.hostname !== OFICIAL || url.protocol === "https:")) return null;
  return `https://${OFICIAL}${url.pathname}${url.search}`;
}
