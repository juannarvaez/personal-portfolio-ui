/**
 * English copy, the source of truth for the shape of every dictionary.
 * Other locales are typed against `Texts`, so a missing or extra key is a type error.
 */
export const en = {
  languageSwitch: {
    /** Describes the switch's "on" state (Spanish selected). */
    ariaLabel: 'Spanish',
  },
  home: {
    portraitAlt: 'Portrait of Juan Narváez',
    /** Hero badge: version, focus, state. */
    status: ['v6.0-beta', 'Strategy & Execution', 'in progress'],
    headline: {
      first: 'I play support.',
      second: 'Teams win.',
    },
    tagline: 'I turn engineering strategy into shipped work.',
    cta: 'Pick a star to explore',
    sections: {
      decisionLog: { title: 'Decision log', body: '4 decisions' },
      changelog: { title: 'Changelog', body: 'v0.x → v6.0-beta' },
      howIPlaySupport: { title: 'How I play support', body: 'the manual' },
      contact: { title: 'Contact', body: 'let’s talk' },
      testimonials: { title: 'What teammates say', body: 'from LinkedIn' },
    },
    /** Modal opened from the "Decision log" card; its title is `sections.decisionLog.title`. */
    decisionLog: {
      description: 'Four calls, the options I weighed, and what happened next.',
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
      /** Accessible prefix of the email link, e.g. "Send an email: name@example.com". */
      emailLabel: 'Send an email',
      opensInNewTab: '(opens in a new tab)',
      location: 'Cali, Colombia · UTC-5 · Remote on US time zones',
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
  },
  recommendations: {
    title: 'What teammates say',
    backLink: 'Back to the constellation',
    /** Accessible name of the carousel region. */
    carouselLabel: 'Recommendations',
    /** Joins the slide position and total, e.g. "3 of 13". */
    of: 'of',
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
  },
}

export type Texts = typeof en
