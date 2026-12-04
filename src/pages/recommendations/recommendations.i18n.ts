import type { Localized } from '@/i18n'

/** English: the source of truth for the shape of `recommendationsTexts`. */
const en = {
  title: 'What teammates say',
  backLink: 'Back to the constellation',
  /** Accessible name of the carousel region. */
  carouselLabel: 'Recommendations',
  /** Accessible name of each slide, e.g. "3 of 13". */
  slidePosition: (position: number, total: number) => `${position} of ${total}`,
  previous: 'Previous recommendation',
  next: 'Next recommendation',
  readMore: 'Read full recommendation',
  readLess: 'Show less',
  viewOnLinkedIn: 'View on LinkedIn',
  opensInNewTab: '(opens in a new tab)',
  filtersLabel: 'Filter by relationship',
  /** Filter chips under the carousel. */
  filters: {
    all: 'All',
    leaders: 'Leaders',
    ledByMe: 'People I led',
    peers: 'Peers',
    clients: 'Clients',
  },
  /** Labels of the summary row; each follows its number (e.g. "13 recommendations"). */
  stats: {
    total: 'recommendations',
    vpsOfEngineering: 'VPs of Engineering',
    ledByMe: 'people I led',
    clients: 'clients',
  },
  /** Short label for each kind of working relationship, shown as a chip on the card. */
  relationships: {
    directReport: 'Reported to Juan directly',
    seniorNoManagement: 'Senior leader, didn’t manage Juan directly',
    directManager: 'Managed Juan directly',
    peerSameTeam: 'Same team as Juan',
    juniorNoDirectReport: 'Junior to Juan, not a direct report',
    client: 'Juan’s client',
    colleagueOtherTeam: 'Worked with Juan on another team',
  },
  /**
   * Copy for each recommendation, keyed by id.
   *  - role: the recommender's LinkedIn headline, parts separated by "|"
   *  - quote: the sentence highlighted as a pull quote; taken from `body`
   *  - body: the recommendation itself; paragraphs separated by line breaks
   */
  items: {
    manuelPerche: {
      role: 'Senior Software Engineer | AI Engineer | Typescript | React | Python | AI Integrations | RAG | Agentic Workflows',
      quote: 'He consistently held our work to a pixel-perfect standard.',
      body: 'I had the pleasure of working with Juan at Vettx, where he was my engineering lead and I reported directly to him. Juan always looked out for everyone on the team. Whenever I hit a blocker or needed help navigating a difficult situation, he made time to listen, help me think it through, and get me moving again.\n\nJuan is an excellent frontend engineer and mentor. I learned a lot from him about structuring React components and keeping frontend code maintainable. He had a great way of explaining the reasoning behind his feedback, so I could apply what I learned to the next feature. He also had an exceptional eye for detail, from subtle spacing and alignment issues to the small interactions that make an interface feel polished. He consistently held our work to a pixel-perfect standard.\n\nI’d gladly work with Juan again and highly recommend him to any team looking for an engineering lead who brings deep frontend expertise and genuinely cares about helping people grow.',
    },
    ariWoods: {
      role: 'Vice President of Engineering at VETTX',
      quote: 'When we needed a fix in front of customers quickly, Juan was the person I called.',
      body: 'It is a pleasure to recommend Juan Narvaez. Juan was Front End Lead at VETTX from 2024 to 2026. He owned everything our dealership customers see and touch, and he led our frontend engineers.\n\nJuan built the foundation of our product’s interface. He created the component library our dealer dashboard is built on. He then built the screens our customers use every day: the managers dashboard, market status views, mobile search and our seller messaging interface. In 2026 he built a shared UI library used across both our web and desktop apps. He also delivered the user experience for the VETTX Bridge, our most successful launch. Our leadership called it the release with "the greatest impact on the success of our clients," and customer adoption came well ahead of schedule.\n\nJuan was also a genuine people leader. He grew the engineers who reported to him in their careers through mentorship and training, and he was a careful, generous reviewer of his team’s work. When we needed a fix in front of customers quickly, Juan was the person I called, and he delivered again and again. Personally, I most valued his willingness to learn and adapt to anything put in front of him.\n\nI would gladly work with Juan again. He would be an asset as a frontend lead or senior frontend engineer at any product company.\n\nPlease feel free to contact me at ari@vettx.com',
    },
    felipeSanchez: {
      role: 'FrontEnd Developer | Next.js | React.js',
      quote: 'He’s been a steady guide throughout this journey.',
      body: 'I’ve had the opportunity to work with Juan for about 9 months at VETTX, in what has been my first role as a frontend developer. Since day one, he’s been a great support in my learning process, helping me gain technical knowledge and adopt solid development practices.\n\nHis approach as a mentor has been based on patience, clear explanations, and encouraging critical thinking. He’s always been available to answer questions, provide feedback, and support my professional growth.\n\nHe’s been a steady guide throughout this journey, and I truly value everything I’ve learned while working with him.',
    },
    gerardoViteri: {
      role: 'Senior Product Designer | Staff Product Designer | AI Product Builder | DesignOps & AI-Augmented Workflows | B2B SaaS',
      quote: 'Juan raises the bar for what a senior developer should be.',
      body: 'I’ve had the pleasure of working alongside Juan while I was serving as Product Experience Manager and Scrum Master on our team, and I can confidently say he’s one of the best developers I’ve worked with. As a senior frontend developer, he combines speed, precision, and a sharp eye for detail, consistently delivering high-quality results.\n\nWhat truly sets Juan apart is how he blends technical excellence with outstanding soft skills. He’s proactive, thoughtful, and always looking for ways to improve, not just the product but also the team and himself. Juan raises the bar for what a senior developer should be, and any team would be lucky to have him.',
    },
    brayanMora: {
      role: 'VP of Engineering | Scaling Engineering Teams & SaaS Platforms | AI Transformation | Software Architecture',
      quote:
        'His curiosity, adaptability, and technical skills make him a force to be reckoned with.',
      body: 'I’ve had the pleasure of working with Juan on two separate occasions, and each time he’s left a lasting impression. He’s a talented developer with a strong grasp of front-end technologies, an eagerness to expand into more, and a sharp eye for detail that consistently elevates the quality of the final product.\n\nWe collaborated on a large, complex project, and Juan played a key role in helping us deliver something we were truly proud of. His curiosity, adaptability, and technical skills make him a force to be reckoned with, and I can’t recommend him enough for any future opportunity. I’m looking forward to the next time we work together.',
    },
    nataliCardozo: {
      role: 'Sr. Business Analyst at Globant',
      quote:
        'The daily tasks became more productive, thanks to his meticulous attention to detail.',
      body: 'Juan is an exceptional colleague. During the time we worked on the same project, the daily tasks became more productive, thanks to his meticulous attention to detail and consistent communication.\nAs a developer, he brought forth numerous valuable proposals, with one standout being the tech talks he organized.\nThese sessions provided a space for the team to share knowledge, fostering an open environment for improvement, new ideas, and healthy discussions.\n\nIt was truly a pleasure working with you Juan. :)',
    },
    matiasRondan: {
      role: 'Software Architect at Globant',
      quote: 'He’s serious, skilled, thorough, attentive to details, and reliable.',
      body: 'During the time I worked with Juan, he established himself as Senior member of the team, acting as team leader in many aspects.\nHe was responsible for most of the frontend new features, and he designed and implemented the Feature Flag capability, which is critical for the future of the project.\nHis contributions during meetings were very valuable, always communicating his opinions with clarity and a solid technical knowledge. He was a key player on the team.\nI recommend Juan to any development team. He’s serious, skilled, thorough, attentive to details, and reliable.',
    },
    juanDavidFernandez: {
      role: 'Software Engineer',
      quote: 'Extremely willing to help, support and teach the new members of his team.',
      body: 'Juan is a great person and an excellent teammate to work with, he has good communication skills and is extremely willing to help, support and teach the new members of his development team, as was my case. #FullProffesional.',
    },
    felixBecker: {
      role: 'Strategie zählt. Wirkung entscheidet.',
      quote:
        'He demonstrated in many situations his passion for his job and delivered beyond expectations.',
      body: 'I had the pleasure to work with Juan C. in a 15 month project which main deliverable was building an application that is daily used by our over 300k employees. Due to the pandemic we needed to operate most of the project in a remote environment.\nJuan C was providing a high quality service on delivering his ‘Frontend’ tasks. He demonstrated in many situations his passion for his job and delivered beyond expectations. In the beginning of the project Juan took over an extra effort to consult us in a designer/ UI/UX expert. He established his position in our multi national project team with his knowledge and his very positive mindset.\nI really enjoyed to work with him in our project and I’m convinced his attitude and engagement will be beneficial for any future project team.',
    },
    micheleGiannone: {
      role: 'Project Manager - Reporting and Data Analytics at Ernst & Young',
      quote: 'He always goes above and beyond to add that extra touch.',
      body: 'Juan and I have worked together for over a year on a professional project and I am very happy to have him part of this project. Juan is reliable, talented and brings a fresh pair of eyes with great ideas. He always goes above and beyond to add that extra touch, and as a customer, I truly appreciate it. I love Juan’s passion and commitment. Any team will be lucky to have him on the project.',
    },
    carlosLlano: {
      role: 'Senior Software & Data Architect',
      quote:
        'A great engineer who was responsible for the work assigned to him in an efficient and punctual way.',
      body: 'I’ve known Juan since he was a child, and I had the opportunity to work with him in Alertlogic, although we were in different teams I followed his progress and I could notice that he was a great engineer who was responsible for the work assigned to him in an efficient and punctual way.\n\nThen I had the opportunity to teach a web development course at the Universidad Javeriana de Cali and the students always spoke very well of him, they liked the way he taught and he always demonstrated mastery of the subject and an open attitude to clarify doubts and good treatment of the students.\n\nI wish him many successes in his future, I know he has a great road ahead of him.',
    },
    andreaMorales: {
      role: 'People & Culture | Scaling global, remote teams in tech | Driving hiring, performance & org design for real business impact',
      quote: 'I have seen Juan’s growth and it’s been amazing.',
      body: 'I have seen Juan’s growth and it’s been amazing. Juan is a wonderful and talented professional, a very important, good and efficient team player. He is a focused, cleaver, and accountable person who has in many ways positively contributed to the companies he has worked for, his coworkers and his friends. I’m very proud of him and his work.',
    },
    claudiaMartinez: {
      role: 'Software Quality Specialist | Project Manager | Professor',
      quote: 'Juan Camilo is a committed person who is passionate about his work.',
      body: 'Juan Camilo is a committed person who is passionate about his work. As for his technical skills, I highlight his commitment to product quality: his front-end development work has always stood out for respecting and faithfully delivering the prototypes created by the UI/UX Designer, and for the functionality and cleanliness of his work. He likes learning new things and supporting the team to get tasks done.\nHis way of working with the team has always been cordial, respectful and with a good sense of humor.',
    },
  },
}

export type RecommendationsTexts = typeof en

/** Copy for the recommendations page. Spanish is typed against English, so a missing or extra key fails to compile. */
export const recommendationsTexts: Localized<RecommendationsTexts> = {
  en,
  es: {
    title: 'Lo que dice mi equipo',
    backLink: 'Volver a la constelación',
    carouselLabel: 'Recomendaciones',
    slidePosition: (position, total) => `${position} de ${total}`,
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
