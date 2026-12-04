import type { Localized } from '@/i18n'

/** English: the source of truth for the shape of `homeTexts`. */
const en = {
  portraitAlt: 'Portrait of Juan Narváez',
  /** Hero badge: version, focus, state. */
  status: ['v6.0-beta', 'Strategy & Execution', 'in progress'],
  headline: {
    first: 'I play support.',
    second: 'Teams win.',
  },
  tagline: 'I turn engineering strategy into shipped work.',
  cta: 'Pick a star to explore',
  /** Where I work from: the Home footer and the contact modal. */
  location: 'Cali, Colombia · UTC-5 · Remote on US time zones',
  sections: {
    /** The body is a function: the card shows how many decisions there are. */
    decisionLog: {
      title: 'Decision log',
      body: (count: number) => (count === 1 ? '1 decision' : `${count} decisions`),
    },
    changelog: { title: 'Changelog', body: 'v0.x → v6.0-beta' },
    howIPlaySupport: { title: 'How I play support', body: 'the manual' },
    contact: { title: 'Contact', body: 'let’s talk' },
    testimonials: { title: 'What teammates say', body: 'from LinkedIn' },
  },
  /** Modal opened from the "Decision log" card; its title is `sections.decisionLog.title`. */
  decisionLog: {
    description: 'The calls I made, the options I weighed, and what happened next.',
    close: 'Close',
    /** Copy for each decision, keyed by id. Version, company and year live in the constants. */
    items: {
      buildVsBuy: {
        title: 'Build vs. buy is a product identity decision.',
        body: 'Why we wrote our own React component library: ~30% faster screen development.',
      },
      qualityCalendar: {
        title: 'Quality is a calendar decision.',
        body: 'A dedicated 3-day testing window, designed with our VP of Engineering.',
      },
      launchDay: {
        title: 'Launches are won before launch day.',
        body: 'How we de-risked VETTX Bridge, the company’s most successful launch.',
      },
      shipsDark: {
        title: 'On-time isn’t about speed. It’s about deciding what ships dark.',
        body: 'Phase 1 on schedule, Phase 2 renewed immediately.',
      },
    },
  },
  /** Modal opened from the "How I play support" card; its title is `sections.howIPlaySupport.title`. */
  howIPlaySupport: {
    description: 'How I work next to engineering leadership.',
    close: 'Close',
    motto: 'Support doesn’t get the kills. Support makes sure the carry wins.',
    /** One working principle per plate, keyed by id: a mono label and its answer. */
    items: {
      communicate: {
        label: 'how I communicate',
        body: 'Urgent or needs a real point of view? I call. Plans and decisions I write down, so they outlive the conversation.',
      },
      prioritize: {
        label: 'how I prioritize',
        body: 'Users and production first, then our goals. I own weekly releases end to end.',
      },
      badNews: {
        label: 'how I deliver bad news',
        body: 'Early, and with options: “this is at risk, here are two or three ways out, and I recommend this one.”',
      },
      needFromYou: {
        label: 'what I need from you',
        body: 'Context and the why, regular 1:1s, and direct challenge. I’d rather be corrected early.',
      },
    },
  },
  /** Modal opened from the "Contact" card; its title is `sections.contact.title`. */
  contact: {
    description: 'One message is enough.',
    close: 'Close',
    pitch:
      'I’m looking for my next step: working next to a VP of Engineering on strategy and execution. If that’s you, let’s talk.',
    /** Accessible name of the email link. */
    emailLabel: (email: string) => `Send an email to ${email}`,
    opensInNewTab: '(opens in a new tab)',
  },
  /** Modal opened from the "Changelog" card; its title is `sections.changelog.title`. */
  changelog: {
    description: 'My career, versioned. A major version means more scope.',
    close: 'Close',
    /** Accessible name of the view switcher. */
    viewsLabel: 'Choose a view',
    views: {
      changelog: 'Changelog',
      experience: 'Work experience',
    },
    /** Shown instead of a year for the release still in progress. */
    inProgress: 'In progress',
    /** Title of each release, keyed by id. Version, companies and year live in the constants. */
    releases: {
      strategyExecution: 'Strategy & Execution',
      frontendLead: 'Frontend Lead',
      deFactoLead: 'De facto lead',
      clientTrust: 'Client trust',
      legacyRefactor: 'Legacy refactor',
      leading: 'Leading',
      firstDeploy: 'First deploy',
      preRelease: 'Pre-release',
    },
    /** Shown instead of an end date for the current position. */
    present: 'Present',
    /** Work location labels, keyed by `Position['location']`. */
    locations: {
      remoteUs: 'Remote (US)',
      cali: 'Cali, Colombia',
      medellin: 'Medellín, Colombia',
    },
    /** Precedes the client's name, e.g. "Globant · Client: Ernst & Young". */
    client: 'Client:',
    /** Title and highlights of each position, keyed by id. Company, dates and location live in the constants. */
    positions: {
      vettxFrontendLead: {
        title: 'Frontend Lead',
        highlights: [
          'Owned the frontend of all VETTX products — web app (React), VETTX Bridge desktop app (Electron), Chrome extension and inbound-lead plugin XLink — leading a team of 2–3 frontend engineers alongside the VP of Engineering, Product, Design and QA.',
          'Led the frontend team to close nearly 8 sprints with zero carry-over, becoming the standout team in VETTX’s technology area.',
          'Extended our custom component library into a shared UI library across the web and desktop apps, so every product ships from one design system.',
          'Co-led AI initiatives with the VP of Engineering, taking the dealer-post image classifier into the product as part of VETTX AI.',
          'Built a custom monitoring library on New Relic and Userpilot to track in-app user activity, giving Product and Engineering visibility into how dealers use the platform.',
          'Redesigned the sprint cadence with the VP of Engineering to give developers and QA a dedicated 3-day testing window, keeping bugs from slipping into releases.',
          'Led the frontend and UX delivery of VETTX Bridge, the company’s most successful launch, with customer adoption well ahead of schedule.',
          'Wrote requirements, spikes and implementation plans for key initiatives — AI features, lazy loading and technical-debt reduction — including the guide that kicked off restructuring the web app’s folder architecture and routing.',
          'Owned weekly production releases for all frontend projects: ran the deployments, verified production and fixed critical issues on the spot to protect end users.',
          'Ran technical interviews to hire the frontend team and served on the hiring panel for our VP of Engineering, assessing candidates’ frontend expertise; grew engineers through 1:1 mentorship, code reviews and Frontend Team Tech Talks.',
        ],
      },
      vettxSeniorFrontend: {
        title: 'Senior Frontend Engineer (Web UI Developer, Level 3)',
        highlights: [
          'Led the frontend team in practice from day one, owning code quality, team workflows and mentoring across seniority levels.',
          'Chose to build a custom React component library instead of an off-the-shelf one, giving VETTX its own look and feel; the extra upfront effort paid off in full control over components and ~30% faster screen development.',
          'Built the core screens customers use every day: managers dashboard, market status views, mobile search and seller messaging.',
          'Built the first version of the PyTorch image-classification model behind VETTX AI’s filter that detects listings posted by dealers, and integrated Vertex AI models for automation and personalization.',
        ],
      },
      stanleySeniorFrontend: {
        title: 'Senior Frontend Engineer (Web UI Developer)',
        highlights: [
          'Frontend lead for an Angular SPA powering smart tool-vending machines used in high-performance environments, including NASA workshops.',
          'Delivered Phase 1 on schedule (Dec 2022), which led to an immediate contract renewal for Phase 2.',
          'Designed and implemented the product’s Feature Flag capability, a foundation for the client’s roadmap.',
          'Documented spikes and technical initiatives to support architecture decisions with the client.',
          'Built custom components with Angular Material/CDK and kept test coverage at 75% with Jasmine.',
          'Ran technical interviews to build the team, mentored developers and organized team tech talks.',
        ],
      },
      autosoftSeniorFrontend: {
        title: 'Senior Frontend Engineer (Web UI Developer)',
        highlights: [
          'Modernized the legacy frontend of a dealer management system, bringing modern Angular practices to an aging codebase.',
          'Refactored outdated views to improve usability and maintainability, delivering a smoother, more intuitive interface for dealership users.',
          'Implemented lazy loading for Angular modules to improve the application’s load performance.',
        ],
      },
      eySeniorFrontend: {
        title: 'Senior Frontend Engineer (Senior Web UI Developer)',
        highlights: [
          'Promoted to Senior after 20 months leading the frontend of EY’s global Reporting app; continued as frontend lead on the Ernst & Young account, owning technical decisions and mentoring the team.',
        ],
      },
      eySemiSeniorFrontend: {
        title: 'Semi-Senior Frontend Engineer (Ssr Advanced Web UI Developer)',
        highlights: [
          'Frontend lead for Ernst & Young’s global Reporting web app, which brings together company reports from multiple sources for 60,000+ employees; worked remotely with a multinational client team.',
          'Led the frontend team: technical and UX decisions, sprint task planning and day-to-day communication with EY stakeholders.',
          'Went beyond the frontend scope early in the project, advising the client as the team’s UI/UX expert.',
          'Strong client feedback on quality and commitment across a 15-month engagement led to my promotion to Senior.',
        ],
      },
      javerianaProfessor: {
        title: 'Adjunct Professor, Web Development',
        highlights: [
          'Taught JavaScript, HTML5, CSS3 and Angular to systems engineering students, from web fundamentals to a full Angular final project.',
        ],
      },
      cafetoFrontend: {
        title: 'Frontend Engineer (Software Engineer)',
        highlights: [
          'Lead frontend developer of Time Master Enertia, a responsive task, time and expense management app; built enrollment, placement-test and course-management features for Colombo Americano.',
        ],
      },
      alertLogicFrontend: {
        title: 'Frontend Engineer (UI Engineer)',
        highlights: [
          'Built Angular UI for the Cloud Defender and Cloud Insight security products. Completed as my degree project, graded 5.0/5.0.',
          'Raised unit-test coverage from 43% to 75%, reducing the bugs reaching the company’s products.',
          'Created a Python script that generated each component’s test file with all dependency injection wired up and ready for detailed unit tests, removing boilerplate that took ~20% of unit-test coding time.',
        ],
      },
      bancoOccidenteIntern: {
        title: 'Requirements Analyst Intern',
        highlights: ['Gathered and documented software requirements with business stakeholders.'],
      },
    },
  },
}

