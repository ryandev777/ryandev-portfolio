export const PT = {
  navbar: {
    about: 'Sobre',
    work: 'Projetos',
    skills: 'Habilidades',
    experience: 'Experiência',
    contact: 'Contato',
  },

  hero: {
    greeting: 'Olá, eu sou',
    role: 'Desenvolvedor Full Stack (Node.js | TypeScript)',

    titleLine1: 'Eu construo sistemas',
    titleGradient: ' que performam',
    titleLine2Suffix: 'sob',
    titleLine3: 'carga real.',

    description:
      'Sou o Ryan, um Desenvolvedor Full Stack focado em Node.js e TypeScript, construindo arquiteturas de backend e sistemas que se mantêm confiáveis sob carga real.',

    viewWork: 'Ver meus projetos',
    contact: 'Entre em contato',
    downloadCv: 'Baixar currículo',
  },

  about: {
    label: '01 — Sobre',
    eyebrow: 'Sobre mim',
    title: 'Transformando complexidade em',
    titleGradient: 'sistemas que escalam.',

    headerIndex: '02 / Sobre',

    whoIAm: 'Quem sou eu',

    intro:
      'Sou o Ryan, um Desenvolvedor Full Stack que saiu de Jovem Aprendiz para responsável pelo setor de TI de uma empresa em três meses — hoje projeto arquiteturas confiáveis e desenrolo regras de negócio complexas.',

    codeDesign: 'Código × Sistemas',

    whatIDo: 'O que faço',

    bodyText1:
      'Gosto de construir sistemas que não sejam apenas funcionais, mas resilientes e prontos para escalar — de integrações tributárias a plataformas logísticas em produção.',

    bodyText2:
      'Meu foco principal é arquitetura de backend com Node.js e NestJS, onde aplico Domain-Driven Design para isolar regras de negócio complexas e manter os sistemas fáceis de manter.',

    buildingWithIntention: 'Construindo para performance',

    stats: {
      coffees: 'Cafés consumidos',
      projects: 'Projetos concluídos',
      tables: 'Tabelas relacionais modeladas',
    },

    basedIn: 'Baseada no Brasil',

    available: 'Disponível para oportunidades',
  },

  work: {
    eyebrow: 'Projetos selecionados',

    title: 'Uma seleção de sistemas',
    titleBuilt: 'que construí com',
    titleGradient: 'foco em performance.',

    intro: 'Cada projeto combina arquitetura, otimização e atenção à confiabilidade.',

    viewAll: 'Ver todos os projetos',

    liveDemo: 'Ver projeto',

    moreProjects: 'Mais projetos em breve',
    codeDesign: 'Código × Sistemas',

    projects: [
      {
        title: 'Floreiamô — Loja de Plantas & Macramês',
        description:
          'E-commerce para uma loja de plantas e macramês em Fortaleza: catálogo de produtos, carrinho, feedbacks de clientes e um fluxo de compra via WhatsApp, construído com Next.js, Prisma e PostgreSQL.',
      },
      {
        title: 'Resume Template',
        description:
          'Um modelo de currículo em LaTeX transformado em gerador de currículo web gratuito — sem cadastro, sem envio para servidor, tudo roda no navegador, feito para ser lido corretamente por sistemas ATS.',
      },
    ],
  },

  skills: {
    label: '03 — Habilidades',

    titleLine1: 'As',
    titleLine2: 'ferramentas',
    titleLine3: 'que',
    titleLine4: 'uso',

    titleLine5: 'para',
    titleLine6: 'criar',
    titleLine7: 'sistemas',

    titleGradient: 'rápidos.',

    intro:
      'Tecnologias e práticas que utilizo para criar sistemas performáticos, confiáveis e escaláveis.',

    cards: {
      frontend: {
        title: 'Frontend',
        description: 'Interfaces construídas com React e Next.js, usando componentes enxutos e reutilizáveis.',
      },

      backend: {
        title: 'Backend',
        description: 'APIs e lógica de sistemas construídas com Node.js e NestJS, projetadas para confiabilidade.',
      },

      databases: {
        title: 'Bancos de dados',
        description: 'Modelagem PostgreSQL e otimização de queries para sistemas com mais de 100 tabelas relacionais.',
      },

      development: {
        title: 'Arquitetura',
        description: 'Domain-Driven Design e microsserviços para isolar e proteger regras de negócio complexas.',
      },

      tools: {
        title: 'Ferramentas',
        description: 'Git, Docker e RabbitMQ para dar suporte a pipelines de entrega confiáveis.',
      },

      workflow: {
        title: 'Infraestrutura',
        description: 'API gateways, Keycloak, PWAs e noções de Linux que completam meu fluxo diário.',
      },
    },

    bottomNote: 'Sempre otimizando · Sempre construindo',
  },

  experience: {
    label: '04 — Experiência',

    titleLine1: 'Onde',
    titleLine2: 'já',
    titleLine3: 'trabalhei.',

    intro:
      'Experiência prática construindo sistemas escaláveis, integrando APIs tributárias governamentais e liderando o setor de TI de uma empresa.',

    jobs: [
      {
        meta: 'ATUAL · ARCA TRANSPORTES',
        role: 'Analista de Desenvolvimento e Infraestrutura de TI',
        company: 'Arca Transportes · Fortaleza, CE',
        description:
          'Responsabilidade técnica pelo setor de TI, liderando o desenvolvimento de software e a gestão da infraestrutura. Arquitetei integrações com a SEFAZ para emissão de CTe, CTRC e NF-e aplicando Domain-Driven Design, e desenvolvi um TMS completo para coletas, entregas e faturamento com NestJS e React, além de um PWA para motoristas e a modelagem de um banco com mais de 100 tabelas relacionais.',
      },
      {
        meta: 'ABR 2025 — JUN 2025',
        role: 'Jovem Aprendiz em Desenvolvimento Web',
        company: 'Arca Transportes · Fortaleza, CE',
        description:
          'Iniciei com foco em aprendizado prático de desenvolvimento web e suporte a sistemas existentes, com efetivação antecipada para a responsabilidade técnica de TI. Desenvolvi um PWA para motoristas focado no registro de ocorrências de coletas/entregas e geolocalização.',
      },
    ],

    bottom: 'Construindo · Otimizando · Evoluindo',
  },

  contact: {
    label: 'Contato',

    titleLine1: 'Vamos',
    titleLine2: 'construir',
    titleLine3: 'algo',
    titleGradient: 'que escala.',

    intro:
      'Tem um sistema, desafio de performance ou oportunidade sobre a qual gostaria de conversar? Vou adorar ouvir você.',

    github: {
      label: 'Código',
      description: 'Explore meus projetos, experimentos e código.',
      ariaLabel: 'Visitar o GitHub do Ryan',
    },

    linkedin: {
      label: 'Profissional',
      description: 'Conecte-se comigo e conheça minha trajetória profissional.',
      ariaLabel: 'Visitar o LinkedIn do Ryan',
    },

    email: {
      label: 'Direto',
      description: 'Tem algo em mente? Vamos começar uma conversa.',
      ariaLabel: 'Enviar um e-mail',
    },

    availability: 'Disponível para oportunidades',
    specialization: 'Desenvolvimento Full Stack (Node.js | TypeScript)',

    bottom: 'Obrigada pela visita.',
  },

  common: {
    viewProject: 'Ver projeto',
    seeMore: 'Ver mais',
    back: 'Voltar',
    next: 'Próximo',
  },
};
