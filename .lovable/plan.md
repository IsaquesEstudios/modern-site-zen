# Redirecionamento 301 dos links antigos, por assunto

## O que muda
Cada endereço antigo da tabela do Search Console (129 links) e da planilha anterior (62 regras) passa a responder com 301 ("mudou de endereço para sempre") e leva para a página nova do **mesmo assunto**. Nada vai para a página inicial só para "tapar buraco".

## Para onde vai cada assunto
| Assunto do link antigo | Página nova |
| --- | --- |
| Análise de água, potabilidade, Portaria 888/2914, SS-65 | /servicos/analise-de-agua |
| Bomba dosadora (geral) | /produtos/bomba-dosadora-agua (Produtos Químicos) |
| Bomba/dosadora de cloro | /produtos/bomba-dosadora-cloro |
| Filtros, filtro de areia, carvão, elementos filtrantes, válvula de filtro | /produtos/filtros-de-agua |
| Manutenção de filtro / de equipamentos | /servicos/manutencao-sistemas-tratamento |
| Abrandador, válvula abrandadora | /produtos/abrandador-de-agua |
| Desmineralizador, caldeiras | /produtos/desmineralizador-de-agua |
| Produtos químicos, cloro, soda, zeólita | /produtos/produtos-quimicos-agua |
| Sistema/estação de tratamento, poço, cacimba, rios | /servicos/tratamento-de-agua |
| Tratamento industrial, purificação industrial | /servicos/tratamento-de-agua-industrial |
| Reúso | /servicos/agua-de-reuso |
| Condomínios | /tratamento-agua-comercial |
| Hotéis | /tratamento-agua-hotel |
| Dureza | /agua-dura |
| Ferro e manganês | /agua-com-ferro-manganes |
| Outorga, legalização, regularização, cadastro de poço | /servicos/monitoramento-poco-artesiano (assunto mais próximo do que vocês fazem) |
| Monitoramento de poço / qualidade | página de monitoramento correspondente |
| Empresa, informações | /sobre |
| Artigos antigos do blog | página do mesmo tema acima (ex.: artigo de bomba dosadora vai para a bomba dosadora); só os sem tema claro vão para /blog |
| Tags do blog (`/blog-tags/...`) e versões com espaço (`/analise de agua`) | página do tema da tag |
| Autor, Admin, Redator, mapa do site, index.php, produtos.htm, maps | /blog, /produtos ou página inicial, conforme o caso |
| Endereços com `/_site/...` (erro de endereço interno) | a mesma página, sem o `/_site` |

## Ajuste em relação à planilha anterior
A planilha mandava os links de outorga e legalização para "manutencao-poco-artesiano". Como vocês não fazem manutenção de poço, eles vão para Monitoramento de Poço Artesiano.

## Verificação
- Testar todos os links antigos: cada um deve responder 301 e cair numa página que abre normalmente (sem página "não encontrada" e sem redirecionamento em cadeia).
- Conferir que nenhuma página atual do site foi afetada.

## Detalhes técnicos
- Novo `src/lib/redirects.ts`: mapa exato `antigo → novo` + regras por palavra-chave para `/blog/*` e `/blog-tags/*`; normaliza decodificação (espaços), barra final, maiúsculas e `.htm`/`.php`.
- Aplicar em `server.mjs` (VPS/Coolify) antes do SSR, e numa rota coringa/`notFound` do TanStack para valer também na prévia. Domínio sem `www` também redireciona para `https://www.vidagua.com.br`.
- Teste com `bunx vitest` sobre o mapa, garantindo que todo destino é uma rota existente.