export type HomeTexts = typeof en

/** Copy for the home page and its modals. Spanish is typed against English, so a missing or extra key fails to compile. */
export const homeTexts: Localized<HomeTexts> = {
  en,
  es: {
    portraitAlt: 'Retrato de Juan Narváez',
    status: ['v6.0-beta', 'Estrategia y Ejecución', 'en progreso'],
    headline: {
      first: 'Juego de soporte.',
      second: 'El equipo gana.',
    },
    tagline: 'Convierto la estrategia de ingeniería en trabajo entregado.',
    cta: 'Elige una estrella para explorar',
    location: 'Cali, Colombia · UTC-5 · Remoto en horarios de EE. UU.',
    sections: {
      decisionLog: {
        title: 'Registro de decisiones',
        body: (count) => (count === 1 ? '1 decisión' : `${count} decisiones`),
      },
      changelog: { title: 'Historial de cambios', body: 'v0.x → v6.0-beta' },
      howIPlaySupport: { title: 'Cómo juego de soporte', body: 'el manual' },
      contact: { title: 'Contacto', body: 'hablemos' },
      testimonials: { title: 'Lo que dice mi equipo', body: 'desde LinkedIn' },
    },
    decisionLog: {
      description: 'Las decisiones que tomé, las opciones que sopesé y lo que pasó después.',
      close: 'Cerrar',
      items: {
        buildVsBuy: {
          title: 'Construir o comprar es una decisión de identidad de producto.',
          body: 'Por qué escribimos nuestra propia librería de componentes en React: desarrollo de pantallas ~30% más rápido.',
        },
        qualityCalendar: {
          title: 'La calidad es una decisión de calendario.',
          body: 'Una ventana de pruebas dedicada de 3 días, diseñada con nuestro VP de Ingeniería.',
        },
        launchDay: {
          title: 'Los lanzamientos se ganan antes del día del lanzamiento.',
          body: 'Cómo redujimos el riesgo de VETTX Bridge, el lanzamiento más exitoso de la empresa.',
        },
        shipsDark: {
          title: 'Llegar a tiempo no es cuestión de velocidad. Es decidir qué sale apagado.',
          body: 'Fase 1 a tiempo, Fase 2 renovada de inmediato.',
        },
      },
    },
    howIPlaySupport: {
      description: 'Cómo trabajo junto al liderazgo de ingeniería.',
      close: 'Cerrar',
      motto: 'El soporte no se lleva las kills. El soporte se asegura de que el carry gane.',
      items: {
        communicate: {
          label: 'cómo me comunico',
          body: '¿Es urgente o necesita un punto de vista real? Llamo. Los planes y las decisiones los dejo por escrito, para que sobrevivan a la conversación.',
        },
        prioritize: {
          label: 'cómo priorizo',
          body: 'Primero los usuarios y producción, luego nuestras metas. Soy dueño de los releases semanales de principio a fin.',
        },
        badNews: {
          label: 'cómo doy malas noticias',
          body: 'Temprano y con opciones: “esto está en riesgo, hay dos o tres salidas, y recomiendo esta”.',
        },
        needFromYou: {
          label: 'lo que necesito de ti',
          body: 'Contexto y el porqué, 1:1s regulares y que me cuestiones de frente. Prefiero que me corrijan temprano.',
        },
      },
    },
    contact: {
      description: 'Un mensaje es suficiente.',
      close: 'Cerrar',
      pitch:
        'Busco mi siguiente paso: trabajar junto a un VP of Engineering en estrategia y ejecución. Si eres tú, hablemos.',
      emailLabel: (email) => `Enviar un correo a ${email}`,
      opensInNewTab: '(se abre en una pestaña nueva)',
    },
    changelog: {
      description: 'Mi carrera, versionada. Una versión mayor significa más alcance.',
      close: 'Cerrar',
      viewsLabel: 'Elige una vista',
      views: {
        changelog: 'Historial',
        experience: 'Experiencia laboral',
      },
      inProgress: 'En progreso',
      releases: {
        strategyExecution: 'Estrategia y Ejecución',
        frontendLead: 'Frontend Lead',
        deFactoLead: 'Líder de facto',
        clientTrust: 'Confianza del cliente',
        legacyRefactor: 'Refactor de legado',
        leading: 'Liderando',
        firstDeploy: 'Primer deploy',
        preRelease: 'Pre-lanzamiento',
      },
      present: 'Actualidad',
      locations: {
        remoteUs: 'Remoto (EE. UU.)',
        cali: 'Cali, Colombia',
        medellin: 'Medellín, Colombia',
      },
      client: 'Cliente:',
      positions: {
        vettxFrontendLead: {
          title: 'Frontend Lead',
          highlights: [
            'Responsable del frontend de todos los productos de VETTX — app web (React), app de escritorio VETTX Bridge (Electron), extensión de Chrome y el plugin de leads entrantes XLink — liderando un equipo de 2–3 ingenieros frontend junto al VP de Ingeniería, Producto, Diseño y QA.',
            'Lideré al equipo de frontend a cerrar cerca de 8 sprints sin trabajo arrastrado, convirtiéndolo en el equipo destacado del área de tecnología de VETTX.',
            'Extendí nuestra librería de componentes propia a una librería de UI compartida entre las apps web y de escritorio, para que todos los productos salgan de un mismo sistema de diseño.',
            'Co-lideré iniciativas de IA con el VP de Ingeniería, llevando al producto el clasificador de imágenes de publicaciones de concesionarios como parte de VETTX AI.',
            'Construí una librería de monitoreo propia sobre New Relic y Userpilot para seguir la actividad de los usuarios en la app, dando a Producto e Ingeniería visibilidad sobre cómo usan la plataforma los concesionarios.',
            'Rediseñé la cadencia de sprints con el VP de Ingeniería para dar a desarrollo y QA una ventana de pruebas dedicada de 3 días, evitando que los bugs se colaran en los releases.',
            'Lideré la entrega de frontend y UX de VETTX Bridge, el lanzamiento más exitoso de la empresa, con una adopción de clientes muy por delante de lo previsto.',
            'Escribí requerimientos, spikes y planes de implementación para iniciativas clave — funcionalidades de IA, lazy loading y reducción de deuda técnica — incluida la guía que dio inicio a la reestructuración de la arquitectura de carpetas y el enrutamiento de la app web.',
            'Responsable de los releases semanales a producción de todos los proyectos de frontend: ejecuté los despliegues, verifiqué producción y corregí problemas críticos en el momento para proteger a los usuarios finales.',
            'Hice entrevistas técnicas para contratar al equipo de frontend y formé parte del panel de selección de nuestro VP de Ingeniería, evaluando la experiencia en frontend de los candidatos; hice crecer a los ingenieros con mentoría 1:1, code reviews y Tech Talks del equipo de frontend.',
          ],
        },
        vettxSeniorFrontend: {
          title: 'Senior Frontend Engineer (Web UI Developer, Nivel 3)',
          highlights: [
            'Lideré en la práctica el equipo de frontend desde el primer día, a cargo de la calidad del código, los flujos de trabajo del equipo y la mentoría en todos los niveles de seniority.',
            'Decidí construir una librería de componentes en React propia en lugar de una de terceros, dándole a VETTX una identidad visual propia; el esfuerzo inicial se pagó con control total sobre los componentes y un desarrollo de pantallas ~30% más rápido.',
            'Construí las pantallas principales que los clientes usan a diario: el dashboard de gerentes, las vistas de estado del mercado, la búsqueda móvil y la mensajería con vendedores.',
            'Construí la primera versión del modelo de clasificación de imágenes en PyTorch detrás del filtro de VETTX AI que detecta publicaciones hechas por concesionarios, e integré modelos de Vertex AI para automatización y personalización.',
          ],
        },
        stanleySeniorFrontend: {
          title: 'Senior Frontend Engineer (Web UI Developer)',
          highlights: [
            'Líder de frontend de una SPA en Angular que impulsa máquinas expendedoras inteligentes de herramientas usadas en entornos de alto rendimiento, incluidos talleres de la NASA.',
            'Entregué la Fase 1 a tiempo (dic 2022), lo que llevó a la renovación inmediata del contrato para la Fase 2.',
            'Diseñé e implementé la capacidad de Feature Flags del producto, una base para el roadmap del cliente.',
            'Documenté spikes e iniciativas técnicas para respaldar las decisiones de arquitectura con el cliente.',
            'Construí componentes a medida con Angular Material/CDK y mantuve la cobertura de pruebas en 75% con Jasmine.',
            'Hice entrevistas técnicas para armar el equipo, fui mentor de desarrolladores y organicé tech talks del equipo.',
          ],
        },
        autosoftSeniorFrontend: {
          title: 'Senior Frontend Engineer (Web UI Developer)',
          highlights: [
            'Modernicé el frontend legado de un sistema de gestión de concesionarios, llevando prácticas modernas de Angular a una base de código envejecida.',
            'Refactoricé vistas desactualizadas para mejorar la usabilidad y la mantenibilidad, entregando una interfaz más fluida e intuitiva para los usuarios de los concesionarios.',
            'Implementé lazy loading de módulos de Angular para mejorar el rendimiento de carga de la aplicación.',
          ],
        },
        eySeniorFrontend: {
          title: 'Senior Frontend Engineer (Senior Web UI Developer)',
          highlights: [
            'Ascendido a Senior tras 20 meses liderando el frontend de la app global de Reporting de EY; continué como líder de frontend en la cuenta de Ernst & Young, a cargo de las decisiones técnicas y la mentoría del equipo.',
          ],
        },
        eySemiSeniorFrontend: {
          title: 'Semi-Senior Frontend Engineer (Ssr Advanced Web UI Developer)',
          highlights: [
            'Líder de frontend de la app web global de Reporting de Ernst & Young, que reúne reportes de la compañía desde múltiples fuentes para más de 60.000 empleados; trabajé de forma remota con un equipo cliente multinacional.',
            'Lideré el equipo de frontend: decisiones técnicas y de UX, planeación de tareas del sprint y comunicación diaria con los stakeholders de EY.',
            'Fui más allá del alcance de frontend desde el inicio del proyecto, asesorando al cliente como el experto en UI/UX del equipo.',
            'La excelente retroalimentación del cliente sobre calidad y compromiso durante 15 meses llevó a mi ascenso a Senior.',
          ],
        },
        javerianaProfessor: {
          title: 'Profesor de cátedra, Desarrollo Web',
          highlights: [
            'Enseñé JavaScript, HTML5, CSS3 y Angular a estudiantes de ingeniería de sistemas, desde los fundamentos web hasta un proyecto final completo en Angular.',
          ],
        },
        cafetoFrontend: {
          title: 'Frontend Engineer (Software Engineer)',
          highlights: [
            'Desarrollador líder de frontend de Time Master Enertia, una app responsive de gestión de tareas, tiempo y gastos; construí las funcionalidades de inscripción, examen de clasificación y gestión de cursos para el Colombo Americano.',
          ],
        },
        alertLogicFrontend: {
          title: 'Frontend Engineer (UI Engineer)',
          highlights: [
            'Construí la UI en Angular de los productos de seguridad Cloud Defender y Cloud Insight. Realizado como mi proyecto de grado, calificado con 5.0/5.0.',
            'Aumenté la cobertura de pruebas unitarias del 43% al 75%, reduciendo los bugs que llegaban a los productos de la compañía.',
            'Creé un script en Python que generaba el archivo de pruebas de cada componente con toda la inyección de dependencias configurada y listo para pruebas unitarias detalladas, eliminando código repetitivo que tomaba ~20% del tiempo de escritura de pruebas.',
          ],
        },
        bancoOccidenteIntern: {
          title: 'Practicante, Analista de Requerimientos',
          highlights: [
            'Levanté y documenté requerimientos de software con los stakeholders del negocio.',
          ],
        },
      },
    },
  },
}
