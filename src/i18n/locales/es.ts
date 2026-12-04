import type { Texts } from './en'

/** Spanish copy. Must mirror the shape of `en` exactly. */
export const es: Texts = {
  languageSwitch: {
    ariaLabel: 'Español',
  },
  home: {
    portraitAlt: 'Retrato de Juan Narváez',
    status: ['v6.0-beta', 'Estrategia y Ejecución', 'en progreso'],
    headline: {
      first: 'Juego de soporte.',
      second: 'El equipo gana.',
    },
    tagline: 'Convierto la estrategia de ingeniería en trabajo entregado.',
    cta: 'Elige una estrella para explorar',
    sections: {
      decisionLog: { title: 'Registro de decisiones', body: '4 decisiones' },
      changelog: { title: 'Historial de cambios', body: 'v0.x → v6.0-beta' },
      howIPlaySupport: { title: 'Cómo juego de soporte', body: 'el manual' },
      contact: { title: 'Contacto', body: 'hablemos' },
      testimonials: { title: 'Lo que dice mi equipo', body: 'desde LinkedIn' },
    },
    decisionLog: {
      description: 'Cuatro decisiones, las opciones que sopesé y lo que pasó después.',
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
      emailLabel: 'Enviar un correo',
      opensInNewTab: '(se abre en una pestaña nueva)',
      location: 'Cali, Colombia · UTC-5 · Remoto en horarios de EE. UU.',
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
  recommendations: {
    title: 'Lo que dice mi equipo',
    backLink: 'Volver a la constelación',
    carouselLabel: 'Recomendaciones',
    of: 'de',
    previous: 'Recomendación anterior',
    next: 'Recomendación siguiente',
    readMore: 'Leer recomendación completa',
    readLess: 'Mostrar menos',
    viewOnLinkedIn: 'Ver en LinkedIn',
    opensInNewTab: '(se abre en una pestaña nueva)',
    filtersLabel: 'Filtrar por relación',
    filters: {
      all: 'Todas',
      leaders: 'Líderes',
      ledByMe: 'Personas que lideré',
      peers: 'Pares',
      clients: 'Clientes',
    },
    stats: {
      total: 'recomendaciones',
      vpsOfEngineering: 'VPs de Ingeniería',
      ledByMe: 'personas que lideré',
      clients: 'clientes',
    },
    relationships: {
      directReport: 'Reportaba directamente a Juan',
      seniorNoManagement: 'Líder senior, sin gestión directa de Juan',
      directManager: 'Jefe directo de Juan',
      peerSameTeam: 'Mismo equipo que Juan',
      juniorNoDirectReport: 'Junior en el equipo de Juan, sin reporte directo',
      client: 'Cliente de Juan',
      colleagueOtherTeam: 'Trabajó con Juan en otro equipo',
    },
    items: {
      manuelPerche: {
        role: 'Senior Software Engineer | AI Engineer | Typescript | React | Python | Integraciones de IA | RAG | Flujos agénticos',
        quote: 'Siempre mantuvo nuestro trabajo en un estándar pixel-perfect.',
        body: 'Tuve el placer de trabajar con Juan en Vettx, donde fue mi líder de ingeniería y yo le reportaba directamente. Juan siempre estuvo pendiente de todos en el equipo. Cada vez que me encontraba con un bloqueo o necesitaba ayuda para manejar una situación difícil, sacaba tiempo para escucharme, ayudarme a pensarlo y ponerme en marcha de nuevo.\n\nJuan es un excelente ingeniero frontend y mentor. Aprendí mucho de él sobre cómo estructurar componentes de React y mantener el código frontend mantenible. Tenía una gran forma de explicar el razonamiento detrás de su feedback, de modo que podía aplicar lo aprendido en la siguiente funcionalidad. También tenía un ojo excepcional para el detalle, desde sutiles problemas de espaciado y alineación hasta las pequeñas interacciones que hacen que una interfaz se sienta pulida. Siempre mantuvo nuestro trabajo en un estándar pixel-perfect.\n\nVolvería a trabajar con Juan con gusto y lo recomiendo ampliamente a cualquier equipo que busque un líder de ingeniería con profunda experiencia en frontend y que de verdad se preocupe por ayudar a las personas a crecer.',
      },
      ariWoods: {
        role: 'Vicepresidente de Ingeniería en VETTX',
        quote:
          'Cuando necesitábamos una corrección rápida frente a los clientes, Juan era la persona a la que llamaba.',
        body: 'Es un placer recomendar a Juan Narváez. Juan fue Front End Lead en VETTX de 2024 a 2026. Era responsable de todo lo que nuestros clientes concesionarios ven y tocan, y lideraba a nuestros ingenieros frontend.\n\nJuan construyó la base de la interfaz de nuestro producto. Creó la librería de componentes sobre la que está construido nuestro dashboard para concesionarios. Luego construyó las pantallas que nuestros clientes usan todos los días: el dashboard de gerentes, las vistas de estado del mercado, la búsqueda móvil y nuestra interfaz de mensajería para vendedores. En 2026 construyó una librería de UI compartida que se usa tanto en nuestras apps web como de escritorio. También entregó la experiencia de usuario de VETTX Bridge, nuestro lanzamiento más exitoso. Nuestro equipo directivo lo calificó como la versión con "el mayor impacto en el éxito de nuestros clientes", y la adopción por parte de los clientes llegó mucho antes de lo previsto.\n\nJuan también fue un verdadero líder de personas. Hizo crecer en sus carreras a los ingenieros que le reportaban mediante mentoría y formación, y fue un revisor cuidadoso y generoso del trabajo de su equipo. Cuando necesitábamos una corrección rápida frente a los clientes, Juan era la persona a la que llamaba, y cumplía una y otra vez. Personalmente, lo que más valoré fue su disposición para aprender y adaptarse a cualquier cosa que se le pusiera enfrente.\n\nVolvería a trabajar con Juan con gusto. Sería un gran activo como frontend lead o senior frontend engineer en cualquier empresa de producto.\n\nNo duden en contactarme en ari@vettx.com',
      },
      felipeSanchez: {
        role: 'Desarrollador FrontEnd | Next.js | React.js',
        quote: 'Ha sido una guía constante a lo largo de este camino.',
        body: 'He tenido la oportunidad de trabajar con Juan durante unos 9 meses en VETTX, en lo que ha sido mi primer rol como desarrollador frontend. Desde el primer día ha sido un gran apoyo en mi proceso de aprendizaje, ayudándome a adquirir conocimientos técnicos y a adoptar buenas prácticas de desarrollo.\n\nSu enfoque como mentor se ha basado en la paciencia, las explicaciones claras y el fomento del pensamiento crítico. Siempre ha estado disponible para resolver dudas, dar feedback y apoyar mi crecimiento profesional.\n\nHa sido una guía constante a lo largo de este camino, y valoro de verdad todo lo que he aprendido trabajando con él.',
      },
      gerardoViteri: {
        role: 'Senior Product Designer | Staff Product Designer | Creador de productos con IA | DesignOps y flujos potenciados con IA | B2B SaaS',
        quote: 'Juan eleva el estándar de lo que debe ser un desarrollador senior.',
        body: 'He tenido el placer de trabajar junto a Juan mientras me desempeñaba como Product Experience Manager y Scrum Master de nuestro equipo, y puedo decir con seguridad que es uno de los mejores desarrolladores con los que he trabajado. Como desarrollador frontend senior, combina velocidad, precisión y un ojo agudo para el detalle, entregando resultados de alta calidad de forma constante.\n\nLo que realmente distingue a Juan es cómo combina la excelencia técnica con unas habilidades blandas sobresalientes. Es proactivo, reflexivo y siempre busca formas de mejorar, no solo el producto sino también el equipo y a sí mismo. Juan eleva el estándar de lo que debe ser un desarrollador senior, y cualquier equipo tendría suerte de contar con él.',
      },
      brayanMora: {
        role: 'VP de Ingeniería | Escalando equipos de ingeniería y plataformas SaaS | Transformación con IA | Arquitectura de software',
        quote:
          'Su curiosidad, adaptabilidad y habilidades técnicas lo convierten en alguien a tener muy en cuenta.',
        body: 'He tenido el placer de trabajar con Juan en dos ocasiones distintas, y cada vez ha dejado una impresión duradera. Es un desarrollador talentoso con un sólido dominio de las tecnologías front-end, ganas de expandirse a más áreas y un ojo agudo para el detalle que eleva constantemente la calidad del producto final.\n\nColaboramos en un proyecto grande y complejo, y Juan tuvo un papel clave para ayudarnos a entregar algo de lo que nos sentimos realmente orgullosos. Su curiosidad, adaptabilidad y habilidades técnicas lo convierten en alguien a tener muy en cuenta, y no puedo recomendarlo lo suficiente para cualquier oportunidad futura. Espero con ganas la próxima vez que trabajemos juntos.',
      },
      nataliCardozo: {
        role: 'Sr. Business Analyst en Globant',
        quote:
          'Las tareas diarias se volvieron más productivas gracias a su meticulosa atención al detalle.',
        body: 'Juan es un colega excepcional. Durante el tiempo que trabajamos en el mismo proyecto, las tareas diarias se volvieron más productivas gracias a su meticulosa atención al detalle y su comunicación constante.\nComo desarrollador, aportó numerosas propuestas valiosas, entre las que destacan las charlas técnicas que organizó.\nEstas sesiones ofrecieron al equipo un espacio para compartir conocimiento, fomentando un ambiente abierto a la mejora, a nuevas ideas y a discusiones sanas.\n\nFue un verdadero placer trabajar contigo, Juan. :)',
      },
      matiasRondan: {
        role: 'Software Architect en Globant',
        quote: 'Es serio, hábil, minucioso, atento a los detalles y confiable.',
        body: 'Durante el tiempo que trabajé con Juan, se consolidó como miembro Senior del equipo, actuando como líder en muchos aspectos.\nFue responsable de la mayoría de las nuevas funcionalidades de frontend, y diseñó e implementó la capacidad de Feature Flags, que es crítica para el futuro del proyecto.\nSus aportes en las reuniones fueron muy valiosos, siempre comunicando sus opiniones con claridad y un sólido conocimiento técnico. Fue una pieza clave del equipo.\nRecomiendo a Juan a cualquier equipo de desarrollo. Es serio, hábil, minucioso, atento a los detalles y confiable.',
      },
      juanDavidFernandez: {
        role: 'Ingeniero de Software',
        quote:
          'Una enorme disposición para ayudar, apoyar y enseñar a los nuevos miembros de su equipo.',
        body: 'Juan es una gran persona y un excelente compañero de trabajo, tiene buenas habilidades de comunicación y una enorme disposición para ayudar, apoyar y enseñar a los nuevos miembros de su equipo de desarrollo, como fue mi caso. #FullProfesional.',
      },
      felixBecker: {
        role: 'Strategie zählt. Wirkung entscheidet.',
        quote:
          'Demostró en muchas situaciones su pasión por su trabajo y entregó más allá de lo esperado.',
        body: 'Tuve el placer de trabajar con Juan C. en un proyecto de 15 meses cuyo principal entregable fue construir una aplicación que usan a diario nuestros más de 300 mil empleados. Debido a la pandemia, tuvimos que operar la mayor parte del proyecto en un entorno remoto.\nJuan C. brindó un servicio de alta calidad en la entrega de sus tareas de "Frontend". Demostró en muchas situaciones su pasión por su trabajo y entregó más allá de lo esperado. Al inicio del proyecto, Juan hizo un esfuerzo adicional para asesorarnos como diseñador y experto en UI/UX. Se ganó su lugar en nuestro equipo multinacional gracias a su conocimiento y a su actitud muy positiva.\nDisfruté mucho trabajar con él en nuestro proyecto y estoy convencido de que su actitud y compromiso serán valiosos para cualquier equipo futuro.',
      },
      micheleGiannone: {
        role: 'Project Manager - Reporting y Data Analytics en Ernst & Young',
        quote: 'Siempre va más allá para agregar ese toque extra.',
        body: 'Juan y yo hemos trabajado juntos durante más de un año en un proyecto profesional y estoy muy contento de tenerlo como parte de este proyecto. Juan es confiable, talentoso y aporta una mirada fresca con grandes ideas. Siempre va más allá para agregar ese toque extra y, como cliente, lo aprecio de verdad. Me encantan la pasión y el compromiso de Juan. Cualquier equipo tendrá suerte de tenerlo en su proyecto.',
      },
      carlosLlano: {
        role: 'Senior Software & Data Architect',
        quote:
          'Un gran ingeniero, que cumplía con el trabajo asignado de forma eficiente y puntual.',
        body: 'Conozco a Juan desde que era un niño, y tuve la oportunidad de trabajar con él en Alertlogic. Aunque estábamos en equipos diferentes, seguí su progreso y pude notar que era un gran ingeniero, que cumplía con el trabajo asignado de forma eficiente y puntual.\n\nLuego tuve la oportunidad de dictar un curso de desarrollo web en la Universidad Javeriana de Cali, y los estudiantes siempre hablaban muy bien de él: les gustaba su forma de enseñar, y siempre demostró dominio del tema, una actitud abierta para resolver dudas y un buen trato con los estudiantes.\n\nLe deseo muchos éxitos en su futuro, sé que tiene un gran camino por delante.',
      },
      andreaMorales: {
        role: 'People & Culture | Escalando equipos globales y remotos en tecnología | Impulsando contratación, desempeño y diseño organizacional con impacto real en el negocio',
        quote: 'He visto el crecimiento de Juan y ha sido increíble.',
        body: 'He visto el crecimiento de Juan y ha sido increíble. Juan es un profesional maravilloso y talentoso, un miembro de equipo muy importante, bueno y eficiente. Es una persona enfocada, inteligente y responsable, que de muchas maneras ha contribuido positivamente a las empresas en las que ha trabajado, a sus compañeros y a sus amigos. Estoy muy orgullosa de él y de su trabajo.',
      },
      claudiaMartinez: {
        role: 'Software Quality Specialist | Project Manager | Profesora',
        quote: 'Juan Camilo es una persona comprometida y apasionada por su trabajo.',
        body: 'Juan Camilo es una persona comprometida y apasionada por su trabajo. En cuanto a sus habilidades técnicas, resalto su compromiso con la calidad del producto, sus trabajos de desarrollo de front-end siempre se han caracterizado por respetar y garantizar los prototipos elaborados por el UI/UX Designer, funcionalidad y limpieza de su trabajo. Le gusta aprender cosas nuevas y apoyar al equipo para sacar las tareas adelante.\nSu dinámica de trabajo con el equipo se ha caracterizado por ser cordial, respetuosa y con buen sentido del humor.',
      },
    },
  },
}
