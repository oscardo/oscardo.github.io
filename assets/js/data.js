(function (global) {
  'use strict';

  global.OSCARDO_SITE = {
    meta: {
      brand: 'OscardO',
      company: 'NairuSoft S.A.S.',
      email: 'oscardo.ortiz@gmail.com',
      phone: '+57 315 990 20 90',
      phoneHref: 'tel:+573159902090',
      secondaryPhone: '+57 300 464 29 76',
      secondaryPhoneHref: 'tel:+573004642976',
      linkedin: 'https://www.linkedin.com/in/oscardo2000/',
      github: 'https://github.com/Oscardo',
      amarHuellitas: 'https://amarhuellitas.org',
      careerStartIso: '2008-01-15T08:00:00-05:00'
    },

    cvDownloads: [
      { href: './CV/CV2027_EN.pdf', key: 'cv.enMain', tag: 'PDF · EN' },
      { href: './CV/CV2027ES.pdf', key: 'cv.esMain', tag: 'PDF · ES' },
      { href: './CV/CV2027EN_ATS.pdf', key: 'cv.enAts', tag: 'ATS · EN' },
      { href: './CV/CV2027_ES_ATS.pdf', key: 'cv.esAts', tag: 'ATS · ES' },
      { href: './CV/OrtizPinzonCoverLetter_ES.docx', key: 'cv.coverEs', tag: 'WORD · ES', download: true },
      { href: './CV/OrtizPinzonCoverLetter_EN.docx', key: 'cv.coverEn', tag: 'WORD · EN', download: true },
      { href: './CV/OrtizPinzonCVpt.pdf', key: 'cv.pt', tag: 'PDF · PT' }
    ],

    locales: {
      es: {
        htmlLang: 'es',
        pageTitle: 'OscardO · Oscar Eduardo Ortiz Pinzón — CEO NairuSoft S.A.S. & Freelancer Senior',
        metaDescription: 'Oscar Eduardo Ortiz Pinzón (OscardO): CEO de NairuSoft S.A.S. y Arquitecto Freelancer Senior en Software, Full-Stack, IA Aplicada y RPA.',
        nav: {
          services: 'Servicios',
          portfolio: 'Portafolio',
          stack: 'Tecnologías',
          about: 'NairuSoft & CV',
          contact: 'Contacto',
          cta: 'Cotizar Proyecto'
        },
        hero: {
          availability: 'Disponible Remoto | Híbrido | Presencial · US / Latam / EU - Bogotá UTC-5',
          eyebrow: 'Hola, soy OscardO · CEO de NairuSoft S.A.S. & Arquitecto Freelancer',
          title: 'Construyo productos digitales, arquitectura escalable y automatización con IA.',
          intro: 'Soy un colombiano que sueña despierto y convierte ideas complejas en software en producción. Lidero NairuSoft S.A.S. y colaboro como freelancer senior con clientes globales.',
          prefix: 'Foco actual:',
          rotating: [
            'CEO & Arquitecto Principal en NairuSoft S.A.S.',
            'IA Aplicada, LLMs (Groq / OpenRouter) & Flujos n8n',
            '.NET / C#, Rust (Tauri v2), React & Flutter',
            'Automatización RPA Empresarial (PIX Studio & UiPath)',
            'VPS Linux (Hetzner), Docker, Caddy & Pagos Wompi',
            'Freelancer Internacional · 5,000+ usuarios activos'
          ],
          ctaPortfolio: 'Explorar Portafolio',
          ctaContact: 'Hablemos de tu proyecto',
          cardRole: 'CEO NairuSoft S.A.S. · Freelancer Senior',
          cardStats: [
            { k: 'Empresa', v: 'NairuSoft S.A.S. (4 B2B)' },
            { k: 'Alcance', v: '5,000+ usuarios activos' },
            { k: 'Idiomas', v: 'ES · EN (C1) · PT' }
          ],
          cardCopyBtn: 'Copiar oscardo.ortiz@gmail.com'
        },
        metrics: [
          { value: '4 B2B', label: 'Clientes activos en NairuSoft S.A.S.' },
          { value: '5,000+', label: 'Usuarios en plataformas internacionales' },
          { value: '-85%', label: 'Reducción de errores con RPA & IA' },
          { value: '18+ años', label: 'Diseñando software en producción' }
        ],
        services: {
          eyebrow: 'Capacidades de Ingeniería',
          title: 'Servicios diseñados para lanzar rápido y escalar sin deuda técnica',
          subtitle: 'Combinación directa de visión empresarial (CEO / MBA) y ejecución técnica senior en cada proyecto.',
          items: [
            { code: '01', icon: 'web', title: 'Plataformas Web & SaaS', desc: 'Portales y aplicaciones web de alto rendimiento en React, Angular, Vue, .NET / C# y localización multi-idioma.' },
            { code: '02', icon: 'backend', title: 'Backend, APIs & System Design', desc: 'Microservicios, Clean Architecture, SQL Server, PostgreSQL, Oracle e integración de pagos con Wompi.' },
            { code: '03', icon: 'ai', title: 'IA Aplicada & Orquestación LLM', desc: 'Integración de múltiples LLMs con Groq y OpenRouter, Prompt Engineering, flujos n8n y visión por computador.' },
            { code: '04', icon: 'desktop', title: 'Apps Desktop & Móviles', desc: 'Software multiplataforma ligero con Tauri v2 / Rust, Flutter, Electron.js (4 idiomas) y .NET MAUI.' },
            { code: '05', icon: 'cloud', title: 'Cloud DevOps & Bots RPA', desc: 'Despliegues en Hetzner/Azure, Docker, Caddy, CI/CD y automatización operativa con PIX RPA y UiPath.' },
            { code: '06', icon: 'ceo', title: 'Consultoría CEO & Tech Lead', desc: 'Definición de alcance, arquitectura de MVP, optimización de costos TI y liderazgo de equipos remotos.' }
          ],
          modelsTitle: 'Dos formas claras de trabajar juntos',
          models: [
            {
              tag: 'Vía Empresa · NairuSoft S.A.S.',
              title: 'Desarrollo Integral de Producto / Automatización',
              desc: 'Ideal para empresas que necesitan solución llave en mano: desde diseño de sistema e interfaz hasta despliegue en VPS Linux, pagos Wompi y soporte continuo.',
              bullets: ['Alcance cerrado o por hitos B2B', 'Propiedad intelectual 100% del cliente', 'Facturación empresarial formal en Colombia / Remoto']
            },
            {
              tag: 'Vía Independiente · Freelancer Senior',
              title: 'Arquitecto o Full-Stack Dedicado',
              desc: 'Ideal para startups y equipos en US, LATAM o Europa que buscan sumar experiencia práctica inmediata en .NET, React, Rust, datos o IA sin fricción.',
              bullets: ['Integración directa con tu equipo Ágil', 'Disponibilidad en zona horaria UTC-5 (Américas/EU)', 'Comunicación fluida en Español, Inglés (C1) y Portugués']
            }
          ]
        },
        portfolio: {
          eyebrow: 'Productos & Casos en Producción',
          title: 'Portafolio NairuSoft S.A.S. & Proyectos Freelance',
          subtitle: 'Productos propios desarrollados desde NairuSoft y plataformas entregadas a clientes internacionales.',
          filters: { all: 'Todos', nairusoft: 'NairuSoft', freelance: 'Freelance Global', ai: 'IA & RPA' },
          inspectBtn: 'Ver detalles técnicos',
          items: [
            {
              id: 'imaginauts',
              cat: 'nairusoft',
              theme: 'ai',
              tag: 'NairuSoft · IA & Desktop',
              year: '2025–2026',
              title: 'ImaginaUTS',
              previewLabel: 'TAURI v2 · RUST · GROQ / OPENROUTER',
              desc: 'Plataforma de emprendimiento e Inteligencia Artificial en escritorio construida con Tauri v2 / Rust y React 18, con enrutamiento dinámico multi-LLM.',
              impact: 'Flujos generativos en producción con mínimo consumo de RAM y latencia reducida.',
              stack: ['Tauri v2', 'Rust', 'React 18', 'Groq', 'OpenRouter']
            },
            {
              id: 'nairu',
              cat: 'nairusoft',
              theme: 'culture',
              tag: 'NairuSoft · Directorio B2B',
              year: '2025–2026',
              title: 'Nairu — Museos Virtuales',
              previewLabel: 'DIRECTORIO B2B · WOMPI · DOCKER',
              desc: 'Plataforma y directorio B2B de museos virtuales y experiencias culturales inmersivas dentro del ecosistema propio de NairuSoft S.A.S.',
              impact: 'Arquitectura modular con pasarela Wompi, CI/CD y contenedores Docker/Caddy.',
              stack: ['React', '.NET / C#', 'Wompi', 'Docker', 'Caddy']
            },
            {
              id: 'infovotaciones',
              cat: 'nairusoft',
              theme: 'data',
              tag: 'NairuSoft · Móvil & Datos',
              year: '2026',
              title: 'InfoVotaciones 2026',
              previewLabel: 'FLUTTER · ETL · 2,898 CANDIDATOS',
              desc: 'Aplicación cívica multiplataforma desarrollada en Flutter y respaldada por pipelines ETL entre SQLite y SQL Server para consulta electoral rápida.',
              impact: '2,898 candidatos indexados y consultables con sincronización offline-first.',
              stack: ['Flutter', 'ETL', 'SQLite', 'SQL Server']
            },
            {
              id: 'puertorico',
              cat: 'freelance',
              theme: 'portal',
              tag: 'Freelance · Puerto Rico',
              year: '2025–2026',
              title: 'PuertoRicoNHS.org',
              previewLabel: 'PORTAL NACIONAL · 5,000+ USUARIOS',
              desc: 'Portal comunitario de alcance nacional desarrollado de punta a punta como arquitecto e ingeniero full-stack freelance.',
              impact: 'Más de 5,000 usuarios activos en producción con disponibilidad continua.',
              stack: ['Full-Stack', 'Arquitectura Web', 'DB', 'UX/UI']
            },
            {
              id: 'ier-micasa',
              cat: 'freelance',
              theme: 'commerce',
              tag: 'Freelance · PY / BR / Global',
              year: '2025–2026',
              title: 'IER.ir & MiCasa',
              previewLabel: 'PARAGUAY · BRASIL · GLOBAL',
              desc: 'Plataforma internacional de ingeniería (IER.ir) y plataforma comercial/ferretera en Paraguay y Brasil (MiCasa) a cargo de full-stack, DBA y UX/UI.',
              impact: 'Operación multi-país, consultas optimizadas y experiencia responsiva enfocada en negocio.',
              stack: ['Full-Stack', 'DBA', 'UX/UI', 'Multi-región']
            },
            {
              id: 'ai-rpa',
              cat: 'ai',
              theme: 'automation',
              tag: 'IA & RPA · Automatización B2B',
              year: '2025–2026',
              title: 'Bots IA, PIX RPA & Desktop 4 Idiomas',
              previewLabel: 'PIX RPA · N8N · ELECTRON 4 IDIOMAS',
              desc: 'Extracción de mercado con IA, bots PIX RPA (conversión COP/USD y reportes Excel/Word/PDF) y software Electron.js localizado en 4 idiomas.',
              impact: '+18 horas semanales ahorradas y -85% de errores operativos en reportería.',
              stack: ['PIX RPA', 'Groq / OpenRouter', 'n8n', 'Electron.js']
            }
          ]
        },
        stack: {
          eyebrow: 'Ecosistema Técnico',
          title: 'Tecnologías que opero diariamente en producción',
          groups: [
            { title: 'Backend & Arquitectura', items: ['System Design', 'Microservicios', 'Clean Architecture', 'DDD', 'C# / .NET', 'Rust (Tauri v2)', 'Node.js', 'REST APIs', 'Unit Testing'] },
            { title: 'Frontend & Móvil', items: ['React 18', 'Angular', 'Vue.js 3', 'TypeScript', 'Flutter', 'Electron.js (i18n)', '.NET MAUI', 'HTML5 / CSS3'] },
            { title: 'IA Aplicada & RPA', items: ['Integración LLMs', 'Prompt Engineering', 'Groq / OpenRouter', 'n8n', 'PIX RPA Studio/Master', 'UiPath', 'Python', 'OpenCV'] },
            { title: 'Cloud, DevOps & Datos', items: ['Linux VPS (Hetzner)', 'Docker', 'Caddy', 'CI/CD', 'Microsoft Azure', 'SQL Server', 'PostgreSQL', 'Oracle', 'Wompi'] }
          ]
        },
        about: {
          eyebrow: 'Sobre OscardO & Documentación',
          title: 'CEO de NairuSoft S.A.S. · Perfil Hoja de Vida Freelancer',
          p1: 'Lidero NairuSoft S.A.S., firma independiente de software e Inteligencia Artificial con 4 clientes B2B activos. Diseño arquitecturas escalables, productos propios (ImaginaUTS, Nairu, InfoVotaciones 2026), integraciones de pago con Wompi, aplicaciones multi-idioma y despliegues en VPS Linux con Docker, Caddy y n8n.',
          p2: 'En paralelo, colaboro como Freelancer Senior en modalidad remota (US / LATAM / EU), acompañando directamente a fundadores y empresas en desarrollo full-stack, bases de datos y UX/UI — sumando más de 5,000 usuarios activos en iniciativas internacionales y más de 18 años de experiencia práctica en producción.',
          cvTitle: 'Hoja de Vida & Cartas de Presentación',
          cvHint: 'Descarga los documentos actualizados en formato PDF visual, ATS o Word (.docx), o imprime esta página como perfil profesional.',
          printBtn: 'Imprimir / Guardar Perfil PDF'
        },
        cv: {
          enMain: 'CV Inglés (Visual)',
          esMain: 'CV Español (Visual)',
          enAts: 'CV Inglés (ATS)',
          esAts: 'CV Español (ATS)',
          coverEs: 'Carta de Presentación (ES)',
          coverEn: 'Carta de Presentación (EN)',
          pt: 'CV Portugués'
        },
        impact: {
          eyebrow: 'Respaldo & Trayectoria',
          title: 'Por qué empresas y clientes eligen trabajar con OscardO',
          cards: [
            { title: 'NairuSoft S.A.S. — Dirección y Entrega B2B', badge: '4 Clientes B2B', text: 'Compromiso directo de CEO y Arquitecto Principal: desde el levantamiento con stakeholders hasta CI/CD, seguridad y monitoreo en producción.' },
            { title: 'Alcance Freelance Internacional Comprobado', badge: '5,000+ Usuarios', text: 'Proyectos activos en Puerto Rico, Paraguay, Brasil y mercados globales (PuertoRicoNHS.org, IER.ir, MiCasa) con foco en estabilidad y UX.' },
            { title: 'Eficiencia Real con IA & Automatización RPA', badge: '-85% Errores', text: 'Bots en PIX RPA y flujos LLM que ahorran 18+ horas semanales en extracción de datos de mercado, conversión de divisas y reportes ejecutivos.' },
            { title: 'Visión de Negocio, Seguridad & Comunidad', badge: 'Bogotá · UTC-5', text: 'Formación en Ingeniería, M.Sc. y MBA, inglés C1 y portugués intermedio, además de webmaster voluntario en Fundación Amar Huellitas.' }
          ]
        },
        contact: {
          eyebrow: 'Contacto Directo & Seguro',
          title: 'Hablemos de tu próximo producto, arquitectura o flujo de IA',
          subtitle: 'Redacta tu solicitud para abrirla directamente en tu cliente de correo o comunícate por nuestros canales verificados.',
          channelTitle: 'Canales directos — NairuSoft S.A.S.',
          channelSub: 'Disponible Remoto | Híbrido | Presencial para US / Latam / EU desde Bogotá (UTC-5).',
          nameLabel: 'Nombre o empresa',
          namePlaceholder: 'Ej. Carolina Méndez · Fintech LATAM',
          emailLabel: 'Correo electrónico',
          emailPlaceholder: 'nombre@empresa.com',
          phoneLabel: 'Teléfono / WhatsApp (opcional)',
          phonePlaceholder: '+57 300 ...',
          msgLabel: 'Cuéntame tu proyecto o necesidad',
          msgPlaceholder: 'Objetivo, stack o fecha estimada de inicio...',
          sendBtn: 'Enviar por Cliente de Correo',
          copyBtn: 'Copiar correo',
          copiedMsg: 'Correo oscardo.ortiz@gmail.com copiado al portapapeles.',
          mailtoMsg: 'Abriendo tu cliente de correo con borrador para oscardo.ortiz@gmail.com.',
          missingMsg: 'Por favor completa tu nombre, un correo válido y un mensaje.',
          primaryPhoneLabel: 'Celular principal',
          secondaryPhoneLabel: 'Celular / WhatsApp'
        },
        footer: {
          rights: '© 2027 OscardO · Oscar Eduardo Ortiz Pinzón — CEO NairuSoft S.A.S.',
          counterPrefix: 'Construyendo software desde 2008:',
          counterUnit: 'días de trayectoria',
          clockLabel: 'Bogotá:',
          backTop: 'Subir'
        }
      },

      en: {
        htmlLang: 'en',
        pageTitle: 'OscardO · Oscar Eduardo Ortiz Pinzón — CEO NairuSoft S.A.S. & Senior Freelancer',
        metaDescription: 'Oscar Eduardo Ortiz Pinzón (OscardO): CEO of NairuSoft S.A.S. and Senior Freelance Software Architect in Full-Stack, Applied AI & RPA.',
        nav: {
          services: 'Services',
          portfolio: 'Portfolio',
          stack: 'Tech Stack',
          about: 'NairuSoft & CV',
          contact: 'Contact',
          cta: 'Start a Project'
        },
        hero: {
          availability: 'Available Remote | Hybrid | On-site · US / Latam / EU - Bogotá UTC-5',
          eyebrow: "Hello, I'm OscardO · CEO at NairuSoft S.A.S. & Senior Freelancer",
          title: 'I build digital products, resilient software architecture, and AI automation.',
          intro: 'Colombian builder who dreams awake and turns complex requirements into production software. I lead NairuSoft S.A.S. and partner directly with global teams as a senior freelancer.',
          prefix: 'Current focus:',
          rotating: [
            'CEO & Principal Architect at NairuSoft S.A.S.',
            'Applied AI, LLMs (Groq / OpenRouter) & n8n Workflows',
            '.NET / C#, Rust (Tauri v2), React & Flutter',
            'Enterprise RPA Automation (PIX Studio & UiPath)',
            'Linux VPS (Hetzner), Docker, Caddy & Wompi Payments',
            'International Freelancer · 5,000+ active users'
          ],
          ctaPortfolio: 'Explore Portfolio',
          ctaContact: "Let's talk",
          cardRole: 'CEO NairuSoft S.A.S. · Senior Freelancer',
          cardStats: [
            { k: 'Company', v: 'NairuSoft S.A.S. (4 B2B)' },
            { k: 'Reach', v: '5,000+ active users' },
            { k: 'Languages', v: 'ES · EN (C1) · PT' }
          ],
          cardCopyBtn: 'Copy oscardo.ortiz@gmail.com'
        },
        metrics: [
          { value: '4 B2B', label: 'Active clients at NairuSoft S.A.S.' },
          { value: '5,000+', label: 'Users across global platforms' },
          { value: '-85%', label: 'Fewer reporting errors via RPA & AI' },
          { value: '18+ yrs', label: 'Shipping production software' }
        ],
        services: {
          eyebrow: 'Engineering Capabilities',
          title: 'Services built to ship fast and scale cleanly',
          subtitle: 'Combining executive business perspective (CEO / MBA) with senior hands-on engineering on every engagement.',
          items: [
            { code: '01', icon: 'web', title: 'Web Platforms & SaaS', desc: 'High-performance portals and web apps in React, Angular, Vue, .NET / C#, and multi-language UX.' },
            { code: '02', icon: 'backend', title: 'Backend, APIs & System Design', desc: 'Microservices, Clean Architecture, SQL Server, PostgreSQL, Oracle, and Wompi payment integrations.' },
            { code: '03', icon: 'ai', title: 'Applied AI & LLM Orchestration', desc: 'Multi-LLM routing (Groq, OpenRouter), Prompt Engineering, n8n pipelines, and computer vision.' },
            { code: '04', icon: 'desktop', title: 'Desktop & Mobile Apps', desc: 'Lightweight cross-platform software with Tauri v2 / Rust, Flutter, Electron.js (4 languages), and .NET MAUI.' },
            { code: '05', icon: 'cloud', title: 'Cloud DevOps & RPA Bots', desc: 'Hetzner/Azure infrastructure, Docker, Caddy, CI/CD, and operational automation with PIX RPA & UiPath.' },
            { code: '06', icon: 'ceo', title: 'CEO / Tech Lead Advisory', desc: 'MVP scoping, architectural design, IT cost optimization, and distributed engineering leadership.' }
          ],
          modelsTitle: 'Two clear ways to collaborate',
          models: [
            {
              tag: 'Company Track · NairuSoft S.A.S.',
              title: 'Turnkey Product / Automation Delivery',
              desc: 'Best for organizations needing end-to-end delivery: from System Design and UI to Linux VPS Docker/Caddy hosting, Wompi payments, and ongoing support.',
              bullets: ['Milestone-based or fixed-scope B2B delivery', '100% client IP ownership', 'Formal B2B invoicing in Colombia / Global Remote']
            },
            {
              tag: 'Independent Track · Senior Freelancer',
              title: 'Dedicated Architect or Full-Stack Lead',
              desc: 'Best for US, LATAM, or European teams needing immediate senior horsepower in .NET, React, Rust, databases, or Applied AI without agency friction.',
              bullets: ['Seamless integration with your Agile squad', 'UTC-5 time zone alignment (Americas & EU overlap)', 'Fluent in English (C1), Native Spanish & Portuguese']
            }
          ]
        },
        portfolio: {
          eyebrow: 'Production Products & Case Studies',
          title: 'NairuSoft S.A.S. Portfolio & Global Freelance Work',
          subtitle: 'Proprietary products created inside NairuSoft alongside platforms delivered for international clients.',
          filters: { all: 'All', nairusoft: 'NairuSoft', freelance: 'Global Freelance', ai: 'AI & RPA' },
          inspectBtn: 'View technical brief',
          items: [
            {
              id: 'imaginauts',
              cat: 'nairusoft',
              theme: 'ai',
              tag: 'NairuSoft · AI & Desktop',
              year: '2025–2026',
              title: 'ImaginaUTS',
              previewLabel: 'TAURI v2 · RUST · GROQ / OPENROUTER',
              desc: 'Entrepreneurship and Applied AI desktop platform engineered with Tauri v2 / Rust and React 18 featuring dynamic multi-LLM routing.',
              impact: 'Production generative AI workflows with ultra-low memory footprint and snappy UX.',
              stack: ['Tauri v2', 'Rust', 'React 18', 'Groq', 'OpenRouter']
            },
            {
              id: 'nairu',
              cat: 'nairusoft',
              theme: 'culture',
              tag: 'NairuSoft · B2B Directory',
              year: '2025–2026',
              title: 'Nairu — Virtual Museums',
              previewLabel: 'B2B DIRECTORY · WOMPI · DOCKER',
              desc: 'B2B directory and platform for virtual museums and digital cultural experiences inside the NairuSoft S.A.S. product ecosystem.',
              impact: 'Modular web stack integrated with Wompi payments, CI/CD, and Docker/Caddy containers.',
              stack: ['React', '.NET / C#', 'Wompi', 'Docker', 'Caddy']
            },
            {
              id: 'infovotaciones',
              cat: 'nairusoft',
              theme: 'data',
              tag: 'NairuSoft · Mobile & Data',
              year: '2026',
              title: 'InfoVotaciones 2026',
              previewLabel: 'FLUTTER · ETL · 2,898 CANDIDATES',
              desc: 'Cross-platform Flutter civic application backed by SQLite & SQL Server ETL pipelines for fast structured electoral lookup.',
              impact: '2,898 candidates indexed and searchable with offline-first synchronization.',
              stack: ['Flutter', 'ETL', 'SQLite', 'SQL Server']
            },
            {
              id: 'puertorico',
              cat: 'freelance',
              theme: 'portal',
              tag: 'Freelance · Puerto Rico',
              year: '2025–2026',
              title: 'PuertoRicoNHS.org',
              previewLabel: 'NATIONAL PORTAL · 5,000+ USERS',
              desc: 'National-scale community portal engineered end-to-end as a senior full-stack freelance architect.',
              impact: '5,000+ active users reliably supported in live production.',
              stack: ['Full-Stack', 'Web Architecture', 'DB', 'UX/UI']
            },
            {
              id: 'ier-micasa',
              cat: 'freelance',
              theme: 'commerce',
              tag: 'Freelance · PY / BR / Global',
              year: '2025–2026',
              title: 'IER.ir & MiCasa',
              previewLabel: 'PARAGUAY · BRAZIL · GLOBAL',
              desc: 'International engineering platform (IER.ir) and hardware retail platform across Paraguay & Brazil (MiCasa) covering full-stack, DBA, and UX/UI.',
              impact: 'Multi-country operations, tuned queries, and responsive conversion-focused UX.',
              stack: ['Full-Stack', 'DBA', 'UX/UI', 'Multi-region']
            },
            {
              id: 'ai-rpa',
              cat: 'ai',
              theme: 'automation',
              tag: 'AI & RPA · B2B Automation',
              year: '2025–2026',
              title: 'AI Bots, PIX RPA & 4-Language Desktop',
              previewLabel: 'PIX RPA · N8N · 4-LANG ELECTRON',
              desc: 'Automated AI market extraction, PIX RPA bots (COP/USD & Excel/Word/PDF reports), and 4-language Electron.js desktop applications.',
              impact: '18+ hours saved weekly and -85% operational reporting errors for B2B clients.',
              stack: ['PIX RPA', 'Groq / OpenRouter', 'n8n', 'Electron.js']
            }
          ]
        },
        stack: {
          eyebrow: 'Tech Ecosystem',
          title: 'Technologies I operate in production daily',
          groups: [
            { title: 'Backend & Architecture', items: ['System Design', 'Microservices', 'Clean Architecture', 'DDD', 'C# / .NET', 'Rust (Tauri v2)', 'Node.js', 'REST APIs', 'Unit Testing'] },
            { title: 'Frontend & Mobile', items: ['React 18', 'Angular', 'Vue.js 3', 'TypeScript', 'Flutter', 'Electron.js (i18n)', '.NET MAUI', 'HTML5 / CSS3'] },
            { title: 'Applied AI & RPA', items: ['LLM Integration', 'Prompt Engineering', 'Groq / OpenRouter', 'n8n', 'PIX RPA Studio/Master', 'UiPath', 'Python', 'OpenCV'] },
            { title: 'Cloud, DevOps & Data', items: ['Linux VPS (Hetzner)', 'Docker', 'Caddy', 'CI/CD', 'Microsoft Azure', 'SQL Server', 'PostgreSQL', 'Oracle', 'Wompi'] }
          ]
        },
        about: {
          eyebrow: 'About OscardO & Documents',
          title: 'CEO at NairuSoft S.A.S. · Freelancer Resume Hub',
          p1: 'I lead NairuSoft S.A.S., an independent software engineering and AI firm serving 4 active B2B clients. We design scalable architectures, proprietary products (ImaginaUTS, Nairu, InfoVotaciones 2026), Wompi payment integrations, multi-language desktop apps, and Docker/Caddy Linux VPS deployments.',
          p2: 'Alongside NairuSoft, I partner as a Senior Remote Freelancer (US / LATAM / EU) delivering full-stack engineering, database optimization, and UX/UI — reaching 5,000+ active users across international engagements backed by 18+ years of production craftsmanship.',
          cvTitle: 'Resumes & Cover Letters (PDF / Word)',
          cvHint: 'Download the updated resumes in visual or ATS PDF format, grab editable Word cover letters, or print this page.',
          printBtn: 'Print / Save PDF Profile'
        },
        cv: {
          enMain: 'CV English (Visual)',
          esMain: 'CV Spanish (Visual)',
          enAts: 'CV English (ATS)',
          esAts: 'CV Spanish (ATS)',
          coverEs: 'Cover Letter (ES · Word)',
          coverEn: 'Cover Letter (EN · Word)',
          pt: 'CV Portuguese'
        },
        impact: {
          eyebrow: 'Track Record & Proof',
          title: 'Why B2B clients and teams choose OscardO',
          cards: [
            { title: 'NairuSoft S.A.S. — Direct CEO & Architect Ownership', badge: '4 B2B Clients', text: 'Direct accountability from stakeholder discovery and System Design through CI/CD, security hardening, and production support.' },
            { title: 'Proven International Freelance Reach', badge: '5,000+ Users', text: 'Active platforms across Puerto Rico, Paraguay, Brazil, and global clients (PuertoRicoNHS.org, IER.ir, MiCasa) built for reliability.' },
            { title: 'Measurable Gains via AI & RPA', badge: '-85% Errors', text: 'PIX RPA bots and LLM pipelines saving 18+ hours every week on market extraction, currency conversion, and executive reporting.' },
            { title: 'Business Fluency, Security & Community', badge: 'Bogotá · UTC-5', text: 'Engineering + M.Sc. + MBA foundation, fluent English (C1), intermediate Portuguese, and volunteer webmaster at Fundación Amar Huellitas.' }
          ]
        },
        contact: {
          eyebrow: 'Direct & Secure Contact',
          title: "Let's architect your next product or AI workflow",
          subtitle: 'Draft your inquiry to launch your email client directly or reach out through any verified channel below.',
          channelTitle: 'Direct Channels — NairuSoft S.A.S.',
          channelSub: 'Available Remote | Hybrid | On-site across US / Latam / EU from Bogotá (UTC-5).',
          nameLabel: 'Your name or company',
          namePlaceholder: 'e.g. Sarah Jenkins · SaaS Founder',
          emailLabel: 'Email address',
          emailPlaceholder: 'you@company.com',
          phoneLabel: 'Phone / WhatsApp (optional)',
          phonePlaceholder: '+1 / +57 ...',
          msgLabel: 'Tell me about your project or scope',
          msgPlaceholder: 'Goals, preferred stack, or timeline...',
          sendBtn: 'Open in Email Client',
          copyBtn: 'Copy email',
          copiedMsg: 'Copied oscardo.ortiz@gmail.com to clipboard.',
          mailtoMsg: 'Opening your email client with a draft to oscardo.ortiz@gmail.com.',
          missingMsg: 'Please enter your name, a valid email address, and a message.',
          primaryPhoneLabel: 'Primary Mobile',
          secondaryPhoneLabel: 'Mobile / WhatsApp'
        },
        footer: {
          rights: '© 2027 OscardO · Oscar Eduardo Ortiz Pinzón — CEO NairuSoft S.A.S.',
          counterPrefix: 'Shipping software since 2008:',
          counterUnit: 'days of engineering journey',
          clockLabel: 'Bogotá:',
          backTop: 'Top'
        }
      },

      pt: {
        htmlLang: 'pt',
        pageTitle: 'OscardO · Oscar Eduardo Ortiz Pinzón — CEO NairuSoft S.A.S. & Freelancer Sênior',
        metaDescription: 'Oscar Eduardo Ortiz Pinzón (OscardO): CEO da NairuSoft S.A.S. e Arquiteto Freelancer Sênior em Full-Stack, IA Aplicada e RPA.',
        nav: {
          services: 'Serviços',
          portfolio: 'Portfólio',
          stack: 'Tecnologias',
          about: 'NairuSoft & CV',
          contact: 'Contato',
          cta: 'Solicitar Proposta'
        },
        hero: {
          availability: 'Disponível Remoto | Híbrido | Presencial · US / Latam / EU - Bogotá UTC-5',
          eyebrow: 'Olá, eu sou o OscardO · CEO da NairuSoft S.A.S. & Arquiteto Freelancer',
          title: 'Construo produtos digitais, arquitetura escalável e automação com IA.',
          intro: 'Engenheiro colombiano que sonha acordado e transforma ideias complexas em software em produção. Lidero a NairuSoft S.A.S. e atuo como freelancer sênior para clientes globais.',
          prefix: 'Foco atual:',
          rotating: [
            'CEO & Arquiteto Principal na NairuSoft S.A.S.',
            'IA Aplicada, LLMs (Groq / OpenRouter) & Fluxos n8n',
            '.NET / C#, Rust (Tauri v2), React & Flutter',
            'Automação RPA Corporativa (PIX Studio & UiPath)',
            'VPS Linux (Hetzner), Docker, Caddy & Pagamentos Wompi',
            'Freelancer Internacional · 5.000+ usuários ativos'
          ],
          ctaPortfolio: 'Ver Portfólio',
          ctaContact: 'Vamos conversar',
          cardRole: 'CEO NairuSoft S.A.S. · Freelancer Sênior',
          cardStats: [
            { k: 'Empresa', v: 'NairuSoft S.A.S. (4 B2B)' },
            { k: 'Alcance', v: '5.000+ usuários ativos' },
            { k: 'Idiomas', v: 'ES · EN (C1) · PT' }
          ],
          cardCopyBtn: 'Copiar oscardo.ortiz@gmail.com'
        },
        metrics: [
          { value: '4 B2B', label: 'Clientes ativos na NairuSoft S.A.S.' },
          { value: '5.000+', label: 'Usuários em plataformas globais' },
          { value: '-85%', label: 'Menos erros com bots RPA & IA' },
          { value: '18+ anos', label: 'Entregando software em produção' }
        ],
        services: {
          eyebrow: 'Capacidades de Engenharia',
          title: 'Serviços pensados para lançar rápido e escalar com solidez',
          subtitle: 'União de visão executiva de negócios (CEO / MBA) com execução técnica sênior em cada entrega.',
          items: [
            { code: '01', icon: 'web', title: 'Plataformas Web & SaaS', desc: 'Portais e aplicações web rápidas em React, Angular, Vue, .NET / C# e localização multi-idioma.' },
            { code: '02', icon: 'backend', title: 'Backend, APIs & System Design', desc: 'Microsserviços, Clean Architecture, SQL Server, PostgreSQL, Oracle e pagamentos Wompi.' },
            { code: '03', icon: 'ai', title: 'IA Aplicada & Orquestração LLM', desc: 'Roteamento multi-LLM (Groq, OpenRouter), Prompt Engineering, fluxos n8n e visão computacional.' },
            { code: '04', icon: 'desktop', title: 'Apps Desktop & Mobile', desc: 'Software multiplataforma leve com Tauri v2 / Rust, Flutter, Electron.js (4 idiomas) e .NET MAUI.' },
            { code: '05', icon: 'cloud', title: 'Cloud DevOps & Robôs RPA', desc: 'Infraestrutura Hetzner/Azure, Docker, Caddy, CI/CD e automação com PIX RPA e UiPath.' },
            { code: '06', icon: 'ceo', title: 'Consultoria CEO & Tech Lead', desc: 'Definição de MVP, arquitetura técnica, redução de custos de TI e liderança de times remotos.' }
          ],
          modelsTitle: 'Duas formas diretas de trabalharmos juntos',
          models: [
            {
              tag: 'Via Empresa · NairuSoft S.A.S.',
              title: 'Entrega Completa de Produto / Automação',
              desc: 'Ideal para empresas que precisam de entrega ponta a ponta: do System Design e interface ao deploy em VPS Linux Docker/Caddy, Wompi e suporte.',
              bullets: ['Escopo fechado ou por marcos B2B', 'Propriedade intelectual 100% do cliente', 'Faturamento empresarial formal']
            },
            {
              tag: 'Via Independente · Freelancer Sênior',
              title: 'Arquiteto ou Full-Stack Dedicado',
              desc: 'Ideal para startups e times nos EUA, América Latina ou Europa que buscam reforço sênior imediato em .NET, React, Rust, dados ou IA.',
              bullets: ['Integração direta com seu time Ágil', 'Fuso horário UTC-5 (Américas e Europa)', 'Comunicação em Espanhol, Inglês (C1) e Português']
            }
          ]
        },
        portfolio: {
          eyebrow: 'Produtos & Casos em Produção',
          title: 'Portfólio NairuSoft S.A.S. & Projetos Freelance',
          subtitle: 'Produtos próprios desenvolvidos na NairuSoft e plataformas entregues a clientes internacionais.',
          filters: { all: 'Todos', nairusoft: 'NairuSoft', freelance: 'Freelance Global', ai: 'IA & RPA' },
          inspectBtn: 'Ver detalhes técnicos',
          items: [
            {
              id: 'imaginauts',
              cat: 'nairusoft',
              theme: 'ai',
              tag: 'NairuSoft · IA & Desktop',
              year: '2025–2026',
              title: 'ImaginaUTS',
              previewLabel: 'TAURI v2 · RUST · GROQ / OPENROUTER',
              desc: 'Plataforma desktop de empreendedorismo e Inteligência Artificial em Tauri v2 / Rust e React 18 com roteamento dinâmico multi-LLM.',
              impact: 'Fluxos generativos em produção com baixíssimo consumo de memória e alta velocidade.',
              stack: ['Tauri v2', 'Rust', 'React 18', 'Groq', 'OpenRouter']
            },
            {
              id: 'nairu',
              cat: 'nairusoft',
              theme: 'culture',
              tag: 'NairuSoft · Diretório B2B',
              year: '2025–2026',
              title: 'Nairu — Museus Virtuais',
              previewLabel: 'DIRETÓRIO B2B · WOMPI · DOCKER',
              desc: 'Plataforma e diretório B2B de museus virtuais e experiências culturais digitais no ecossistema da NairuSoft S.A.S.',
              impact: 'Arquitetura modular com pagamentos Wompi, CI/CD e contêineres Docker/Caddy.',
              stack: ['React', '.NET / C#', 'Wompi', 'Docker', 'Caddy']
            },
            {
              id: 'infovotaciones',
              cat: 'nairusoft',
              theme: 'data',
              tag: 'NairuSoft · Mobile & Dados',
              year: '2026',
              title: 'InfoVotaciones 2026',
              previewLabel: 'FLUTTER · ETL · 2.898 CANDIDATOS',
              desc: 'Aplicativo cívico multiplataforma em Flutter apoiado por pipelines ETL entre SQLite e SQL Server para consulta eleitoral.',
              impact: '2.898 candidatos indexados com sincronização rápida e suporte offline-first.',
              stack: ['Flutter', 'ETL', 'SQLite', 'SQL Server']
            },
            {
              id: 'puertorico',
              cat: 'freelance',
              theme: 'portal',
              tag: 'Freelance · Porto Rico',
              year: '2025–2026',
              title: 'PuertoRicoNHS.org',
              previewLabel: 'PORTAL NACIONAL · 5.000+ USUÁRIOS',
              desc: 'Portal comunitário de alcance nacional desenvolvido ponta a ponta como arquiteto e engenheiro full-stack freelancer.',
              impact: 'Mais de 5.000 usuários ativos em produção contínua.',
              stack: ['Full-Stack', 'Arquitetura Web', 'DB', 'UX/UI']
            },
            {
              id: 'ier-micasa',
              cat: 'freelance',
              theme: 'commerce',
              tag: 'Freelance · PY / BR / Global',
              year: '2025–2026',
              title: 'IER.ir & MiCasa',
              previewLabel: 'PARAGUAI · BRASIL · GLOBAL',
              desc: 'Plataforma internacional de engenharia (IER.ir) e plataforma comercial no Paraguai e Brasil (MiCasa) com atuação full-stack, DBA e UX/UI.',
              impact: 'Operação internacional com bancos otimizados e interface focada em conversão.',
              stack: ['Full-Stack', 'DBA', 'UX/UI', 'Multi-região']
            },
            {
              id: 'ai-rpa',
              cat: 'ai',
              theme: 'automation',
              tag: 'IA & RPA · Automação B2B',
              year: '2025–2026',
              title: 'Robôs IA, PIX RPA & Desktop 4 Idiomas',
              previewLabel: 'PIX RPA · N8N · ELECTRON 4 IDIOMAS',
              desc: 'Extração com IA, robôs PIX RPA (conversão COP/USD e relatórios Excel/Word/PDF) e apps Electron.js em 4 idiomas.',
              impact: '+18 horas economizadas por semana e -85% de erros operacionais.',
              stack: ['PIX RPA', 'Groq / OpenRouter', 'n8n', 'Electron.js']
            }
          ]
        },
        stack: {
          eyebrow: 'Ecossistema Técnico',
          title: 'Tecnologias que opero diariamente em produção',
          groups: [
            { title: 'Backend & Arquitetura', items: ['System Design', 'Microsserviços', 'Clean Architecture', 'DDD', 'C# / .NET', 'Rust (Tauri v2)', 'Node.js', 'REST APIs', 'Unit Testing'] },
            { title: 'Frontend & Mobile', items: ['React 18', 'Angular', 'Vue.js 3', 'TypeScript', 'Flutter', 'Electron.js (i18n)', '.NET MAUI', 'HTML5 / CSS3'] },
            { title: 'IA Aplicada & RPA', items: ['Integração LLMs', 'Prompt Engineering', 'Groq / OpenRouter', 'n8n', 'PIX RPA Studio/Master', 'UiPath', 'Python', 'OpenCV'] },
            { title: 'Cloud, DevOps & Dados', items: ['Linux VPS (Hetzner)', 'Docker', 'Caddy', 'CI/CD', 'Microsoft Azure', 'SQL Server', 'PostgreSQL', 'Oracle', 'Wompi'] }
          ]
        },
        about: {
          eyebrow: 'Sobre OscardO & Documentos',
          title: 'CEO da NairuSoft S.A.S. · Perfil Currículo Freelancer',
          p1: 'Lidero a NairuSoft S.A.S., empresa independente de engenharia de software e IA com 4 clientes B2B ativos. Criamos arquiteturas escaláveis, produtos próprios (ImaginaUTS, Nairu, InfoVotaciones 2026), pagamentos Wompi, apps em 4 idiomas e deploy em VPS Linux com Docker, Caddy e n8n.',
          p2: 'Em paralelo, atuo como Freelancer Sênior remoto (US / LATAM / EU), entregando desenvolvimento full-stack, bancos de dados e UX/UI — somando mais de 5.000 usuários ativos em projetos internacionais e mais de 18 anos construindo software em produção.',
          cvTitle: 'Currículos & Cartas de Apresentação',
          cvHint: 'Baixe os currículos atualizados em PDF visual ou ATS, cartas em Word (.docx), ou imprima esta página.',
          printBtn: 'Imprimir / Salvar Perfil PDF'
        },
        cv: {
          enMain: 'CV Inglês (Visual)',
          esMain: 'CV Espanhol (Visual)',
          enAts: 'CV Inglês (ATS)',
          esAts: 'CV Espanhol (ATS)',
          coverEs: 'Carta Apresentação (ES)',
          coverEn: 'Carta Apresentação (EN)',
          pt: 'CV Português'
        },
        impact: {
          eyebrow: 'Resultados & Confiança',
          title: 'Por que empresas e clientes escolhem a OscardO',
          cards: [
            { title: 'NairuSoft S.A.S. — Visão Direta de CEO & Arquiteto', badge: '4 Clientes B2B', text: 'Responsabilidade direta do levantamento com stakeholders e System Design até CI/CD, segurança e operação em produção.' },
            { title: 'Alcance Freelance Internacional Comprovado', badge: '5.000+ Usuários', text: 'Plataformas em Porto Rico, Paraguai, Brasil e clientes globais (PuertoRicoNHS.org, IER.ir, MiCasa) projetadas para estabilidade.' },
            { title: 'Ganhos Reais com IA & Automação RPA', badge: '-85% Erros', text: 'Robôs PIX RPA e fluxos LLM que economizam 18+ horas semanais em extração de mercado, câmbio e relatórios executivos.' },
            { title: 'Visão de Negócio, Segurança & Comunidade', badge: 'Bogotá · UTC-5', text: 'Formação em Engenharia, Mestrado e MBA, inglês C1 e português intermediário, além de webmaster voluntário na Fundação Amar Huellitas.' }
          ]
        },
        contact: {
          eyebrow: 'Contato Direto & Seguro',
          title: 'Vamos arquitetar seu próximo produto ou fluxo de IA?',
          subtitle: 'Escreva sua mensagem para abrir diretamente no seu cliente de e-mail ou utilize os canais verificados abaixo.',
          channelTitle: 'Canais diretos — NairuSoft S.A.S.',
          channelSub: 'Disponível Remoto | Híbrido | Presencial para US / Latam / EU a partir de Bogotá (UTC-5).',
          nameLabel: 'Seu nome ou empresa',
          namePlaceholder: 'Ex. Mariana Costa · Tech Lead',
          emailLabel: 'E-mail',
          emailPlaceholder: 'voce@empresa.com',
          phoneLabel: 'Telefone / WhatsApp (opcional)',
          phonePlaceholder: '+55 / +57 ...',
          msgLabel: 'Conte sobre seu projeto ou necessidade',
          msgPlaceholder: 'Objetivos, stack desejada ou prazo...',
          sendBtn: 'Enviar por Cliente de E-mail',
          copyBtn: 'Copiar e-mail',
          copiedMsg: 'E-mail oscardo.ortiz@gmail.com copiado.',
          mailtoMsg: 'Abrindo seu cliente de e-mail para oscardo.ortiz@gmail.com.',
          missingMsg: 'Por favor informe seu nome, um e-mail válido e sua mensagem.',
          primaryPhoneLabel: 'Celular principal',
          secondaryPhoneLabel: 'Celular / WhatsApp'
        },
        footer: {
          rights: '© 2027 OscardO · Oscar Eduardo Ortiz Pinzón — CEO NairuSoft S.A.S.',
          counterPrefix: 'Construindo software desde 2008:',
          counterUnit: 'dias de trajetória',
          clockLabel: 'Bogotá:',
          backTop: 'Topo'
        }
      }
    }
  };
})(window);
