import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { Badge } from "@/design-system/cozy-code-library-1062b4";
import { CTASection, Section } from "@/components/PageTemplate";
import { abrirPostagem, cartao, dataPorExtenso, pagina } from "@/lib/postagens";
import { redirectFor } from "@/lib/redirects";
import { schemasFor } from "@/lib/schema";
import { canonicalUrl, CONTACT, headFor } from "@/lib/site";

/** Postagens do painel. Endereço que não é postagem segue a regra dos endereços antigos do site. */
export const Route = createFileRoute("/_site/blog_/$slug")({
  loader: async ({ params, location }) => {
    const p = await abrirPostagem(params.slug);
    if (p) return p;
    const to = redirectFor(location.pathname);
    if (to) throw redirect({ href: to, statusCode: 301 });
    throw notFound();
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { resumo } = loaderData;
    const page = pagina(resumo);
    const head = headFor(page);
    const imagem = canonicalUrl(resumo.capa.src);
    return {
      ...head,
      meta: [
        ...head.meta
          .filter((tag) => !("name" in tag && tag.name === "keywords"))
          .map((tag) => ("property" in tag && tag.property === "og:type" ? { ...tag, content: "article" } : tag)),
        { property: "og:image", content: imagem },
        { property: "og:image:alt", content: resumo.capa.alt },
        { name: "twitter:image", content: imagem },
        { property: "article:published_time", content: resumo.data },
      ],
      scripts: schemasFor(page, `/blog/${resumo.slug}`, CONTACT, cartao(resumo)),
    };
  },
  component: PostagemPage,
});

function PostagemPage() {
  const { resumo, html } = Route.useLoaderData();
  return (
    <>
      <article>
        <header className="bg-gradient-surface">
          <Section>
            <div className="mx-auto flex max-w-3xl flex-col gap-[var(--ds-space-6)]">
              <nav aria-label="Caminho da página" className="flex flex-wrap gap-[var(--ds-space-2)] text-muted">
                <Link to="/">Início</Link><span aria-hidden="true">›</span>
                <Link to="/blog">Blog</Link>
              </nav>
              <div><Badge>{resumo.categoria}</Badge></div>
              <h1 className="font-display text-3xl font-extrabold leading-tight text-balance md:text-5xl">{resumo.titulo}</h1>
              <p className="text-muted">
                Por Vid’Água, em <time dateTime={resumo.data}>{dataPorExtenso(resumo.data)}</time>
              </p>
              <img src={resumo.capa.src} alt={resumo.capa.alt} width={1280} height={720} decoding="async" fetchPriority="high" className="h-auto w-full" />
            </div>
          </Section>
        </header>
        <Section>
          <div className="postagem mx-auto -mt-12 max-w-3xl md:-mt-24" dangerouslySetInnerHTML={{ __html: html }} />
        </Section>
      </article>
      <CTASection />
    </>
  );
}
