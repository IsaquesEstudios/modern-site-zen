import torneiraSrc from "@/assets/agua-dura-torneira.jpg";
const torneira = { url: torneiraSrc };
import ferroHero from "@/assets/ferro-agua-amarela.jpg";
import privadaHero from "@/assets/privada-amarelada-o-que-pode-ser.jpg";
import turvaLimpa from "@/assets/agua-turva-vs-limpa.jpg";
import contInvisivel from "@/assets/contaminacao-invisivel.jpg";
import laudoImage from "@/assets/qualidade-agua-laudo.jpg";
import calcarioImage from "@/assets/calcario-na-resistencia.jpeg";

import { cartao, POSTAGENS, type Cartao } from "./postagens";

/** Guias feitos à mão, cada um com a própria página. */
const GUIAS: Cartao[] = [
  {
    cat: "Problemas Comuns",
    title: "Calcário na resistência: por que ela queima rápido e aumenta a conta de luz",
    body: "A crosta branca na resistência pode indicar água dura. Entenda as causas das incrustações e como evitar trocas repetidas e perda de eficiência.",
    to: "/calcario-na-resistencia",
    image: calcarioImage,
    alt: "Resistência elétrica em espiral coberta por uma crosta branca de calcário sobre uma bancada de madeira",
  },
  {
    cat: "Problemas Comuns",
    title: "Mancha amarela na privada: por que ela sempre volta e como resolver na raiz",
    body: "Por que o vaso sanitário fica amarelado, como limpar sem riscar e como evitar novas manchas de ferro. Veja também o vídeo da Vid'Água.",
    to: "/mancha-amarela-na-privada",
    image: privadaHero,
    alt: "Vaso sanitário com manchas alaranjadas de ferrugem formadas pelo ferro presente na água",
  },
  {
    cat: "Problemas Comuns",
    title: "Água dura: por que o sabão não faz espuma e o chuveiro entope",
    body: "Como o excesso de cálcio e magnésio incrusta tubulações, danifica aquecedores e o que resolve o problema de forma definitiva.",
    to: "/agua-dura",
    image: torneira.url,
    alt: "Torneira com manchas de calcário causadas pela água dura",
  },
  {
    cat: "Problemas Comuns",
    title: "Manchas amareladas na roupa e na louça: ferro e manganês na água",
    body: "Os sinais que identificam a presença de ferro e manganês e o tratamento por oxidação e filtração indicado para cada faixa de concentração.",
    to: "/agua-com-ferro-manganes",
    image: ferroHero,
    alt: "Água amarelada por ferro e manganês saindo da torneira",
  },
  {
    cat: "Qualidade da Água",
    title: "Água turva, com cheiro ou gosto de cloro: o que está acontecendo",
    body: "Turbidez, odor e sabor alterados quase sempre indicam matéria orgânica ou excesso de cloro. Entenda a causa antes de trocar o filtro.",
    to: "/agua-turva-cheiro-cloro",
    image: turvaLimpa,
    alt: "Copo de água turva ao lado de copo de água limpa",
  },
  {
    cat: "Qualidade da Água",
    title: "Contaminação biológica e química: o risco que não se vê",
    body: "Coliformes, bactérias e contaminantes químicos não mudam a aparência da água. Só a análise laboratorial revela o problema.",
    to: "/contaminacao-agua",
    image: contInvisivel,
    alt: "Água cristalina com bactérias e compostos químicos em destaque",
  },
  {
    cat: "Legislação",
    title: "Qual a qualidade da água potável segundo a ANVISA e Portaria 888?",
    body: "RDC 275 da ANVISA e Portaria GM/MS 888: o que a lei exige de empresas, condomínios e quais parâmetros aprovam a água potável.",
    to: "/qualidade-agua-anvisa",
    image: laudoImage,
    alt: "Copo de amostra de água ao lado de laudo técnico e lupa em bancada de laboratório",
  },
];

/** As postagens do painel entram sozinhas, na frente dos guias. */
export const BLOG_POSTS: Cartao[] = [...POSTAGENS.map(cartao), ...GUIAS];
