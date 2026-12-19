import { schemasFor } from "@/lib/schema";
export type PageType =
  | "Serviço"
  | "Problema"
  | "Produto"
  | "Setor"
  | "Institucional"
  | "Hub"
  | "Blog"
  | "Conversão";

export type PageSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type PageDef = {
  slug: string; // "" = home
  nav: string;
  type: PageType;
  priority: string;
  keyword: string;
  secondary: string[];
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: PageSection[];
  related?: { label: string; to: string }[];
  problems?: { label: string; to: string }[];
};

export const HOME: PageDef = {
  slug: "",
  nav: "Home",
  type: "Institucional",
  priority: "Alta",
  keyword: "empresa de tratamento de água",
  secondary: [
    "análise e tratamento de água",
    "empresa de análise de água",
    "qualidade da água",
    "vidagua",
  ],
  title: "Vid'Água | Empresa de Tratamento de Água | Mais de 30 Anos de Experiência",
  description:
    "Empresa de análise e tratamento de água confiável. A Vid'Água oferece soluções em potabilidade, poços e adequação à Portaria 888. Fale com um especialista!",
  h1: "Vid'Água – Mais de 30 anos tratando e cuidando da qualidade da água.",
  intro:
    "Laudos técnicos em conformidade com a Portaria 888 e monitoramento de poços junto à Vigilância Sanitária (Covisa). Atendemos residências, condomínios e indústrias em todo o Brasil.",
  sections: [],
};

