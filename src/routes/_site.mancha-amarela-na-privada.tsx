import { createFileRoute, Link } from "@tanstack/react-router";
import { Badge } from "@/design-system/cozy-code-library-1062b4";
import { CTASection } from "@/components/PageTemplate";
import { PAGES_BY_SLUG, headFor, CONTACT } from "@/lib/site";
import { schemasFor, SITE_URL } from "@/lib/schema";
import privadaHero from "@/assets/privada-amarelada-o-que-pode-ser.jpg";

const ogImage = `${SITE_URL}${privadaHero}`;

export const Route = createFileRoute("/_site/mancha-amarela-na-privada")({
  head: () => {
    const page = PAGES_BY_SLUG["mancha-amarela-na-privada"];
    if (!page) return {};
    const head = headFor(page);
    return {
      ...head,
      meta: [
        ...head.meta.map((tag) => "property" in tag && tag.property === "og:type" ? { ...tag, content: "article" } : tag),
        { property: "og:image", content: ogImage },
        { name: "twitter:image", content: ogImage },
      ],
      scripts: schemasFor(page, "/mancha-amarela-na-privada", CONTACT),
    };
  },
  component: ManchaAmarelaPage,
});

function ManchaAmarelaPage() {
  return (
    <>
      <article>
        <header className="bg-gradient-surface">
          <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-16">
            <nav aria-label="Caminho da página" className="flex flex-wrap gap-2 text-sm text-muted">
              <Link to="/">Início</Link><span aria-hidden="true">›</span>
              <Link to="/blog">Blog</Link><span aria-hidden="true">›</span>
              <span>Mancha amarela na privada</span>
            </nav>
            <div><Badge>Problemas Comuns</Badge></div>
            <h1 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">Mancha amarela na privada: por que ela sempre volta e como resolver na raiz</h1>
            <p className="text-sm text-muted">Por Vid’Água</p>
            <img
              src={privadaHero}
              alt="Vaso sanitário com manchas alaranjadas de ferrugem causadas pelo ferro presente na água"
              width={1728}
              height={1172}
              decoding="async"
              fetchPriority="high"
              className="w-full"
            />
          </div>
        </header>
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-12">
          <p className="leading-relaxed text-muted">{"Poucas coisas dão tanta sensação de trabalho perdido quanto lavar o banheiro, deixar a louça branquinha e, poucos dias depois, perceber aquelas marcas amareladas ou alaranjadas escorrendo de novo pela bacia."}</p>
          <p className="leading-relaxed text-muted">{"Se isso acontece na sua casa, vale respirar aliviado: na maioria dos casos, o problema não é falta de capricho na faxina. Como mostramos no vídeo, aquela "}<strong className="text-foreground">{"mancha amarela na privada"}</strong>{" pode vir de um ingrediente quase invisível que entra pelo próprio encanamento — o ferro presente na água."}</p>
          <p className="leading-relaxed text-muted">{"Entender exatamente o que está por trás dessa marca economiza tempo, produto de limpeza e muita dor de cabeça. A seguir, você confere por que isso acontece, como identificar a causa, o jeito seguro de limpar e o que fazer para impedir que novas manchas voltem a aparecer."}</p>
          <figure className="flex flex-col gap-4">
              <iframe className="aspect-video w-full border-0" src="https://www.youtube-nocookie.com/embed/ApMsG9YmfP0" title="Veja o que causa a mancha amarela na privada e como resolver — Vid’Água" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
              <figcaption className="text-sm text-muted">Manchas de ferro na louça sanitária: entenda a origem e o tratamento da água.</figcaption>
            </figure>
          <h2 className="font-display text-2xl font-bold">{"Por que o vaso sanitário fica amarelado ou alaranjado?"}</h2>
          <p className="leading-relaxed text-muted">{"Quando a mancha tem um tom que mistura amarelo, laranja e ferrugem — formando aquele rastro vertical por onde a água desce —, uma das causas mais frequentes é o "}<strong className="text-foreground">{"excesso de ferro dissolvido na água"}</strong>{"."}</p>
          <p className="leading-relaxed text-muted">{"O detalhe curioso é que esse ferro costuma chegar completamente invisível na água. Você olha para o jato da descarga ou da torneira e tudo parece cristalino. Só que, ao entrar em contato com o ar dentro da bacia sanitária, o ferro passa por um processo de oxidação: ele se transforma em ferrugem e vai se depositando pouco a pouco sobre a superfície da louça."}</p>
          <p className="leading-relaxed text-muted">{"Além do ferro, outros fatores também podem deixar o vaso sanitário amarelado ao longo do tempo:"}</p>
          <ul className="flex flex-col gap-4 pl-6 list-disc text-muted"><li><strong className="text-foreground">{"Acúmulo de minerais e calcário:"}</strong>{" comum em águas com maior concentração mineral, criando uma crosta áspera que facilita a fixação da sujeira."}</li><li><strong className="text-foreground">{"Resíduos orgânicos e ureia:"}</strong>{" especialmente em banheiros pouco utilizados ou quando a descarga fica por longos períodos sem ser acionada."}</li><li><strong className="text-foreground">{"Encanamento ou peças metálicas antigas:"}</strong>{" registros, canos ou componentes dentro da caixa acoplada que liberam resíduos enferrujados na água."}</li><li><strong className="text-foreground">{"Esmalte da louça desgastado:"}</strong>{" quando a camada lisa da porcelana sofre micro-riscos por uso de produtos ou esponjas abrasivas, qualquer impureza gruda com muito mais facilidade."}</li></ul>
          <h2 className="font-display text-2xl font-bold">{"Sinais de que o problema é ferro na água (e não sujeira comum)"}</h2>
          <p className="leading-relaxed text-muted">{"Quer ter uma boa pista se a água da sua casa está carregando ferro? Observe se alguns desses sinais aparecem no dia a dia:"}</p>
          <ul className="flex flex-col gap-4 pl-6 list-disc text-muted"><li>{"A mancha tem coloração "}<strong className="text-foreground">{"amarelo-alaranjada ou amarronzada"}</strong>{" e se concentra bem no caminho por onde a água da descarga escorre."}</li><li>{"Mesmo depois de uma limpeza caprichada, as marcas "}<strong className="text-foreground">{"voltam a surgir em poucos dias ou semanas"}</strong>{"."}</li><li>{"Há um leve "}<strong className="text-foreground">{"filete de água vazando"}</strong>{" da caixa acoplada ou da válvula — esse contato contínuo acelera bastante a formação da faixa alaranjada."}</li><li>{"Outras áreas começam a apresentar sinais parecidos, como ralos, pias, rejuntes do box ou até roupas brancas que saem amareladas da lavagem."}</li></ul>
          <p className="leading-relaxed text-muted">{"Esse cenário costuma ser mais recorrente em imóveis abastecidos por poço, mas também pode acontecer em redes com tubulações mais antigas ou após manobras de manutenção no abastecimento."}</p>
          <h2 className="font-display text-2xl font-bold">{"Como limpar o vaso sanitário manchado sem riscar a louça"}</h2>
          <p className="leading-relaxed text-muted">{"A boa notícia é que, na maioria dos casos, dá para recuperar a aparência da bacia sem destruir o brilho da porcelana."}</p>
          <h3 className="font-display text-xl font-bold">{"Opção 1: limpeza caseira segura"}</h3>
          <ol className="flex flex-col gap-4 pl-6 list-decimal text-muted"><li><strong className="text-foreground">{"Diminua o nível de água na bacia"}</strong>{" (se possível, fechando o registro e dando descarga, ou empurrando parte da água com a escova sanitária) para que o produto aja direto sobre a mancha."}</li><li><strong className="text-foreground">{"Aplique bicarbonato de sódio"}</strong>{" sobre a região amarelada e borrife "}<strong className="text-foreground">{"vinagre branco"}</strong>{" por cima (ou aplique um pano/papel-toalha embebido em vinagre para ajudar a segurar o líquido nas paredes verticais)."}</li><li><strong className="text-foreground">{"Deixe agir por 15 a 30 minutos."}</strong></li><li><strong className="text-foreground">{"Esfregue com uma escova sanitária firme ou esponja macia"}</strong>{", enxague e dê descarga. Manchas de ferrugem mais antigas costumam precisar de duas ou três aplicações até clarear bem."}</li></ol>
          <h3 className="font-display text-xl font-bold">{"Opção 2: produtos específicos para ferrugem"}</h3>
          <p className="leading-relaxed text-muted">{"Se a incrustação estiver muito antiga e resistente, vale recorrer a um "}<strong className="text-foreground">{"removedor específico para ferrugem ou desincrustante próprio para louças sanitárias"}</strong>{". Use luvas, mantenha o banheiro ventilado e siga exatamente o tempo de pausa indicado no rótulo."}</p>
          <h3 className="font-display text-xl font-bold">{"O que evitar na hora da faxina"}</h3>
          <ul className="flex flex-col gap-4 pl-6 list-disc text-muted"><li><strong className="text-foreground">{"Não misture água sanitária com vinagre, limão ou produtos ácidos:"}</strong>{" além do risco sério à saúde (essa combinação libera gases tóxicos), o cloro é um agente oxidante e costuma realçar a coloração do ferro em vez de dissolvê-lo."}</li><li><strong className="text-foreground">{"Esqueça palha de aço e o lado verde da esponja:"}</strong>{" por mais que pareça ajudar no momento, o atrito abrasivo risca o esmalte protetor da louça. Depois disso, a ferrugem penetra nesses micro-riscos e a mancha tende a voltar ainda mais forte."}</li></ul>
          <h2 className="font-display text-2xl font-bold">{"Por que apenas limpar a bacia não resolve de vez?"}</h2>
          <p className="leading-relaxed text-muted">{"Esfregar a privada funciona para devolver o visual limpo naquele momento, mas trata apenas o efeito — não a origem. Se a água que enche a caixa acoplada continuar trazendo ferro dissolvido, a cada descarga um pouco mais de mineral entra em contato com o ar, oxida e se deposita de novo na cerâmica."}</p>
          <p className="leading-relaxed text-muted">{"É justamente aí que muita gente gasta dinheiro testando dezenas de produtos químicos sem perceber que a solução definitiva está antes mesmo de a água chegar ao banheiro."}</p>
          <h2 className="font-display text-2xl font-bold">{"Como evitar que a privada fique amarela"}</h2>
          <p className="leading-relaxed text-muted">{"Para quebrar esse ciclo e manter a louça conservada por muito mais tempo, o caminho mais eficiente costuma unir manutenção simples no banheiro com o tratamento correto da água:"}</p>
          <h3 className="font-display text-xl font-bold">{"1. Faça uma análise da água antes de comprar qualquer filtro"}</h3>
          <p className="leading-relaxed text-muted">{"Cada água tem uma composição diferente. Sem uma análise prévia, fica difícil acertar no equipamento — e o risco de investir em um sistema que não dá conta do problema é grande. A análise indica o nível de ferro e outros parâmetros que orientam a solução ideal."}</p>
          <h3 className="font-display text-xl font-bold">{"2. Aposte no sistema certo para remoção de ferro"}</h3>
          <p className="leading-relaxed text-muted">{"Para tratar o ferro que chega dissolvido, o sistema precisa combinar "}<strong className="text-foreground">{"oxidação e filtração"}</strong>{". Na prática, esse processo transforma o ferro invisível em partículas sólidas para que fiquem retidas no filtro adequado. Além disso, o equipamento precisa ser "}<strong className="text-foreground">{"bem dimensionado"}</strong>{" conforme o volume de consumo da residência e os resultados da análise."}</p>
          <p className="leading-relaxed text-muted">{"Quando a água passa por esse tratamento antes de seguir para os pontos de uso, ela chega limpa ao banheiro — e as manchas novas de ferrugem deixam de se formar."}</p>
          <h3 className="font-display text-xl font-bold">{"3. Cuide dos pequenos vazamentos"}</h3>
          <p className="leading-relaxed text-muted">{"Um fiozinho de água escorrendo continuamente dentro da bacia multiplica o contato com o ar e favorece o acúmulo de minerais exatamente naquele ponto. Conferir periodicamente o reparo da caixa acoplada ou da válvula de descarga faz uma diferença enorme na conservação da louça."}</p>
          <h2 className="font-display text-2xl font-bold">{"Perguntas frequentes sobre mancha amarela na privada"}</h2>
          <h3 className="font-display text-xl font-bold">{"Água sanitária tira mancha amarela de ferro da privada?"}</h3>
          <p className="leading-relaxed text-muted">{"Em geral, não é a melhor escolha para manchas causadas por ferro. Como a água sanitária tem ação oxidante, ela pode acabar escurecendo ou fixando ainda mais o aspecto alaranjado. Para esse tipo de marca, soluções levemente ácidas ou produtos específicos para ferrugem em louças costumam apresentar resultado melhor — sempre aplicados sozinhos, sem misturar produtos."}</p>
          <h3 className="font-display text-xl font-bold">{"A água sai transparente na torneira. Mesmo assim pode ter ferro?"}</h3>
          <p className="leading-relaxed text-muted">{"Sim. O ferro pode estar dissolvido na água e totalmente invisível a olho nu. Ele só ganha aquela cor amarelada ou alaranjada quando entra em contato com o ar e oxida, como acontece dentro do vaso sanitário."}</p>
          <h3 className="font-display text-xl font-bold">{"Um filtro de entrada comum resolve a mancha de ferrugem?"}</h3>
          <p className="leading-relaxed text-muted">{"Na maioria dos casos, não. Filtros simples retêm apenas partículas sólidas maiores (como areia e barro) e deixam passar o ferro dissolvido. Para impedir a volta das manchas, o mais indicado é um filtro específico para remoção de ferro, combinando oxidação e filtração, dimensionado a partir da análise da água."}</p>
          <p className="leading-relaxed text-muted">{"Cansado de limpar o mesmo vaso sanitário toda semana só para ver as manchas reaparecerem? Comece observando se a marca tem esse tom alaranjado no caminho da água e, se notar o problema se repetindo, considere realizar uma análise da água do imóvel. Tratar a causa na origem costuma poupar não só o braço na faxina, mas também a vida útil das suas louças, metais e até das roupas da casa."}</p>
          <section className="flex flex-col gap-4 border-t border-border pt-8" aria-labelledby="leia-tambem">
            <h2 id="leia-tambem" className="font-display text-2xl font-bold">Análise e tratamento da água</h2>
            <p className="leading-relaxed text-muted">Para aprofundar o diagnóstico e conhecer as soluções indicadas, veja também:</p>
            <ul className="flex flex-col gap-4">
              <li><Link to="/agua-com-ferro-manganes" className="font-semibold text-accent underline">Ferro e manganês na água: causas e tratamento</Link></li>
              <li><Link to="/servicos/analise-de-agua" className="font-semibold text-accent underline">Análise de água antes de escolher o filtro</Link></li>
              <li><Link to="/produtos/filtros-de-agua" className="font-semibold text-accent underline">Filtros de água para residências e empresas</Link></li>
              <li><Link to="/contato" className="font-semibold text-accent underline">Solicitar orientação para o seu caso</Link></li>
            </ul>
          </section>
        </div>
      </article>
      <CTASection />
    </>
  );
}
