export const EN = {
  navbar: {
    about: 'About',
    work: 'Work',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
  },

  hero: {
    greeting: 'Hello, I am',
    role: 'Full Stack Developer (Node.js | TypeScript)',

    titleLine1: 'I build systems',
    titleGradient: ' that perform',
    titleLine2Suffix: 'under',
    titleLine3: 'real-world load.',

    description:
      "I'm Ryan, a Full Stack Developer based in Fortaleza, Brazil. In three months I went from intern to owning IT at Arca Transportes, where I architected SEFAZ tax integrations and a production TMS with NestJS and React.",

    availability: 'Open to new opportunities',
    stackLabel: 'Core stack',

    viewWork: 'View my work',
    contact: 'Contact me',
  },

  about: {
    label: '01 — About',
    eyebrow: 'About me',

    title: 'Turning complexity into',
    titleGradient: 'systems that scale.',

    headerIndex: '02 / About',

    whoIAm: 'Who I am',

    intro:
      "I'm Ryan, a Junior Full Stack Developer who went from intern to owning a company's IT department in three months — now I design reliable architectures and untangle complex business rules.",

    codeDesign: 'Code × Systems',

    whatIDo: 'What I do',

    bodyText1:
      'I enjoy building systems that are not only functional, but resilient and built to scale — from tax-compliant integrations to logistics platforms handling real operations.',

    bodyText2:
      'My main focus is backend architecture with Node.js and NestJS, where I apply Domain-Driven Design to isolate complex business rules and keep systems maintainable.',

    buildingWithIntention: 'Building for performance',

    stats: {
      promotion: 'Months from intern to IT lead',
      fiscal: 'Tax documents integrated with SEFAZ',
      tables: 'Relational tables modeled',
    },

    basedIn: 'Fortaleza, CE — Brazil',

    available: 'Available for opportunities',
  },

  work: {
    eyebrow: 'Selected work',

    title: 'A selection of systems',
    titleBuilt: "I've built with",
    titleGradient: 'performance in mind.',

    intro: 'Each project is a combination of architecture, optimization and attention to reliability.',

    viewAll: 'View all projects',

    liveDemo: 'Live demo',

    moreProjects: 'More projects coming soon',

    codeDesign: 'Code × Systems',

    projects: [
      {
        title: 'Floreiamô — Plant & Macramé Store',
        description:
          'E-commerce for a plant and macramé shop in Fortaleza: product catalog, cart, customer feedback and a WhatsApp-first checkout flow, built with Next.js, Prisma and PostgreSQL.',
      },
      {
        title: 'Resume Template',
        description:
          'A LaTeX resume template turned into a free web resume builder — no sign-up, no server uploads, everything runs in the browser, built to read cleanly in ATS scanners.',
      },
      {
        title: 'BarberManeger',
        description:
          'A PWA for booking appointments and managing services at barbershops, with Google sign-in and an admin area for barbers.',
      },
    ],
  },

  skills: {
    label: '03 — Skills',

    titleLine1: 'The',
    titleLine2: 'tools',
    titleLine3: 'I',
    titleLine4: 'use',

    titleLine5: 'to',
    titleLine6: 'build',
    titleLine7: 'fast',

    titleGradient: 'systems.',

    intro:
      'Technologies and practices I use to build performant, reliable and scalable systems.',

    cards: {
      frontend: {
        title: 'Frontend',
        description: 'Interfaces built with React and Next.js, using lean, reusable components.',
      },

      backend: {
        title: 'Backend',
        description: 'APIs and system logic built with Node.js and NestJS, engineered for reliability.',
      },

      databases: {
        title: 'Databases',
        description: 'PostgreSQL modeling and query optimization for systems with 100+ relational tables.',
      },

      development: {
        title: 'Architecture',
        description: 'Domain-Driven Design and microservices to isolate and protect complex business rules.',
      },

      tools: {
        title: 'Tools',
        description: 'Git, Docker and RabbitMQ to support reliable delivery pipelines.',
      },

      workflow: {
        title: 'Infrastructure',
        description: 'API gateways, Keycloak, PWAs and Linux basics that round out my day-to-day workflow.',
      },
    },

    bottomNote: 'Always optimizing · Always building',
  },

  experience: {
    label: '04 — Experience',
    titleLine1: 'My',
    titleLine2: 'journey',
    titleLine3: 'so far.',
    intro:
      'Hands-on experience shipping production systems, integrating government tax APIs and leading a company\'s IT department and serving freelance clients — while studying Software Engineering.',
    jobs: [
      {
        meta: 'CURRENT · ARCA TRANSPORTES',
        role: 'Junior Full Stack Developer',
        company: 'Arca Transportes · Fortaleza, CE',
        description:
          'Technical lead for the IT department, driving software development and infrastructure management. Architected SEFAZ integrations for CT-e, CTRC and NF-e issuance using Domain-Driven Design, and built a full TMS for collections, deliveries and billing with NestJS and React, plus a driver PWA and data modeling for a database with 100+ relational tables.',
      },
      {
        meta: 'CURRENT · FREELANCE',
        role: 'Freelance Full Stack Developer',
        company: 'Independent projects · Remote',
        description:
          'Alongside my full-time role, I freelance building custom websites and systems for small businesses — from e-commerce to online booking — growing both technically and as an entrepreneur: from gathering requirements with clients to shipping to production.',
      },
      {
        meta: 'APR 2025 — JUN 2025',
        role: 'Web Development Intern',
        company: 'Arca Transportes · Fortaleza, CE',
        description:
          "Started with hands-on web development and support for existing systems, quickly earning early promotion to full technical ownership of IT. Built a driver PWA to log delivery occurrences and geolocation, streamlining operational data flow.",
      },
      {
        meta: '2025 — 2028 · IN PROGRESS',
        role: "Bachelor's in Software Engineering",
        company: 'Uniateneu · Fortaleza, CE',
        description:
          'Ongoing degree that complements day-to-day engineering work with software engineering fundamentals, data structures and systems architecture.',
      },
    ],
    bottom: 'Building · Optimizing · Evolving',
  },

  contact: {
    label: 'Contact',

    titleLine1: "Let's",
    titleLine2: 'build',
    titleLine3: 'something',
    titleGradient: 'that scales.',

    intro:
      "Have a system, performance challenge or opportunity you'd like to talk about? I'd love to hear from you.",

    github: {
      label: 'Code',
      description: 'Explore my projects, experiments and code.',
      ariaLabel: "Visit Ryan's GitHub",
    },

    linkedin: {
      label: 'Professional',
      description: 'Connect with me and see my professional journey.',
      ariaLabel: "Visit Ryan's LinkedIn",
    },

    email: {
      label: 'Direct',
      description: "Have something in mind? Let's start a conversation.",
      openGmail: 'Open in Gmail',
      copy: 'Copy email',
      copied: 'Copied!',
      subject: 'Reaching out from your portfolio',
    },

    availability: 'Open to opportunities',
    specialization: 'Full Stack Development (Node.js | TypeScript)',

    bottom: 'Thanks for stopping by.',
  },

  companion: {
    label: 'Navigation tips',
    show: 'Show tip',
    hide: 'Hide tip',
    about: {
      text: "Hi! I'm Ryan's little ghost. Want to see the projects he's shipped?",
      cta: 'See projects',
    },
    work: {
      text: 'Every one of these projects is live. Hit “Live demo” to try them!',
      cta: 'See the stack',
    },
    skills: {
      text: 'Curious where he uses all of this day to day?',
      cta: 'See experience',
    },
    experience: {
      text: 'From intern to owning IT in three months. Want to talk?',
      cta: 'Contact Ryan',
    },
    contact: {
      text: 'Pick one: LinkedIn, GitHub or email. Thanks for stopping by!',
      cta: 'Back to top',
    },
  },

  common: {
    viewProject: 'View project',
    seeMore: 'See more',
    back: 'Back',
    next: 'Next',
  },
};