export const PAGES: PageDef[] = [
  {
    slug: "calcario-na-resistencia",
    nav: "Calcário na Resistência",
    type: "Blog",
    priority: "Média",
    keyword: "calcário na resistência",
    secondary: ["crosta branca na resistência", "resistência queimando rápido", "água dura", "resistência queimando toda hora", "gasto de energia", "incrustação na resistência", "tratamento de água dura"],
    title: "Calcário na resistência: por que queima rápido e como evitar | Vid'Água",
    description: "Aquela crosta branca na resistência faz o equipamento gastar mais energia e queimar rápido. Entenda o que é água dura e como resolver o problema na raiz.",
    h1: "Calcário na resistência: por que ela queima rápido e aumenta a conta de luz",
    intro: "Entenda como a água dura causa incrustações e como proteger a resistência com análise e tratamento da água.",
    sections: [],
  },
  {
    slug: "mancha-amarela-na-privada",
    nav: "Mancha Amarela na Privada",
    type: "Blog",
    priority: "Média",
    keyword: "mancha amarela na privada",
    secondary: ["vaso sanitário amarelado", "como limpar vaso sanitário", "mancha de ferrugem na privada", "ferro na água", "como evitar que a privada fique amarela", "filtro para remoção de ferro"],
    title: "Mancha amarela na privada: causa real e como resolver | Vid'Água",
    description: "Mancha amarela na privada que sempre volta? Entenda por que o vaso sanitário fica amarelado, como limpar sem riscar e como evitar novas manchas de ferro.",
    h1: "Mancha amarela na privada: por que ela sempre volta e como resolver na raiz",
    intro: "Entenda a origem das manchas, como limpar a louça sem riscar e quando analisar e tratar a água.",
    sections: [],
  },
  {
    slug: "analise-de-agua",
    nav: "Análise de Água",
    type: "Serviço",
    priority: "Alta",
    keyword: "análise de água",
    secondary: [
      "análise de água preço",
      "análise de água quanto custa",
      "análise de água para beber",
      "análise de água portaria 2914",
      "análise de água potabilidade",
      "análise de água conformidade",
      "análise de água urgente",
      "onde fazer análise de água",
      "teste de qualidade da água",
      "laboratório análise de água",
    ],
    title: "Análise de Água: Laudo de Potabilidade e Preço | Vid'Água",
    description:
      "Análise de água com laudo técnico de potabilidade conforme a Portaria 2914. Saiba onde fazer, quanto custa e quais parâmetros são avaliados.",
    h1: "Análise de Água",
    intro:
      "Da dúvida inicial sobre onde fazer a análise até o laudo técnico em mãos, com parâmetros conforme a legislação vigente.",
    sections: [],
    related: [
      { label: "Tratamento de Água", to: "/servicos/tratamento-de-agua" },
      { label: "Monitoramento Contínuo", to: "/servicos/monitoramento-qualidade-agua" },
    ],
  },
  {
    slug: "tratamento-de-agua",
    nav: "Tratamento de Água",
    type: "Serviço",
    priority: "Alta",
    keyword: "tratamento de água",
    secondary: [
      "tratamento de água portaria 888",
      "tratamento de água preço",
      "tratamento de água residencial",
      "tratamento de água para beber",
      "tratamento de água condomínio",
      "sistema de tratamento de água",
      "equipamento tratamento água",
      "instalação tratamento água",
      "manutenção tratamento água",
    ],
    title: "Tratamento de Água: Sistemas, Instalação e Preço | Vid'Água",
    description:
      "Sistemas de tratamento de água para residências, condomínios e indústrias, em conformidade com a Portaria 888. Projeto, instalação e manutenção.",
    h1: "Tratamento de Água",
    intro:
      "Página pilar de serviços: diagnóstico, dimensionamento, instalação e manutenção de sistemas de tratamento.",
    sections: [],
    related: [
      { label: "Água Dura", to: "/agua-dura" },
      { label: "Água com Ferro e Manganês", to: "/agua-com-ferro-manganes" },
      { label: "Água Turva, Cheiro e Cloro", to: "/agua-turva-cheiro-cloro" },
      { label: "Contaminação da Água", to: "/contaminacao-agua" },
      { label: "Manutenção de Sistemas", to: "/servicos/manutencao-sistemas-tratamento" },
    ],
  },
  {
    slug: "agua-dura",
    nav: "Água Dura",
    type: "Problema",
    priority: "Média-Alta",
    keyword: "água dura",
    secondary: [
      "água dura tratamento",
      "como tratar água dura",
      "dureza da água",
      "abrandamento de água",
      "água com calcário",
    ],
    title: "Água Dura: Causas, Sintomas e Tratamento | Vid'Água",
    description:
      "Água dura entope tubulações e reduz a vida útil de equipamentos. Entenda a dureza da água e as soluções de abrandamento.",
    h1: "Água Dura: Tratamento e Solução",
    intro: "Sinais de dureza, medição em mg/L de CaCO₃ e caminhos de abrandamento.",
    sections: [],
    related: [
      { label: "Abrandador de Água", to: "/produtos/abrandador-de-agua" },
      { label: "Análise de Água", to: "/servicos/analise-de-agua" },
    ],
  },
  {
    slug: "agua-com-ferro-manganes",
    nav: "Ferro e Manganês",
    type: "Problema",
    priority: "Média-Alta",
    keyword: "água com ferro",
    secondary: [
      "água amarelada",
      "água com manganês",
      "remover ferro da água",
      "água com gosto de ferrugem",
      "filtro para ferro na água",
    ],
    title: "Água com Ferro e Manganês: Como Tratar | Vid'Água",
    description:
      "Água amarelada, com manchas ou gosto de ferrugem indica ferro e manganês. Veja como identificar e tratar.",
    h1: "Água com Ferro e Manganês",
    intro: "Coloração, manchas em roupas e sabor metálico têm origem e tratamento definidos.",
    sections: [],
    related: [
      { label: "Filtros de Água", to: "/produtos/filtros-de-agua" },
      { label: "Análise de Água", to: "/servicos/analise-de-agua" },
    ],
  },
  {
    slug: "agua-turva-cheiro-cloro",
    nav: "Água Turva e Cheiro",
    type: "Problema",
    priority: "Média",
    keyword: "água com cheiro",
    secondary: [
      "água turva tratamento",
      "água turva",
      "água com cheiro tratamento",
      "água com cloro forte",
    ],
    title: "Água Turva, com Cheiro ou Cloro Forte: Soluções | Vid'Água",
    description:
      "Água turva, com odor ou excesso de cloro tem solução técnica por filtração e dosagem correta. Entenda as causas.",
    h1: "Água Turva, com Cheiro ou Cloro Forte",
    intro: "Sintomas diferentes com uma mesma linha de solução: filtração e dosagem adequada.",
    sections: [],
    related: [
      { label: "Filtros de Água", to: "/produtos/filtros-de-agua" },
      { label: "Bomba Dosadora de Cloro", to: "/produtos/bomba-dosadora-cloro" },
    ],
  },
  {
    slug: "contaminacao-agua",
    nav: "Contaminação",
    type: "Problema",
    priority: "Alta",
    keyword: "contaminação da água",
    secondary: [
      "água contaminada",
      "bactérias na água",
      "coliformes na água",
      "análise microbiológica da água",
      "contaminação química da água",
    ],
    title: "Contaminação da Água: Biológica e Química | Vid'Água",
    description:
      "Suspeita de bactérias, coliformes ou contaminação química? Entenda os riscos, a análise necessária e o tratamento.",
    h1: "Contaminação Biológica e Química da Água",
    intro: "Riscos à saúde exigem análise laboratorial antes de qualquer tratamento.",
    sections: [],
    related: [
      { label: "Análise de Água", to: "/servicos/analise-de-agua" },
      { label: "Tratamento de Água", to: "/servicos/tratamento-de-agua" },
    ],
  },
  {
    slug: "qualidade-agua-anvisa",
    nav: "Qualidade ANVISA",
    type: "Blog",
    priority: "Média",
    keyword: "qualidade da água potável",
    secondary: [
      "anvisa qualidade da água",
      "portaria 888 potabilidade",
      "rdc 275 anvisa",
      "parâmetros de potabilidade",
      "laudo de potabilidade",
    ],
    title: "Qual a qualidade da água potável segundo a ANVISA e Portaria 888? | Vid'Água",
    description:
      "Entenda as exigências da ANVISA (RDC 275) e os parâmetros da Portaria 888 para aprovar a qualidade da água potável na sua empresa ou condomínio.",
    h1: "Qualidade da Água Potável: o que exigem a ANVISA e a Portaria 888",
    intro: "O que a lei exige e como ter certeza de que a sua água está aprovada.",
    sections: [],
    related: [
      { label: "Análise de Água", to: "/servicos/analise-de-agua" },
      { label: "Monitoramento da Qualidade da Água", to: "/servicos/monitoramento-qualidade-agua" },
    ],
  },
  {
    slug: "monitoramento-poco-artesiano",
    nav: "Monitoramento de Poço",
    type: "Serviço",
    priority: "Alta",
    keyword: "monitoramento de poço artesiano",
    secondary: [
      "monitoramento de poço Covisa",
      "análise de água de poço artesiano",
      "laudo de potabilidade poço",
      "vigilância sanitária poço artesiano",
      "controle de qualidade da água de poço",
    ],
    title: "Monitoramento de Poço Artesiano junto à Covisa | Vid'Água",
    description:
      "Monitoramento da qualidade da água de poços artesianos já legalizados, com análises periódicas e laudos para a Vigilância Sanitária (Covisa).",
    h1: "Monitoramento de Poço Artesiano",
    intro: "Análises periódicas e laudos para manter seu poço legalizado em dia com a Vigilância Sanitária.",
    sections: [],
    related: [{ label: "Tratamento de Água de Poço", to: "/servicos/manutencao-poco-artesiano" }],
  },
  {
    slug: "manutencao-poco-artesiano",
    nav: "Tratamento de Água de Poço",
    type: "Serviço",
    priority: "Alta",
    keyword: "tratamento de água de poço",
    secondary: [
      "tratamento de água de poço artesiano",
      "filtro para água de poço",
      "poço artesiano água suja",
    ],
    title: "Tratamento de Água de Poço Artesiano | Vid'Água",
    description:
      "Tratamento da água de poço artesiano com filtração, cloração e laudo técnico, para residências, condomínios e empresas.",
    h1: "Tratamento de Água de Poço Artesiano",
    intro: "Água de poço tratada, segura e dentro dos padrões de potabilidade.",
    sections: [],
    related: [{ label: "Monitoramento de Poço Artesiano", to: "/servicos/monitoramento-poco-artesiano" }],
  },
  {
    slug: "bomba-dosadora-cloro",
    nav: "Bomba Dosadora de Cloro",
    type: "Produto",
    priority: "Média",
    keyword: "bomba dosadora de cloro",
    secondary: [
      "bomba dosadora cloro preço",
      "dosadora de cloro para poço",
      "clorador automático",
      "instalação bomba dosadora",
    ],
    title: "Bomba Dosadora de Cloro: Modelos e Instalação | Vid'Água",
    description:
      "Bomba dosadora de cloro para poços e sistemas de abastecimento. Dosagem precisa, instalação e manutenção.",
    h1: "Bomba Dosadora de Cloro",
    intro: "Cloração automática com dosagem controlada e registro de consumo.",
    sections: [],
    related: [{ label: "Produtos Químicos", to: "/produtos/produtos-quimicos-agua" }],
  },
  {
    slug: "bomba-dosadora-agua",
    nav: "Bomba Dosadora de Produtos Químicos",
    type: "Produto",
    priority: "Média",
    keyword: "bomba dosadora de produtos químicos",
    secondary: [
      "bomba dosadora de água",
      "bomba dosadora industrial",
      "bomba dosadora água preço",
      "dosagem de produtos químicos",
    ],
    title: "Bomba Dosadora de Produtos Químicos: Aplicações e Preço | Vid'Água",
    description:
      "Bombas dosadoras para dosagem precisa de produtos químicos em sistemas residenciais e industriais.",
    h1: "Bomba Dosadora de Produtos Químicos",
    intro: "Dosagem proporcional e confiável para diferentes portes de instalação.",
    sections: [],
    related: [{ label: "Tratamento para Empresas", to: "/servicos/tratamento-de-agua-industrial" }],
  },
  {
    slug: "filtros-de-agua",
    nav: "Filtros de Água",
    type: "Produto",
    priority: "Alta",
    keyword: "filtro de água",
    secondary: [
      "filtro água poço artesiano",
      "filtro água residencial",
      "filtro água comprar",
      "filtro água preço",
      "elementos filtrantes",
      "filtro de carvão ativado",
      "filtro de areia",
      "filtro industrial água",
    ],
    title: "Filtros de Água: Residenciais e Industriais | Vid'Água",
    description:
      "Filtros de água para poço artesiano, uso residencial e industrial: carvão ativado, areia e elementos filtrantes.",
    h1: "Filtros de Água",
    intro: "Linha completa de filtração, do ponto de uso ao sistema industrial.",
    sections: [],
    related: [{ label: "Tratamento de Água", to: "/servicos/tratamento-de-agua" }],
  },
  {
    slug: "abrandador-de-agua",
    nav: "Abrandador de Água",
    type: "Produto",
    priority: "Média",
    keyword: "abrandador de água",
    secondary: [
      "abrandador de água preço",
      "abrandador resina",
      "amaciador de água",
      "abrandador industrial",
    ],
    title: "Abrandador de Água: Como Funciona e Preço | Vid'Água",
    description:
      "Abrandador de água por resina catiônica para reduzir a dureza e proteger tubulações e equipamentos.",
    h1: "Abrandador de Água",
    intro: "Solução direta para água dura em residências, condomínios e indústrias.",
    sections: [],
    related: [{ label: "Água Dura", to: "/agua-dura" }],
  },
  {
    slug: "desmineralizador-de-agua",
    nav: "Desmineralizador",
    type: "Produto",
    priority: "Média",
    keyword: "desmineralizador de água",
    secondary: ["água desmineralizada", "deionizador de água", "desmineralizador industrial"],
    title: "Desmineralizador de Água: Aplicações | Vid'Água",
    description:
      "Desmineralizador de água para processos que exigem baixa condutividade. Projeto, instalação e suporte técnico.",
    h1: "Desmineralizador de Água",
    intro: "Remoção de sais dissolvidos para aplicações industriais e laboratoriais.",
    sections: [],
  },
  {
    slug: "agua-destilada",
    nav: "Água Destilada",
    type: "Produto",
    priority: "Baixa-Média",
    keyword: "água destilada",
    secondary: ["água destilada preço", "água destilada comprar"],
    title: "Água Destilada: Comprar e Preço | Vid'Água",
    description: "Água destilada para uso laboratorial, industrial e automotivo. Consulte preço e condições.",
    h1: "Água Destilada",
    intro: "Fornecimento com controle de qualidade e embalagens adequadas ao uso.",
    sections: [],
  },
  {
    slug: "produtos-quimicos-agua",
    nav: "Produtos Químicos",
    type: "Produto",
    priority: "Média",
    keyword: "produtos químicos para tratamento de água",
    secondary: [
      "cloro para tratamento de água",
      "sal para abrandador",
      "coagulante para água",
      "insumos tratamento de água",
    ],
    title: "Produtos Químicos para Tratamento de Água | Vid'Água",
    description:
      "Cloro, coagulantes, sal para abrandador e demais insumos para tratamento de água com orientação técnica de uso.",
    h1: "Produtos Químicos para Tratamento de Água",
    intro: "Insumos com ficha técnica e orientação de dosagem.",
    sections: [],
  },
  {
    slug: "monitoramento-qualidade-agua",
    nav: "Monitoramento",
    type: "Serviço",
    priority: "Alta",
    keyword: "monitoramento da qualidade da água",
    secondary: [
      "controle de qualidade da água",
      "análise periódica de água",
      "plano de monitoramento de água",
      "laudos periódicos",
    ],
    title: "Monitoramento da Qualidade da Água | Vid'Água",
    description:
      "Planos de monitoramento com coletas periódicas, laudos recorrentes e acompanhamento técnico contínuo.",
    h1: "Monitoramento da Qualidade da Água",
    intro: "Rotina de coletas e laudos que mantém a conformidade ao longo do ano.",
    sections: [],
    related: [{ label: "Análise de Água", to: "/servicos/analise-de-agua" }],
  },
  {
    slug: "manutencao-sistemas-tratamento",
    nav: "Manutenção de Sistemas",
    type: "Serviço",
    priority: "Média-Alta",
    keyword: "manutenção de sistema de tratamento de água",
    secondary: [
      "manutenção preventiva tratamento de água",
      "manutenção corretiva filtro",
      "troca de elementos filtrantes",
      "assistência técnica tratamento de água",
    ],
    title: "Manutenção de Sistemas de Tratamento de Água | Vid'Água",
    description:
      "Manutenção preventiva e corretiva de sistemas de tratamento: filtros, dosadoras, abrandadores e acessórios.",
    h1: "Manutenção de Sistemas de Tratamento",
    intro: "Contratos preventivos e atendimento corretivo com peças e insumos.",
    sections: [],
  },
  {
    slug: "tratamento-de-agua-industrial",
    nav: "Para Empresas",
    type: "Setor",
    priority: "Alta",
    keyword: "tratamento de água industrial",
    secondary: [
      "tratamento água indústria",
      "tratamento água condomínio",
      "sistema filtração comercial",
      "bomba dosadora industrial",
    ],
    title: "Tratamento de Água Industrial e Comercial | Vid'Água",
    description:
      "Soluções de tratamento de água para indústrias, condomínios e empresas: projeto, instalação e manutenção.",
    h1: "Tratamento de Água para Empresas",
    intro: "Hub do setor empresarial: projetos dimensionados por segmento e volume.",
    sections: [],
    related: [
      { label: "Hotéis", to: "/tratamento-agua-hotel" },
      { label: "Restaurantes", to: "/tratamento-agua-restaurante" },
      { label: "Piscinas", to: "/tratamento-agua-piscina" },
      { label: "Academias, Clínicas e Consultórios", to: "/tratamento-agua-comercial" },
    ],
  },
  {
    slug: "tratamento-agua-hotel",
    nav: "Hotéis",
    type: "Setor",
    priority: "Média",
    keyword: "tratamento de água para hotéis",
    secondary: ["tratamento água pousada", "água quente hotel", "filtração hotel"],
    title: "Tratamento de Água para Hotéis e Pousadas | Vid'Água",
    description:
      "Tratamento de água para hotéis e pousadas: conforto do hóspede, proteção de equipamentos e conformidade sanitária.",
    h1: "Tratamento de Água para Hotéis",
    intro: "Alta rotatividade exige água consistente em todos os pontos de uso.",
    sections: [
      {
        heading: "Desafios do segmento hoteleiro",
        body: "Em hotéis e pousadas, a água circula em chuveiros, cozinha, lavanderia, piscina e caldeiras ao mesmo tempo. Variações de dureza, ferro ou cloro aparecem rapidamente na experiência do hóspede: manchas em louças e box, toalhas ásperas, cheiro na água do banho e incrustação nos aquecedores.",
        bullets: [
          "Reclamações de hóspedes sobre cheiro, cor ou gosto da água",
          "Incrustação em aquecedores, caldeiras e tubulações",
          "Lavanderia consumindo mais sabão e desgastando enxovais",
          "Exigência de laudos de potabilidade pela vigilância sanitária",
        ],
      },
      {
        heading: "Solução recomendada pela Vid'Água",
        body: "Começamos pela análise laboratorial da água que abastece o hotel, seja da rede pública ou de poço artesiano. Com o resultado em mãos, dimensionamos filtração central, abrandamento para a linha quente e a lavanderia e, quando há captação própria, dosagem automática de cloro para garantir desinfecção contínua.",
      },
      {
        heading: "Manutenção programada e laudos",
        body: "Hotelaria não pode parar. Trabalhamos com contratos de manutenção preventiva e monitoramento periódico, com visitas programadas fora do horário de pico, troca de mídias no prazo correto e emissão dos laudos exigidos pelos órgãos fiscalizadores.",
      },
    ],
    related: [
      { label: "Monitoramento da Qualidade da Água", to: "/servicos/monitoramento-qualidade-agua" },
      { label: "Abrandador de Água", to: "/produtos/abrandador-de-agua" },
      { label: "Tratamento para Empresas", to: "/servicos/tratamento-de-agua-industrial" },
    ],
  },
  {
    slug: "tratamento-agua-restaurante",
    nav: "Restaurantes",
    type: "Setor",
    priority: "Média",
    keyword: "tratamento de água para restaurantes",
    secondary: [
      "filtro água cozinha industrial",
      "água para máquina de gelo",
      "vigilância sanitária água",
    ],
    title: "Tratamento de Água para Restaurantes | Vid'Água",
    description:
      "Água tratada para cozinhas industriais, máquinas de gelo e conformidade com a vigilância sanitária.",
    h1: "Tratamento de Água para Restaurantes",
    intro: "Segurança alimentar começa pela qualidade da água.",
    sections: [
      {
        heading: "Pontos críticos de uma cozinha industrial",
        body: "A água entra em contato direto com o alimento: no cozimento, na higienização de hortaliças, na lavagem de utensílios e na produção de gelo. Qualquer contaminação biológica ou excesso de cloro compromete o sabor do prato e, principalmente, a segurança de quem consome.",
        bullets: [
          "Gelo com cheiro, gosto ou aspecto turvo",
          "Incrustação em máquinas de lavar louça e cafeteiras",
          "Bebidas e cafés com sabor alterado",
          "Notificação da vigilância sanitária por falta de laudo",
        ],
      },
      {
        heading: "Filtração dimensionada para o seu volume",
        body: "Projetamos o sistema a partir da vazão real da cozinha e do resultado da análise da água. Em geral, a solução combina filtração central para retenção de partículas e cloro residual, abrandamento onde há dureza elevada e pontos de uso específicos para gelo e café.",
      },
      {
        heading: "Laudos e fiscalização",
        body: "Emitimos laudos de potabilidade em conformidade com a Portaria 888 e mantemos um cronograma de análises periódicas, de modo que o restaurante tenha sempre documentação válida para apresentar em uma fiscalização.",
      },
    ],
    related: [
      { label: "Análise de Água", to: "/servicos/analise-de-agua" },
      { label: "Filtros de Água", to: "/produtos/filtros-de-agua" },
      { label: "Tratamento para Empresas", to: "/servicos/tratamento-de-agua-industrial" },
    ],
  },
  {
    slug: "tratamento-agua-piscina",
    nav: "Piscinas",
    type: "Setor",
    priority: "Média",
    keyword: "tratamento de água de piscina",
    secondary: [
      "água de piscina verde",
      "dosagem cloro piscina",
      "manutenção piscina condomínio",
    ],
    title: "Tratamento de Água de Piscina | Vid'Água",
    description:
      "Tratamento de água de piscina para condomínios, clubes e hotéis: equilíbrio químico, dosagem e manutenção.",
    h1: "Tratamento de Água de Piscina",
    intro: "Equilíbrio químico estável evita água turva e desconforto aos usuários.",
    sections: [
      {
        heading: "Parâmetros que precisam ficar sob controle",
        body: "Água de piscina esverdeada, turva ou com cheiro forte é quase sempre consequência de desequilíbrio químico, não de falta de cloro. O controle correto envolve cloro residual livre, pH, alcalinidade e dureza cálcica trabalhando juntos.",
        bullets: [
          "pH fora da faixa reduz drasticamente o poder do cloro",
          "Alcalinidade baixa faz o pH oscilar a cada aplicação",
          "Dureza inadequada corrói ou incrusta o revestimento",
          "Filtragem insuficiente deixa a água turva mesmo com cloro alto",
        ],
      },
      {
        heading: "Dosagem automática em vez de correção manual",
        body: "Para condomínios, clubes e hotéis, a dosagem manual é imprecisa e depende da rotina do funcionário. Instalamos bombas dosadoras que aplicam cloro e corretor de pH de forma contínua e proporcional, mantendo a água estável todos os dias, inclusive nos fins de semana de maior uso.",
      },
      {
        heading: "Rotina de manutenção e análise",
        body: "Complementamos com limpeza e troca das mídias do filtro, verificação da bomba de recirculação e análises periódicas da água, com registro dos resultados para a administração do condomínio ou do clube.",
      },
    ],
    related: [
      { label: "Bomba Dosadora de Cloro", to: "/produtos/bomba-dosadora-cloro" },
      { label: "Produtos Químicos", to: "/produtos/produtos-quimicos-agua" },
      { label: "Manutenção de Sistemas", to: "/servicos/manutencao-sistemas-tratamento" },
    ],
  },
  {
    slug: "tratamento-agua-comercial",
    nav: "Academias e Clínicas",
    type: "Setor",
    priority: "Baixa-Média",
    keyword: "tratamento água academia",
    secondary: ["tratamento água clínica", "tratamento água consultório"],
    title: "Tratamento de Água para Academias, Clínicas e Consultórios | Vid'Água",
    description:
      "Soluções de tratamento de água para academias, clínicas e consultórios, com laudos e manutenção programada.",
    h1: "Tratamento de Água para Academias, Clínicas e Consultórios",
    intro: "Três segmentos com necessidades próximas e soluções compactas.",
    sections: [
      {
        heading: "Academias",
        body: "Vestiários com uso intenso expõem qualquer falha da água: chuveiros com baixa pressão por incrustação, manchas nos boxes e cheiro de cloro no ambiente fechado. Filtração central e abrandamento resolvem o conforto do aluno e ainda prolongam a vida útil de aquecedores e torneiras.",
      },
      {
        heading: "Clínicas",
        body: "Procedimentos de higienização, autoclaves e equipamentos sensíveis exigem água livre de partículas e com dureza controlada. Dimensionamos o sistema a partir da análise laboratorial e emitimos os laudos de potabilidade exigidos pela vigilância sanitária.",
      },
      {
        heading: "Consultórios",
        body: "Consultórios odontológicos e de pequeno porte precisam de soluções compactas: filtração no ponto de uso, controle de cloro e análises periódicas. Projetos simples de instalar, com manutenção programada e custo previsível.",
      },
    ],
    related: [
      { label: "Análise de Água", to: "/servicos/analise-de-agua" },
      { label: "Filtros de Água", to: "/produtos/filtros-de-agua" },
      { label: "Tratamento para Empresas", to: "/servicos/tratamento-de-agua-industrial" },
    ],
  },
  {
    slug: "tratamento-efluentes",
    nav: "Efluentes",
    type: "Serviço",
    priority: "Média",
    keyword: "tratamento de efluentes",
    secondary: [
      "estação de tratamento de efluentes",
      "efluente industrial",
      "descarte de efluentes",
    ],
    title: "Tratamento de Efluentes Industriais | Vid'Água",
    description:
      "Projetos de tratamento de efluentes com foco em conformidade ambiental e redução de custo de descarte.",
    h1: "Tratamento de Efluentes",
    intro: "Conformidade ambiental com processos dimensionados para cada efluente.",
    sections: [],
    related: [{ label: "Água de Reuso", to: "/servicos/agua-de-reuso" }],
  },
  {
    slug: "agua-de-reuso",
    nav: "Água de Reuso",
    type: "Serviço",
    priority: "Média",
    keyword: "água de reuso",
    secondary: ["reuso de água industrial", "sistema de reuso de água", "economia de água"],
    title: "Água de Reuso: Sistemas e Economia | Vid'Água",
    description:
      "Sistemas de água de reuso para indústrias e condomínios: redução de consumo e retorno sobre investimento.",
    h1: "Água de Reuso",
    intro: "Reduzir consumo de água potável com segurança técnica e sanitária.",
    sections: [],
    related: [{ label: "Tratamento de Efluentes", to: "/servicos/tratamento-efluentes" }],
  },
  {
    slug: "por-que-vidagua",
    nav: "Por que Vid'Água",
    type: "Institucional",
    priority: "Alta",
    keyword: "empresa confiável tratamento água",
    secondary: [
      "melhor empresa análise de água",
      "empresa especializada poço artesiano",
      "vidagua análise água",
      "vidagua tratamento água",
      "vidagua confiável",
    ],
    title: "Por que escolher a Vid'Água | Empresa Confiável em Tratamento de Água",
    description:
      "Mais de 30 anos, equipe técnica própria e laudos em conformidade. Conheça diferenciais, certificações e depoimentos.",
    h1: "Por que escolher a Vid'Água",
    intro:
      "Mais de três décadas resolvendo problemas de água em residências, condomínios, hotéis e indústrias, com laboratório próprio em São Paulo.",
    sections: [
      {
        heading: "Mais de 30 anos de experiência prática",
        body: "A Vid'Água nasceu em São Paulo e construiu sua reputação resolvendo casos reais: poços com ferro e manganês, condomínios notificados pela vigilância, indústrias com incrustação em linhas de vapor. Essa bagagem encurta o caminho entre o problema e a solução certa.",
      },
      {
        heading: "Laboratório próprio: diagnóstico antes do orçamento",
        body: "Nosso maior diferencial é analisar a sua água antes de indicar qualquer equipamento. Avaliamos os componentes químicos e biológicos da amostra e só então dimensionamos as mídias filtrantes e a dosagem necessárias. Não vendemos solução de prateleira.",
        bullets: [
          "Análise físico-química e microbiológica da amostra",
          "Dimensionamento por vazão, pressão e carga contaminante",
          "Proposta técnica com o que é necessário, sem excedente",
        ],
      },
      {
        heading: "Conformidade legal como padrão",
        body: "Emitimos laudos com validade legal, em conformidade com a Portaria 888 do Ministério da Saúde, e realizamos o monitoramento periódico de poços artesianos já legalizados junto à Vigilância Sanitária (Covisa).",
      },
      {
        heading: "Equipe técnica própria",
        body: "Engenheiros, geólogos e técnicos químicos acompanham o projeto do diagnóstico à manutenção. A mesma equipe que analisa a água instala e mantém o sistema, o que evita diagnósticos contraditórios e retrabalho.",
      },
      {
        heading: "Soluções escaláveis e atendimento nacional",
        body: "Atendemos desde uma residência com poço até complexos industriais e condomínios de grande porte, com contratos de manutenção preventiva e monitoramento contínuo. Fornecemos equipamentos e insumos para todo o Brasil.",
      },
    ],
    related: [
      { label: "Sobre a Vid'Água", to: "/sobre" },
      { label: "Análise de Água", to: "/servicos/analise-de-agua" },
      { label: "Monitoramento da Qualidade da Água", to: "/servicos/monitoramento-qualidade-agua" },
    ],
  },
  {
    slug: "servicos",
    nav: "Serviços",
    type: "Hub",
    priority: "Alta",
    keyword: "serviços de tratamento de água",
    secondary: ["serviços análise de água", "serviços poço artesiano", "empresa de serviços de água"],
    title: "Serviços de Tratamento e Análise de Água | Vid'Água",
    description:
      "Todos os serviços da Vid'Água: análise, tratamento, poço artesiano, monitoramento e manutenção de sistemas.",
    h1: "Nossos Serviços",
    intro: "Hub de navegação com todos os serviços prestados.",
    sections: [],
    related: [
      { label: "Análise de Água", to: "/servicos/analise-de-agua" },
      { label: "Tratamento de Água", to: "/servicos/tratamento-de-agua" },
      { label: "Monitoramento de Poço Artesiano", to: "/servicos/monitoramento-poco-artesiano" },
      { label: "Tratamento de Água de Poço", to: "/servicos/manutencao-poco-artesiano" },
      { label: "Monitoramento da Qualidade da Água", to: "/servicos/monitoramento-qualidade-agua" },
      { label: "Manutenção de Sistemas", to: "/servicos/manutencao-sistemas-tratamento" },
      { label: "Tratamento de Efluentes", to: "/servicos/tratamento-efluentes" },
      { label: "Água de Reuso", to: "/servicos/agua-de-reuso" },
      { label: "Tratamento para Empresas", to: "/servicos/tratamento-de-agua-industrial" },
    ],
    problems: [
      { label: "Água Dura", to: "/agua-dura" },
      { label: "Água com Ferro e Manganês", to: "/agua-com-ferro-manganes" },
      { label: "Água com Cheiro", to: "/agua-turva-cheiro-cloro" },
      { label: "Água com Bactéria", to: "/contaminacao-agua" },
    ],
  },
  {
    slug: "produtos",
    nav: "Produtos",
    type: "Hub",
    priority: "Alta",
    keyword: "produtos para tratamento de água",
    secondary: [
      "equipamentos tratamento água",
      "comprar produtos tratamento água",
      "fornecedor produtos água",
    ],
    title: "Produtos para Tratamento de Água | Vid'Água",
    description:
      "Bombas dosadoras, filtros, abrandadores, desmineralizadores e produtos químicos para tratamento de água.",
    h1: "Nossos Produtos",
    intro: "Linha de produtos com foco em qualidade e conformidade técnica.",
    sections: [],
    related: [
      { label: "Bomba Dosadora de Cloro", to: "/produtos/bomba-dosadora-cloro" },
      { label: "Bomba Dosadora de Produtos Químicos", to: "/produtos/bomba-dosadora-agua" },
      { label: "Filtros de Água", to: "/produtos/filtros-de-agua" },
      { label: "Abrandador de Água", to: "/produtos/abrandador-de-agua" },
      { label: "Desmineralizador de Água", to: "/produtos/desmineralizador-de-agua" },
      { label: "Água Destilada", to: "/produtos/agua-destilada" },
      { label: "Produtos Químicos", to: "/produtos/produtos-quimicos-agua" },
    ],
  },
  {
    slug: "blog",
    nav: "Blog",
    type: "Blog",
    priority: "Média-Alta",
    keyword: "blog qualidade da água",
    secondary: ["dicas tratamento de água", "problemas comuns na água", "artigos sobre água"],
    title: "Blog sobre Qualidade e Tratamento de Água | Vid'Água",
    description:
      "Artigos sobre qualidade da água, problemas comuns, legislação e manutenção de sistemas de tratamento.",
    h1: "Blog",
    intro: "Conteúdo técnico em linguagem acessível. Categorias: Problemas Comuns, Qualidade da Água, Legislação e Manutenção.",
    sections: [],
  },
  {
    slug: "sobre",
    nav: "Sobre",
    type: "Institucional",
    priority: "Alta",
    keyword: "sobre a Vid'Água",
    secondary: ["história vidagua", "empresa de água desde 1990", "equipe vidagua"],
    title: "Sobre a Vid'Água | Mais de 30 Anos em Tratamento de Água",
    description:
      "Conheça a Vid'Água: história, propósito, equipe técnica e atuação em análise e tratamento de água no Brasil.",
    h1: "Sobre a Vid'Água",
    intro: "Apresentação institucional, sem linguagem de propaganda.",
    sections: [],
  },
  {
    slug: "contato",
    nav: "Contato",
    type: "Conversão",
    priority: "Alta",
    keyword: "contato Vid'Água",
    secondary: [
      "orçamento tratamento de água",
      "falar com especialista em água",
      "solicitar análise de água",
    ],
    title: "Contato e Orçamento | Vid'Água",
    description:
      "Fale com os especialistas da Vid'Água e solicite seu orçamento de análise ou tratamento de água.",
    h1: "Entre em Contato",
    intro: "Fale com nossos especialistas e solicite seu orçamento.",
    sections: [],
  },
];

