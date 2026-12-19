import { createFileRoute, Link } from "@tanstack/react-router";
import { Badge } from "@/design-system/cozy-code-library-1062b4";
import { CTASection, Section } from "@/components/PageTemplate";
import { PAGES_BY_SLUG, headFor, CONTACT } from "@/lib/site";
import { schemasFor } from "@/lib/schema";
import calcarioImage from "@/assets/calcario-na-resistencia.jpeg";
import durezaImage from "@/assets/dureza-da-agua-na-resistencia.jpg";

export const Route = createFileRoute("/_site/calcario-na-resistencia")({
  head: () => {
    const page = PAGES_BY_SLUG["calcario-na-resistencia"];
    if (!page) return {};
    const head = headFor(page);
    return {
      ...head,
      meta: head.meta.map((tag) => "property" in tag && tag.property === "og:type" ? { ...tag, content: "article" } : tag),
      scripts: schemasFor(page, "/calcario-na-resistencia", CONTACT),
    };
  },
  component: CalcarioResistenciaPage,
});

function CalcarioResistenciaPage() {
  return (
    <>
      <article>
        <header className="bg-gradient-surface">
          <Section>
            <div className="flex flex-col gap-[var(--ds-space-6)]">
              <nav aria-label="Caminho da página" className="flex flex-wrap gap-[var(--ds-space-2)] text-muted">
                <Link to="/">Início</Link><span aria-hidden="true">›</span>
                <Link to="/blog">Blog</Link><span aria-hidden="true">›</span>
                <span>Calcário na resistência</span>
              </nav>
              <div><Badge>Problemas Comuns</Badge></div>
              <h1 className="font-display text-[length:var(--ds-space-8)] font-extrabold">Calcário na resistência: por que ela queima rápido e aumenta a conta de luz</h1>
              <p className="text-muted">Por Vid’Água</p>
              <img src={durezaImage} alt="Resistência de aquecimento coberta por incrustações de calcário, ao lado do texto Dureza da água" width={819} height={520} decoding="async" fetchPriority="high" className="w-full" />
            </div>
          </Section>
        </header>
        <Section>
          <div className="flex flex-col gap-[var(--ds-space-6)]">
            <p className="text-muted">{"Trocar a resistência, voltar a usar o equipamento normalmente e, pouco tempo depois, passar pelo mesmo prejuízo. Quando você desmonta a peça e encontra uma crosta branca e áspera grudada no metal, o motivo geralmente não está na qualidade da peça — e sim na água."}</p>
            <p className="text-muted">{"Como mostramos no vídeo, o acúmulo de "}<strong className="text-foreground">{"calcário na resistência"}</strong>{" costuma ser um sinal claro de água dura. Entender o que causa essa incrustação ajuda a evitar trocas repetidas, falhas inesperadas e aumento no gasto de energia."}</p>
            <figure className="flex flex-col gap-[var(--ds-space-4)]">
              <iframe className="aspect-video w-full border-0" src="https://www.youtube-nocookie.com/embed/8t-Wqyo-DZ0" title="Calcário na resistência: causas e como evitar — Vid’Água" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
              <figcaption className="text-muted">Entenda como a água dura favorece o acúmulo de calcário na resistência.</figcaption>
            </figure>
            <h2 className="font-display text-[length:var(--ds-space-6)] font-bold">{"O que é essa crosta branca na resistência (e o que é água dura)?"}</h2>
            <p className="text-muted">{"Aquela camada grossa e esbranquiçada é resultado da "}<strong className="text-foreground">{"dureza da água"}</strong>{" — nome usado quando a água tem alta concentração de minerais como "}<strong className="text-foreground">{"cálcio e magnésio"}</strong>{"."}</p>
            <p className="text-muted">{"Quando essa água é aquecida, esses minerais se depositam aos poucos sobre a resistência elétrica e endurecem, formando a crosta de calcário. No comparativo do vídeo, fica bem clara a diferença entre uma resistência limpa (em bom estado) e outra tomada por incrustações."}</p>
            <figure className="flex flex-col gap-[var(--ds-space-4)]">
              <img src={calcarioImage} alt="Resistência elétrica em espiral coberta por uma crosta branca de calcário sobre uma bancada de madeira" width={1920} height={1080} loading="lazy" decoding="async" className="w-full" />
              <figcaption className="text-muted">Crosta de calcário acumulada sobre a resistência elétrica, um sinal de dureza na água.</figcaption>
            </figure>
            <h2 className="font-display text-[length:var(--ds-space-6)] font-bold">{"Por que o calcário faz a resistência queimar rápido e gastar mais energia?"}</h2>
            <p className="text-muted">{"O problema não é só estético. O calcário age como um "}<strong className="text-foreground">{"isolante térmico"}</strong>{", criando uma barreira entre o metal quente e a água. Na prática, isso gera uma reação em cadeia:"}</p>
            <ul className="flex flex-col gap-[var(--ds-space-4)] pl-[var(--ds-space-6)] list-disc text-muted"><li><strong className="text-foreground">{"Perda de eficiência:"}</strong>{" o calor demora mais para passar para a água, exigindo mais tempo de funcionamento."}</li><li><strong className="text-foreground">{"Maior gasto de energia:"}</strong>{" quanto mais esforço o equipamento faz para aquecer, maior tende a ser o impacto na conta de luz."}</li><li><strong className="text-foreground">{"Superaquecimento da peça:"}</strong>{" com o calor preso sob a crosta, a resistência trabalha superaquecida."}</li><li><strong className="text-foreground">{"Queima precoce:"}</strong>{" ao longo do tempo, esse desgaste pode gerar falhas e levar à queima da resistência muito antes do esperado."}</li></ul>
            <h2 className="font-display text-[length:var(--ds-space-6)] font-bold">{"Como evitar que a resistência queime toda hora?"}</h2>
            <p className="text-muted">{"Apenas trocar a peça queimada devolve o funcionamento no momento, mas não resolve a origem do problema. Se a mesma água dura continuar sendo aquecida, a incrustação tende a voltar."}</p>
            <p className="text-muted">{"Para quebrar esse ciclo, o caminho mais eficiente passa por duas etapas:"}</p>
            <ol className="flex flex-col gap-[var(--ds-space-4)] pl-[var(--ds-space-6)] list-decimal text-muted"><li><strong className="text-foreground">{"Faça uma análise da água:"}</strong>{" ela mostra o nível de dureza e outros parâmetros presentes no abastecimento, evitando investir em soluções que não atendem ao caso."}</li><li><strong className="text-foreground">{"Trate a dureza com o sistema adequado:"}</strong>{" cada situação pede um equipamento dimensionado para a realidade do imóvel. Com o tratamento correto antes do aquecimento, os minerais deixam de se depositar em excesso sobre a resistência, ajudando a preservar a eficiência e a vida útil do equipamento."}</li></ol>
            <h2 className="font-display text-[length:var(--ds-space-6)] font-bold">{"Perguntas frequentes sobre água dura e calcário"}</h2>
            <h3 className="font-display text-[length:var(--ds-space-6)] font-bold">{"Só trocar a resistência resolve o problema?"}</h3>
            <p className="text-muted">{"Em geral, não. A substituição resolve só por um tempo, mas, se a água continuar com muito cálcio e magnésio, o calcário tende a se formar novamente sobre a peça nova."}</p>
            <h3 className="font-display text-[length:var(--ds-space-6)] font-bold">{"Como saber se a água da minha casa é dura?"}</h3>
            <p className="text-muted">{"Além da crosta branca na resistência elétrica, sinais como marcas esbranquiçadas em torneiras e perda de rendimento em equipamentos de aquecimento podem indicar dureza na água. A forma confiável de confirmar é fazer uma análise laboratorial."}</p>
            <p className="text-muted">{"A resistência aí da sua casa ou empresa vive queimando ou saindo coberta de calcário? Antes de comprar outra peça, vale investigar a qualidade da água para economizar em manutenção e energia."}</p>
            <section aria-labelledby="leia-tambem-calcario" className="flex flex-col gap-[var(--ds-space-4)]">
              <h2 id="leia-tambem-calcario" className="font-display text-[length:var(--ds-space-6)] font-bold">Análise e tratamento da água dura</h2>
              <p className="text-muted">Conheça os sinais de dureza na água e as soluções para proteger seus equipamentos:</p>
              <ul className="flex flex-col gap-[var(--ds-space-4)]">
                <li><Link to="/agua-dura" className="font-semibold text-accent underline">Água dura: causas, sinais e tratamento</Link></li>
                <li><Link to="/servicos/analise-de-agua" className="font-semibold text-accent underline">Análise de água para identificar a dureza</Link></li>
                <li><Link to="/produtos/abrandador-de-agua" className="font-semibold text-accent underline">Abrandador de água para reduzir cálcio e magnésio</Link></li>
                <li><Link to="/contato" className="font-semibold text-accent underline">Solicitar orientação para o seu equipamento</Link></li>
              </ul>
            </section>
          </div>
        </Section>
      </article>
      <CTASection />
    </>
  );
}