export const PAGES_BY_SLUG: Record<string, PageDef> = Object.fromEntries(
  PAGES.map((p) => [p.slug, p]),
);

export const NAV = [
  { label: "Serviços", to: "/servicos" },
  { label: "Produtos", to: "/produtos" },
  { label: "Para Empresas", to: "/servicos/tratamento-de-agua-industrial" },
  { label: "Blog", to: "/blog" },
  { label: "Sobre", to: "/sobre" },
  { label: "Contato", to: "/contato" },
];

/** Slugs que passaram a viver dentro de /servicos. */
export const SERVICE_SLUGS = [
  "analise-de-agua",
  "tratamento-de-agua",
  "monitoramento-poco-artesiano",
  "manutencao-poco-artesiano",
  "monitoramento-qualidade-agua",
  "manutencao-sistemas-tratamento",
  "tratamento-efluentes",
  "agua-de-reuso",
  "tratamento-de-agua-industrial",
] as const;

/** Slugs que passaram a viver dentro de /produtos. */
export const PRODUCT_SLUGS = [
  "bomba-dosadora-cloro",
  "bomba-dosadora-agua",
  "filtros-de-agua",
  "abrandador-de-agua",
  "desmineralizador-de-agua",
  "agua-destilada",
  "produtos-quimicos-agua",
] as const;

export function pathFor(slug: string) {
  if (!slug) return "/";
  if ((SERVICE_SLUGS as readonly string[]).includes(slug)) return `/servicos/${slug}`;
  if ((PRODUCT_SLUGS as readonly string[]).includes(slug)) return `/produtos/${slug}`;
  return `/${slug}`;
}

/** Lista fixa exibida na coluna lateral das páginas de serviço. */
export const SERVICE_LINKS = SERVICE_SLUGS.map((slug) => ({
  slug,
  label: PAGES_BY_SLUG[slug]?.nav ?? slug,
  to: `/servicos/${slug}`,
}));

/** Lista fixa exibida na coluna lateral das páginas de produto. */
export const PRODUCT_LINKS = PRODUCT_SLUGS.map((slug) => ({
  slug,
  label: PAGES_BY_SLUG[slug]?.nav ?? slug,
  to: `/produtos/${slug}`,
}));

/** Domínio oficial usado nas URLs canônicas. */
export const CANONICAL_ORIGIN = "https://www.vidagua.com.br";

export function canonicalUrl(path: string) {
  return path === "/" ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${path}`;
}

export function headFor(p: PageDef) {
  const url = canonicalUrl(pathFor(p.slug));

  return {
    meta: [
      { title: p.title },
      { name: "description", content: p.description },
      { name: "keywords", content: [p.keyword, ...p.secondary].join(", ") },
      { property: "og:title", content: p.title },
      { property: "og:description", content: p.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: p.title },
      { name: "twitter:description", content: p.description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: schemasFor(p, url, CONTACT),
  };
}

/** Dados oficiais de contato da Vid'Água. */
export const CONTACT = {
  phones: ["(11) 3746-6747", "(11) 3746-0889"],
  phoneHrefs: ["tel:+551137466747", "tel:+551137460889"],
  whatsapp: "(11) 97796-7170",
  whatsappUrl: "https://wa.me/5511977967170",
  email: "vidagua@vidagua.com.br",
  emailHref: "mailto:vidagua@vidagua.com.br",
  addressLines: [
    "R. José Pedro do Amaral, 379",
    "Jardim Monte Kemel — São Paulo/SP",
    "CEP: 05632-030",
  ],
  hours: "Segunda a sexta, em horário comercial",
} as const;

const PAGE_BY_PATH: Record<string, PageDef> = Object.fromEntries(
  PAGES.map((p) => [pathFor(p.slug), p]),
);

/** Descrição curta usada nos cartões de links internos. */
export function summaryForPath(to: string) {
  return PAGE_BY_PATH[to]?.description ?? "";
}
