import type { PortfolioTranslations } from '../types';

export const es: PortfolioTranslations = {
  nav: {
    subtitle: 'Ingeniero de IA y Full-Stack',
    links: {
      projects: 'PROYECTOS',
      about: 'ACERCA',
      experience: 'EXPERIENCIA',
      skills: 'HABILIDADES',
      credentials: 'CREDENCIALES',
    },
    ctaPrefix: 'VAMOS A',
    ctaVerbs: ['HABLAR', 'CREAR', 'LANZAR'],
    ctaSuffix: 'JUNTOS',
    mobileCta: 'HABLEMOS JUNTOS',
    languageButtonLabel: 'Cambiar idioma',
    languageMenuLabel: 'Seleccionar idioma del portafolio',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
  },
  hero: {
    degreeTag: "B.Tech CSE '26",
    patentTag: 'Inventor de Patente Publicada',
    location: 'Tamil Nadu, India',
    availability: 'Disponible para Oportunidades',
    headlineStart: 'CONSTRUYO',
    headlineAccent: 'SOFTWARE',
    headlineEnd: 'ESCALABLE Y SISTEMAS DE IA APLICADA.',
    intro:
      'Graduado en Ciencias de la Computación y Arquitecto de Sistemas de IA que desarrolla arquitecturas full-stack listas para producción, pipelines LLM híbridos y flujos de automatización que resisten carga real.',
    checklist: [
      'Apps web full-stack y plataformas de IA con Python, FastAPI, React y Node.js',
      'Patente india publicada (App. No. 202641046843) para verificación LLM híbrida',
      'Plataformas en vivo, automatizaciones n8n/Make y sistemas SQL empresariales',
    ],
    exploreCta: 'EXPLORAR PROYECTOS',
    resumeCta: 'CURRÍCULUM PDF',
    role: 'Ingeniero de IA y Desarrollador Full-Stack',
    metrics: [
      "Promedio B.Tech CSE '26",
      'Distritos modelados con IA satelital',
      'Roles de liderazgo e industria',
      'Credenciales verificadas y patente',
    ],
    marqueeItems: [
      'Infraestructura de IA',
      'Ingeniería Full-Stack',
      'Forense Documental',
      'Flujos de Automatización',
      'Verificación LLM Híbrida',
      'Sistemas SQL Empresariales',
      'Pipelines de Visión Artificial',
    ],
  },
  projects: {
    eyebrow: '01 / Trabajo de Ingeniería Seleccionado',
    heading: 'PROYECTOS DESTACADOS.',
    subtitle:
      'Plataformas de IA listas para producción, herramientas forenses documentales y aplicaciones web full-stack desplegadas de principio a fin.',
    noteTop: 'Haz clic en una tarjeta',
    noteBottom: 'para ver la arquitectura',
    filterAriaLabel: 'Filtrar proyectos por disciplina',
    categories: {
      All: 'TODOS',
      'AI & Forensics': 'IA Y FORENSE',
      'Full-Stack': 'FULL-STACK',
      'AI & ML': 'IA Y ML',
      'Computer Vision': 'VISIÓN ARTIFICIAL',
    },
    minReadSuffix: 'min lectura',
    inspectCta: 'INSPECCIONAR CASO',
    openLiveCta: 'ABRIR APP EN VIVO',
    viewSourceCta: 'VER CÓDIGO',
    inDevelopment: 'EN DESARROLLO',
    statusBadges: {
      'IN DEVELOPMENT': 'EN DESARROLLO',
      'LIVE CLIENT DEPLOYMENT': 'CLIENTE EN PRODUCCIÓN',
      'LIVE DEPLOYMENT': 'EN PRODUCCIÓN',
    },
    modal: {
      caseStudy: 'CASO DE ESTUDIO',
      systemArchitecture: 'ARQUITECTURA DEL SISTEMA',
      stage: 'ETAPA',
      keyOutcomes: 'RESULTADOS CLAVE DE INGENIERÍA',
      techStack: 'STACK TECNOLÓGICO',
      openLiveDemo: 'ABRIR DEMO EN VIVO',
      sourceOnGithub: 'CÓDIGO EN GITHUB',
      requestPrivateDemo: 'SOLICITAR DEMO PRIVADA',
      closeDossier: 'Cerrar expediente del proyecto',
    },
    items: {
      verivault: {
        subtitle: 'Plataforma Forense de Auditoría Financiera',
        summary:
          'Consola de verificación forense diseñada para detectar manipulación de PDF, anomalías de metadatos y discrepancias aritméticas financieras.',
        architecture:
          'Motor forense en Python y FastAPI junto con un panel de auditoría en React, combinando inspección estructural PyMuPDF, mapas de calor NumPy ELA y conciliación decimal exacta.',
        highlights: [
          'Combina inspección de metadatos PyMuPDF, análisis NumPy ELA y conciliación decimal.',
          'Detecta rastros sospechosos de editores PDF, cambios de fuente e historial inconsistente.',
          'Verifica con exactitud la aritmética financiera en facturas y estados de cuenta.',
        ],
        pipelineSteps: [
          {
            title: 'Auditoría Estructural y de Metadatos',
            detail:
              'PyMuPDF analiza árboles de objetos PDF, revisiones incrementales y sustituciones tipográficas para exponer ediciones posteriores.',
          },
          {
            title: 'Análisis de Nivel de Error (NumPy)',
            detail:
              'Regiones rasterizadas se recomprimen y comparan mediante matrices NumPy para resaltar zonas alteradas.',
          },
          {
            title: 'Conciliación Decimal Financiera',
            detail:
              'Verificación decimal exacta de partidas, impuestos y totales para detectar manipulación silenciosa.',
          },
        ],
      },
      'skyray-holidays': {
        subtitle: 'Plataforma Web de Viajes y Reservas',
        summary:
          'Sitio web comercial de producción creado para una agencia de viajes, con paquetes personalizados, itinerarios interactivos y consultas directas.',
        architecture:
          'Desarrollado con React, JavaScript moderno y Tailwind CSS para renderizado ultrarrápido y captura de clientes potenciales desplegada en Vercel.',
        highlights: [
          'Experiencia web de viajes responsiva enfocada en conversión y desplegada para operaciones comerciales.',
          'Exploración interactiva de itinerarios y paquetes turísticos seleccionados.',
          'Flujos directos de consulta diseñados para acelerar respuestas y reservas.',
        ],
      },
      'water-quality-forecast': {
        subtitle: 'Inteligencia Ambiental Satelital',
        summary:
          'Plataforma de IA que pronostica niveles de Clorofila-a y riesgo hídrico en los 38 distritos de Tamil Nadu usando imágenes satelitales de Google Earth Engine.',
        architecture:
          'Integra pipelines Prophet, ARIMA y LSTM en Python con una capa API en Node.js y Express, gráficos Chart.js y despliegue en Docker.',
        highlights: [
          'Procesa índices satelitales multitemporales en 38 distritos vía Google Earth Engine.',
          'Combina modelos estadísticos (ARIMA, Prophet) y secuenciales (LSTM) para pronósticos estacionales.',
          'Desplegado en vivo como servicio web con visualizaciones de riesgo por distrito.',
        ],
      },
      'traffic-density-analyzer': {
        subtitle: 'Visión Artificial en Tiempo Real',
        summary:
          'Sistema inteligente de monitoreo urbano que estima congestión y densidad vehicular en vivo usando YOLOv8 servido con Python Flask.',
        architecture:
          'Procesa flujos de tráfico en vivo y grabados mediante inferencia YOLOv8 para contar vehículos por fotograma y mostrar métricas de congestión.',
        highlights: [
          'Detección vehicular multiclase por fotograma impulsada por YOLOv8.',
          'Calcula umbrales estructurados de densidad para monitoreo de intersecciones.',
          'Servido mediante backend modular en Flask optimizado para baja latencia.',
        ],
      },
    },
  },
  about: {
    eyebrow: '02 / Ética de Ingeniería',
    headingStart: 'CÓMO DISEÑO',
    headingHighlight: 'SISTEMAS REALES.',
    bio: 'Desde cofundar Vyntrix Technologies y liderar la división de IA en Kutty Pixel Inc., hasta lanzar sitios comerciales como SkyRay Holidays y optimizar bases SQL empresariales en TNPL, me enfoco en software claro, rápido y mantenible bajo carga real.',
    pillarBadge: 'Pilar',
    pillars: [
      {
        title: 'Arquitectura Full-Stack',
        detail:
          'Diseño de aplicaciones web, APIs y plataformas mantenibles de base de datos a interfaz.',
      },
      {
        title: 'Flujos de Automatización',
        detail:
          'Orquestación de procesos operativos con n8n, Make y servicios Python a medida.',
      },
      {
        title: 'Infraestructura de IA',
        detail:
          'Conversión de modelos de investigación en servicios contenerizados y confiables.',
      },
      {
        title: 'Liderazgo Técnico',
        detail:
          'Dirección de ingeniería de IA en startups y mentoría técnica en hackathones y clubes.',
      },
    ],
  },
  experience: {
    eyebrow: '03 / Carrera y Liderazgo',
    heading: 'TRAYECTORIA.',
    educationEyebrow: 'Formación Académica',
    educationHeading: 'EDUCACIÓN',
    roles: {
      'vyntrix-technologies': {
        role: 'Cofundador y Arquitecto de Sistemas IA',
        mode: 'Cofundador',
        period: '2026 – Presente',
        summary:
          'Desarrollo de plataformas de detección de fraude financiero y forense documental con visión artificial, análisis de metadatos y arquitectura full-stack.',
        deliverables: [
          'Arquitectura de VeriVault para detección automática de manipulación PDF, ELA y conciliación financiera.',
          'Diseño de pipelines en Python, FastAPI y React para auditoría forense de alta precisión.',
          'Liderazgo de estrategia de producto, diseño de sistemas IA y ejecución técnica.',
        ],
      },
      kuttypixel: {
        role: 'Líder de División de IA – Pasantía',
        mode: 'Remoto',
        period: 'Sept 2025 – 2026',
        summary:
          'Liderazgo de la división de IA en una startup temprana, diseñando infraestructura central, flujos de automatización y sistemas listos para despliegue.',
        deliverables: [
          'Diseñé pipelines modulares de servicios IA para despliegues predecibles.',
          'Implementé automatizaciones conectando APIs de inferencia y datos mediante n8n y Make.',
          'Definí estándares de ingeniería y dirección técnica para el equipo de IA.',
        ],
      },
      'blue-screen-club': {
        role: 'Asesor Principal – Tiempo Parcial',
        mode: 'Híbrido',
        period: 'Sept 2025 – 2026',
        summary:
          'Mentoría técnica y orientación estratégica para iniciativas estudiantiles de programación, talleres y competencias.',
        deliverables: [
          'Mentoría a equipos estudiantiles en arquitectura full-stack, Git y entrega de proyectos.',
          'Diseño de hojas de ruta técnicas y preparación para hackathones.',
          'Revisión de proyectos para garantizar código limpio y estabilidad en producción.',
        ],
      },
      tnpl: {
        role: 'Pasante Técnico de TI',
        mode: 'Presencial',
        period: 'Dic 2024 – Ene 2025',
        summary:
          'Gestión y optimización de bases de datos SQL que respaldan sistemas ERP empresariales críticos para operaciones industriales.',
        deliverables: [
          'Optimicé y mantuve esquemas SQL relacionales para flujos ERP críticos.',
          'Mejoré la consistencia de datos y la fiabilidad en los reportes internos.',
          'Apoyé actualizaciones de infraestructura TI empresarial junto a ingenieros senior.',
        ],
      },
    },
    education: {
      hits: {
        degree: 'B.Tech – Ciencias de la Computación e Ingeniería',
        metricLabel: 'CGPA',
        metricValue: '8.5 / 10 (Graduado)',
      },
      'raj-matric': {
        degree: 'Educación Secundaria Superior',
        metricLabel: 'Nota',
        metricValue: '79.8%',
      },
    },
  },
  skills: {
    eyebrow: '04 / Capacidades y Stack',
    heading: 'CAJA DE HERRAMIENTAS.',
    subtitle:
      'Tecnologías prácticas que utilizo en servicios backend, entornos Linux, automatización de flujos y desarrollo de IA.',
    marqueeCountLabel: 'Competencias Técnicas',
    marqueeHint: 'Pasa el cursor para pausar o haz clic para filtrar',
    marqueePausedHint: 'Pausado — haz clic en una habilidad para filtrar abajo',
    pause: 'Pausar',
    resume: 'Reanudar',
    filterAriaLabel: 'Filtrar habilidades por categoría',
    tabs: {
      All: 'TODAS',
      'Languages & Frameworks': 'LENGUAJES',
      'Tools & Environments': 'HERRAMIENTAS',
      'AI & Agentic Development': 'IA Y AGENTES',
      'Practices & Leadership': 'LIDERAZGO',
    },
    sheetLabel: 'Hoja',
    toolsUnit: 'HERRAMIENTAS',
    groups: {
      'Languages & Frameworks': {
        title: 'Lenguajes y Frameworks',
        description:
          'Lenguajes principales y frameworks web utilizados en servicios backend e interfaces.',
      },
      'Tools & Environments': {
        title: 'Herramientas y Entornos',
        description:
          'Infraestructura, sistemas operativos, control de versiones y motores de automatización.',
      },
      'AI & Agentic Development': {
        title: 'IA y Desarrollo Agéntico',
        description:
          'Ecosistemas de modelos, cuadernos y herramientas agénticas para iteración rápida en IA.',
      },
      'Practices & Leadership': {
        title: 'Prácticas y Liderazgo',
        description:
          'Disciplina de entrega, mentoría técnica y hábitos de ejecución colaborativa.',
      },
    },
  },
  github: {
    eyebrow: 'Ritmo de Commits en Vivo',
    heading: 'ACTIVIDAD DE CONTRIBUCIÓN GITHUB.',
    subtitle:
      'Cadencia de commits sincronizada en vivo desde GitHub — pasa el cursor sobre cualquier cuadro para inspeccionar el conteo diario.',
    last12m: 'ÚLTIMOS 12M',
    contributionsLast12m: '{{count}} contribuciones en los últimos 12 meses',
    contributionsYear: '{{count}} contribuciones en {{year}}',
    less: 'Menos',
    more: 'Más',
    errorMessage:
      'Los datos en vivo de GitHub no están disponibles temporalmente — consulta los commits directamente en GitHub.',
  },
  credentials: {
    eyebrow: '05 / Pruebas Verificadas',
    heading: 'CREDENCIALES VERIFICADAS.',
    noteTop: 'Recorre las',
    noteBottom: '7 tarjetas.',
    filterAriaLabel: 'Filtrar mazo de credenciales',
    categories: {
      All: 'TODAS',
      'AI & Cloud': 'IA Y NUBE',
      'Code & SQL': 'CÓDIGO Y SQL',
      'Security & Events': 'SEGURIDAD Y EVENTOS',
    },
    backTop: 'TARJETA',
    backBottom: 'ANTERIOR',
    nextTop: 'SIGUIENTE',
    nextBottom: 'CREDENCIAL',
    prevShort: 'ANT.',
    nextShort: 'SIG.',
    pauseDeck: 'PAUSAR MAZO',
    resumeDeck: 'REANUDAR MAZO',
    patentArchitecture: 'ARQUITECTURA DE PATENTE',
    ipIndiaSearch: 'BUSCAR EN IP INDIA',
    verifyCredential: 'VERIFICAR CREDENCIAL',
    dossier: {
      filingAuthority: 'Autoridad de Registro',
      copyAppNo: 'COPIAR N.º SOLICITUD',
      copied: 'COPIADO',
      technicalAbstract: 'RESUMEN TÉCNICO',
      hybridArchitecture: 'ARQUITECTURA DE VERIFICACIÓN HÍBRIDA',
      step: 'PASO',
      verifyHintPrefix: 'Copia el número de solicitud',
      verifyHintSuffix:
        'e ingrésalo en el portal oficial de búsqueda pública de IP India.',
      verifyPortalLabel: 'ABRIR BÚSQUEDA DE PATENTES IP INDIA',
      closeDossier: 'Cerrar expediente de patente',
    },
    items: {
      'indian-patent-202641046843': {
        category: 'Patente Publicada',
        title: 'Solicitud de Patente India N.º 202641046843',
        description:
          'Inventor de una patente india publicada para inferencia LLM local híbrida y verificación de citas web en tiempo real (Intelligen AI).',
      },
      'intellithon-2025': {
        category: 'Competencia',
        title: 'Intellithon 2025 — Segundo Lugar',
        description:
          'Segundo puesto en un hackathon competitivo de 24 horas de IA e ingeniería de software en Hindustan University.',
      },
      'azure-ai': {
        category: 'Nube e IA',
        title: 'Certificado Microsoft: Azure AI Fundamentals (AICTE)',
        description:
          'Conocimiento verificado de machine learning, visión artificial, PLN y arquitectura de IA responsable en Microsoft Azure.',
      },
      'cybersecurity-aicte': {
        category: 'Seguridad',
        title: 'Pasantía en Ciberseguridad (AICTE)',
        description:
          'Formación estructurada en endurecimiento de sistemas, concientización de amenazas y prácticas de ingeniería segura.',
      },
      'sql-advanced': {
        category: 'Bases de Datos',
        title: 'SQL (Avanzado)',
        description:
          'Optimización avanzada de consultas relacionales, funciones de ventana y modelado analítico SQL en HackerRank.',
      },
      'guvi-python': {
        category: 'Programación',
        title: 'Certificación en Python',
        description:
          'Competencia certificada en scripting Python, lógica modular y resolución algorítmica para backend y ML.',
      },
      'guvi-html-css': {
        category: 'Web',
        title: 'Certificación en HTML y CSS',
        description:
          'Dominio verificado de estructura HTML semántica, diseños CSS responsivos y fundamentos web accesibles.',
      },
    },
  },
  contact: {
    eyebrow: '06 / Línea Directa',
    heading: 'HABLEMOS SOBRE LO QUE ESTÁS CONSTRUYENDO.',
    subtitle:
      '¿Buscas un Ingeniero de IA o Full-Stack? ¿O quieres construir una plataforma web o de IA a medida? Envíame una nota y responderé pronto.',
    nameLabel: 'Tu Nombre',
    emailLabel: 'Correo Electrónico',
    topicLabel: 'Tema (Opcional)',
    topicPlaceholder: 'Rol Full-Stack, Infraestructura IA o Colaboración',
    messageLabel: 'Mensaje',
    messagePlaceholder: 'Cuéntame sobre el equipo, proyecto o rol que tienes en mente...',
    sendButton: 'ENVIAR MENSAJE',
    sendingButton: 'ENVIANDO MENSAJE...',
    deliveredTitle: 'MENSAJE ENVIADO.',
    deliveredThanks: 'Gracias,',
    deliveredViaEmail: 'y reenviado directamente a mi bandeja de entrada',
    deliveredViaInbox: 'en mi cola directa de consultas',
    deliveredOutro: 'Me pondré en contacto muy pronto.',
    sendAnother: 'ENVIAR OTRO MENSAJE',
    openMailCopy: 'Abrir también una copia en correo ↗',
    chatTop: 'TENGAMOS UNA',
    chatBottom: 'charla rápida',
    chatDesc:
      '¿Prefieres contacto directo? Copia mi correo o revisa mi GitHub, LinkedIn y currículum.',
    copy: 'COPIAR',
    copied: 'COPIADO',
    downloadResume: 'Descargar Currículum PDF',
    demoRequestSuffix: 'Demo Privada y Recorrido de Arquitectura',
  },
  footer: {
    focus: 'Infraestructura IA y Automatización',
    email: 'CORREO',
    github: 'GITHUB',
    linkedin: 'LINKEDIN',
    copyrightSuffix: 'Construido con precisión.',
    top: 'SUBIR',
    backToTopAria: 'Volver arriba',
  },
};

export const fr: PortfolioTranslations = {
  nav: {
    subtitle: 'Ingénieur IA & Full-Stack',
    links: {
      projects: 'PROJETS',
      about: 'À PROPOS',
      experience: 'EXPÉRIENCE',
      skills: 'COMPÉTENCES',
      credentials: 'DIPLÔMES',
    },
    ctaPrefix: 'ALLONS',
    ctaVerbs: ['PARLER', 'BÂTIR', 'LIVRER'],
    ctaSuffix: 'ENSEMBLE',
    mobileCta: 'PARLONS ENSEMBLE',
    languageButtonLabel: 'Changer de langue',
    languageMenuLabel: 'Sélectionner la langue du portfolio',
    openMenu: 'Ouvrir le menu de navigation',
    closeMenu: 'Fermer le menu de navigation',
  },
  hero: {
    degreeTag: "B.Tech CSE '26",
    patentTag: 'Inventeur de Brevet Publié',
    location: 'Tamil Nadu, Inde',
    availability: 'Ouvert aux Opportunités',
    headlineStart: 'CONCEVOIR DES',
    headlineAccent: 'LOGICIELS',
    headlineEnd: 'ÉVOLUTIFS ET SYSTÈMES IA.',
    intro:
      'Diplômé en informatique et Architecte de Systèmes IA concevant des architectures full-stack prêtes pour la production, des pipelines LLM hybrides et des automatisations robustes.',
    checklist: [
      'Applications web full-stack et plateformes IA avec Python, FastAPI, React & Node.js',
      'Brevet indien publié (App. No. 202641046843) pour la vérification LLM hybride',
      'Plateformes clients en ligne, automatisations n8n/Make et systèmes SQL',
    ],
    exploreCta: 'EXPLORER LES PROJETS',
    resumeCta: 'CV PDF',
    role: 'Ingénieur IA & Développeur Full-Stack',
    metrics: [
      "Moyenne B.Tech CSE '26",
      'Districts modélisés par IA satellitaire',
      'Rôles de leadership et industrie',
      'Certifications vérifiées et brevet',
    ],
    marqueeItems: [
      'Infrastructure IA',
      'Ingénierie Full-Stack',
      'Analyse Forensique PDF',
      "Workflows d'Automatisation",
      'Vérification LLM Hybride',
      'Systèmes SQL Entreprise',
      'Pipelines Vision par Ordinateur',
    ],
  },
  projects: {
    eyebrow: '01 / Réalisations Sélectionnées',
    heading: 'PROJETS PHARES.',
    subtitle:
      "Plateformes d'IA prêtes pour la production, outils forensiques documentaires et applications web full-stack livrées de bout en bout.",
    noteTop: 'Cliquez sur une carte',
    noteBottom: 'pour explorer la stack',
    filterAriaLabel: 'Filtrer les projets par discipline',
    categories: {
      All: 'TOUS',
      'AI & Forensics': 'IA & FORENSIQUE',
      'Full-Stack': 'FULL-STACK',
      'AI & ML': 'IA & ML',
      'Computer Vision': 'VISION IA',
    },
    minReadSuffix: 'min de lecture',
    inspectCta: "VOIR L'ÉTUDE DE CAS",
    openLiveCta: 'VOIR EN LIGNE',
    viewSourceCta: 'CODE SOURCE',
    inDevelopment: 'EN DÉVELOPPEMENT',
    statusBadges: {
      'IN DEVELOPMENT': 'EN DÉVELOPPEMENT',
      'LIVE CLIENT DEPLOYMENT': 'DÉPLOIEMENT CLIENT',
      'LIVE DEPLOYMENT': 'EN PRODUCTION',
    },
    modal: {
      caseStudy: 'ÉTUDE DE CAS',
      systemArchitecture: 'ARCHITECTURE SYSTÈME',
      stage: 'ÉTAPE',
      keyOutcomes: 'RÉSULTATS CLÉS',
      techStack: 'STACK TECHNIQUE',
      openLiveDemo: 'OUVRIR LA DÉMO',
      sourceOnGithub: 'CODE SUR GITHUB',
      requestPrivateDemo: 'DEMANDER UNE DÉMO PRIVÉE',
      closeDossier: 'Fermer le dossier projet',
    },
    items: {
      verivault: {
        subtitle: "Plateforme d'Audit Forensique Financier",
        summary:
          'Console de vérification forensique détectant les falsifications PDF, anomalies de métadonnées et écarts arithmétiques financiers.',
        architecture:
          'Moteur forensique Python/FastAPI associé à un tableau de bord React, combinant inspection PyMuPDF, cartes thermiques NumPy ELA et rapprochement décimal.',
        highlights: [
          'Combine inspection de métadonnées PyMuPDF, analyse NumPy ELA et contrôle décimal exact.',
          'Repère les traces de logiciels suspects, substitutions de polices et incohérences de révision.',
          "Vérifie l'arithmétique financière exacte des factures et relevés.",
        ],
        pipelineSteps: [
          {
            title: 'Audit Structurel & Métadonnées',
            detail:
              'PyMuPDF analyse les arbres PDF, révisions et polices pour révéler les modifications après export.',
          },
          {
            title: "Analyse de Niveau d'Erreur NumPy",
            detail:
              'Recompression et comparaison matricielle NumPy pour isoler les zones de pixels altérées.',
          },
          {
            title: 'Rapprochement Décimal Financier',
            detail:
              'Vérification décimale exacte des lignes, taxes et totaux pour déceler toute manipulation.',
          },
        ],
      },
      'skyray-holidays': {
        subtitle: 'Plateforme Web de Voyages & Réservations',
        summary:
          'Site web commercial livré en freelance pour une agence de voyages, avec circuits sur mesure, itinéraires interactifs et demandes directes.',
        architecture:
          'Conçu avec React, JavaScript moderne et Tailwind CSS pour un affichage rapide mobile/bureau, déployé sur Vercel.',
        highlights: [
          'Expérience web réactive axée sur la conversion et déployée en production client.',
          "Navigation interactive d'itinéraires et de séjours organisés.",
          'Parcours de demande directe optimisé pour des réponses rapides.',
        ],
      },
      'water-quality-forecast': {
        subtitle: 'Intelligence Environnementale Satellitaire',
        summary:
          'Plateforme IA prévoyant la Chlorophylle-a et le risque hydrique dans les 38 districts du Tamil Nadu via Google Earth Engine.',
        architecture:
          'Associe Prophet, ARIMA et LSTM en Python à une API Node.js/Express, des graphiques Chart.js et un déploiement Docker.',
        highlights: [
          'Ingère des indices satellitaires multi-temporels sur 38 districts via Google Earth Engine.',
          'Fusionne modèles statistiques (ARIMA, Prophet) et séquentiels (LSTM) pour des prévisions saisonnières.',
          'Déployé en service web avec cartes de risque par district.',
        ],
      },
      'traffic-density-analyzer': {
        subtitle: 'Vision par Ordinateur en Temps Réel',
        summary:
          'Système urbain estimant la congestion et la densité de véhicules en direct grâce à YOLOv8 servi via Python Flask.',
        architecture:
          'Traite les flux routiers par inférence YOLOv8 pour compter les véhicules par image et exposer la congestion en temps réel.',
        highlights: [
          'Détection multi-classes de véhicules par image propulsée par YOLOv8.',
          "Calcule des seuils de densité structurés pour l'analyse de trafic.",
          'Backend Flask modulaire conçu pour une inspection à faible latence.',
        ],
      },
    },
  },
  about: {
    eyebrow: "02 / Philosophie d'Ingénierie",
    headingStart: 'CONSTRUIRE DES',
    headingHighlight: 'SYSTÈMES FIABLES.',
    bio: "De la cofondation de Vyntrix Technologies et la direction de la division IA chez Kutty Pixel Inc. à la livraison de SkyRay Holidays et l'optimisation SQL chez TNPL, je privilégie des logiciels clairs, rapides et maintenables.",
    pillarBadge: 'Pilier',
    pillars: [
      {
        title: 'Architecture Full-Stack',
        detail:
          'Conception de plateformes web et API maintenables de la base de données à l’interface.',
      },
      {
        title: 'Automatisations',
        detail:
          'Orchestration de pipelines opérationnels avec n8n, Make et des services Python.',
      },
      {
        title: 'Infrastructure IA',
        detail:
          'Transformation de modèles de recherche en services conteneurisés prêts pour la production.',
      },
      {
        title: 'Leadership Technique',
        detail:
          'Direction technique IA en startup et mentorat étudiant lors de hackathons et clubs.',
      },
    ],
  },
  experience: {
    eyebrow: '03 / Parcours & Leadership',
    heading: 'EXPÉRIENCE.',
    educationEyebrow: 'Formation Académique',
    educationHeading: 'ÉDUCATION',
    roles: {
      'vyntrix-technologies': {
        role: 'Cofondateur & Architecte Systèmes IA',
        mode: 'Cofondateur',
        period: '2026 – Présent',
        summary:
          'Création de plateformes IA de détection de fraude financière et analyse forensique documentaire en architecture full-stack.',
        deliverables: [
          'Architecture de VeriVault pour détection de falsification PDF, ELA et audit financier.',
          'Conception de pipelines Python, FastAPI et React haute précision.',
          'Direction de la stratégie produit et de la conception système IA.',
        ],
      },
      kuttypixel: {
        role: 'Responsable Division IA – Stage',
        mode: 'À distance',
        period: 'Sept 2025 – 2026',
        summary:
          'Direction de la division IA en startup, conception de l’infrastructure centrale et des automatisations déployables.',
        deliverables: [
          'Architecturé des pipelines de services IA modulaires et fiables.',
          'Conçu des automatisations reliant API d’inférence et opérations via n8n et Make.',
          'Défini les standards d’ingénierie et la feuille de route IA.',
        ],
      },
      'blue-screen-club': {
        role: 'Conseiller Principal – Temps Partiel',
        mode: 'Hybride',
        period: 'Sept 2025 – 2026',
        summary:
          'Mentorat technique et accompagnement stratégique pour ateliers, projets étudiants et hackathons.',
        deliverables: [
          'Encadrement d’équipes étudiantes en architecture full-stack et workflows Git.',
          'Préparation aux hackathons et conception de programmes techniques.',
          'Revue de projets pour garantir qualité de code et stabilité.',
        ],
      },
      tnpl: {
        role: 'Stagiaire Technique IT',
        mode: 'Sur site',
        period: 'Déc 2024 – Jan 2025',
        summary:
          'Gestion et optimisation des bases de données SQL soutenant les systèmes ERP critiques de l’entreprise.',
        deliverables: [
          'Optimisé et maintenu des schémas SQL relationnels pour ERP industriel.',
          'Renforcé la cohérence des données et la fiabilité des rapports internes.',
          'Contribué aux mises à niveau de l’infrastructure IT avec l’équipe senior.',
        ],
      },
    },
    education: {
      hits: {
        degree: 'B.Tech – Informatique et Ingénierie',
        metricLabel: 'CGPA',
        metricValue: '8.5 / 10 (Diplômé)',
      },
      'raj-matric': {
        degree: 'Études Secondaires Supérieures',
        metricLabel: 'Score',
        metricValue: '79.8%',
      },
    },
  },
  skills: {
    eyebrow: '04 / Compétences & Stack',
    heading: 'BOÎTE À OUTILS.',
    subtitle:
      'Technologies éprouvées pour les services backend, environnements Linux, automatisations et développement IA.',
    marqueeCountLabel: 'Compétences Techniques',
    marqueeHint: 'Survolez pour mettre en pause ou cliquez pour filtrer',
    marqueePausedHint: 'En pause — cliquez sur une compétence pour filtrer',
    pause: 'Pause',
    resume: 'Reprendre',
    filterAriaLabel: 'Filtrer les compétences par catégorie',
    tabs: {
      All: 'TOUT',
      'Languages & Frameworks': 'LANGAGES',
      'Tools & Environments': 'OUTILS & OPS',
      'AI & Agentic Development': 'IA & AGENTS',
      'Practices & Leadership': 'LEADERSHIP',
    },
    sheetLabel: 'Fiche',
    toolsUnit: 'OUTILS',
    groups: {
      'Languages & Frameworks': {
        title: 'Langages & Frameworks',
        description:
          'Langages clés et frameworks web utilisés côté serveur et interface.',
      },
      'Tools & Environments': {
        title: 'Outils & Environnements',
        description:
          'Infrastructure, systèmes Linux, gestion de version et moteurs d’automatisation.',
      },
      'AI & Agentic Development': {
        title: 'IA & Développement Agentique',
        description:
          'Écosystèmes de modèles, notebooks et outils agentiques pour itérer vite en IA.',
      },
      'Practices & Leadership': {
        title: 'Pratiques & Leadership',
        description:
          'Discipline de livraison, mentorat technique et travail collaboratif.',
      },
    },
  },
  github: {
    eyebrow: 'Rythme de Commits en Direct',
    heading: 'ACTIVITÉ GITHUB.',
    subtitle:
      'Cadence de commits synchronisée depuis GitHub — survolez une case pour voir le détail quotidien.',
    last12m: '12 DERNIERS M.',
    contributionsLast12m: '{{count}} contributions sur les 12 derniers mois',
    contributionsYear: '{{count}} contributions en {{year}}',
    less: 'Moins',
    more: 'Plus',
    errorMessage:
      'Données GitHub temporairement indisponibles — consultez les commits directement sur GitHub.',
  },
  credentials: {
    eyebrow: '05 / Preuves Vérifiées',
    heading: 'CERTIFICATIONS.',
    noteTop: 'Feuilletez les',
    noteBottom: '7 cartes.',
    filterAriaLabel: 'Filtrer les certifications',
    categories: {
      All: 'TOUTES',
      'AI & Cloud': 'IA & CLOUD',
      'Code & SQL': 'CODE & SQL',
      'Security & Events': 'SÉCURITÉ & ÉVÉNEMENTS',
    },
    backTop: 'CARTE',
    backBottom: 'PRÉCÉDENTE',
    nextTop: 'CARTE',
    nextBottom: 'SUIVANTE',
    prevShort: 'PRÉC.',
    nextShort: 'SUIV.',
    pauseDeck: 'METTRE EN PAUSE',
    resumeDeck: 'REPRENDRE',
    patentArchitecture: 'ARCHITECTURE BREVET',
    ipIndiaSearch: 'RECHERCHE IP INDIA',
    verifyCredential: 'VÉRIFIER LE CERTIFICAT',
    dossier: {
      filingAuthority: 'Autorité de Dépôt',
      copyAppNo: 'COPIER N° DEMANDE',
      copied: 'COPIÉ',
      technicalAbstract: 'RÉSUMÉ TECHNIQUE',
      hybridArchitecture: 'ARCHITECTURE DE VÉRIFICATION HYBRIDE',
      step: 'ÉTAPE',
      verifyHintPrefix: 'Copiez le numéro de demande',
      verifyHintSuffix:
        'et saisissez-le sur le portail public officiel IP India.',
      verifyPortalLabel: 'OUVRIR LA RECHERCHE IP INDIA',
      closeDossier: 'Fermer le dossier brevet',
    },
    items: {
      'indian-patent-202641046843': {
        category: 'Brevet Publié',
        title: 'Demande de Brevet Indien N° 202641046843',
        description:
          'Inventeur d’un brevet indien publié pour l’inférence LLM locale hybride et la vérification web en temps réel (Intelligen AI).',
      },
      'intellithon-2025': {
        category: 'Compétition',
        title: 'Intellithon 2025 — Finaliste (2e place)',
        description:
          'Deuxième place lors d’un hackathon IA et génie logiciel de 24 heures à Hindustan University.',
      },
      'azure-ai': {
        category: 'Cloud & IA',
        title: 'Certifié Microsoft : Azure AI Fundamentals (AICTE)',
        description:
          'Maîtrise vérifiée du machine learning, de la vision, du NLP et de l’IA responsable sur Microsoft Azure.',
      },
      'cybersecurity-aicte': {
        category: 'Sécurité',
        title: 'Stage en Cybersécurité (AICTE)',
        description:
          'Formation AICTE en durcissement des systèmes, analyse des menaces et ingénierie sécurisée.',
      },
      'sql-advanced': {
        category: 'Bases de Données',
        title: 'SQL (Avancé)',
        description:
          'Optimisation de requêtes relationnelles, fonctions de fenêtre et modélisation SQL analytique sur HackerRank.',
      },
      'guvi-python': {
        category: 'Programmation',
        title: 'Certification Python',
        description:
          'Compétence certifiée en scripting Python, logique modulaire et algorithmique pour backend et ML.',
      },
      'guvi-html-css': {
        category: 'Web',
        title: 'Certification HTML & CSS',
        description:
          'Maîtrise vérifiée du HTML sémantique, des mises en page CSS réactives et de l’accessibilité.',
      },
    },
  },
  contact: {
    eyebrow: '06 / Ligne Directe',
    heading: 'PARLONS DE VOTRE PROCHAIN PROJET.',
    subtitle:
      'Vous recrutez un Ingénieur IA ou Full-Stack ? Ou vous souhaitez concevoir une plateforme web/IA sur mesure ? Envoyez un message ci-dessous.',
    nameLabel: 'Votre Nom',
    emailLabel: 'E-mail',
    topicLabel: 'Sujet (Optionnel)',
    topicPlaceholder: 'Poste Full-Stack, Infrastructure IA ou Collaboration',
    messageLabel: 'Message',
    messagePlaceholder: 'Parlez-moi de votre équipe, projet ou poste...',
    sendButton: 'ENVOYER LE MESSAGE',
    sendingButton: 'ENVOI EN COURS...',
    deliveredTitle: 'MESSAGE ENVOYÉ.',
    deliveredThanks: 'Merci,',
    deliveredViaEmail: 'et transféré directement dans ma boîte de réception',
    deliveredViaInbox: 'dans ma file de messages directs',
    deliveredOutro: 'Je vous répondrai rapidement.',
    sendAnother: 'ENVOYER UN AUTRE MESSAGE',
    openMailCopy: 'Ouvrir aussi une copie par mail ↗',
    chatTop: 'FAISONS UN',
    chatBottom: 'échange rapide',
    chatDesc:
      'Vous préférez le contact direct ? Copiez mon e-mail ou consultez mon GitHub, LinkedIn et CV.',
    copy: 'COPIER',
    copied: 'COPIÉ',
    downloadResume: 'Télécharger le CV PDF',
    demoRequestSuffix: 'Démo Privée & Présentation Technique',
  },
  footer: {
    focus: 'Infrastructure IA & Automatisation',
    email: 'E-MAIL',
    github: 'GITHUB',
    linkedin: 'LINKEDIN',
    copyrightSuffix: 'Construit avec précision.',
    top: 'HAUT',
    backToTopAria: 'Retour en haut',
  },
};

export const de: PortfolioTranslations = {
  nav: {
    subtitle: 'KI-Ingenieur & Full-Stack',
    links: {
      projects: 'PROJEKTE',
      about: 'ÜBER MICH',
      experience: 'ERFAHRUNG',
      skills: 'SKILLS',
      credentials: 'NACHWEISE',
    },
    ctaPrefix: 'LASS UNS',
    ctaVerbs: ['REDEN', 'BAUEN', 'STARTEN'],
    ctaSuffix: '',
    mobileCta: 'LASS UNS REDEN',
    languageButtonLabel: 'Sprache wechseln',
    languageMenuLabel: 'Portfolio-Sprache auswählen',
    openMenu: 'Navigationsmenü öffnen',
    closeMenu: 'Navigationsmenü schließen',
  },
  hero: {
    degreeTag: "B.Tech CSE '26",
    patentTag: 'Veröffentlichter Patenterfinder',
    location: 'Tamil Nadu, Indien',
    availability: 'Offen für neue Chancen',
    headlineStart: 'SKALIERBARE',
    headlineAccent: 'SOFTWARE',
    headlineEnd: '& ANGEWANDTE KI-SYSTEME.',
    intro:
      'Informatik-Absolvent und KI-Systemarchitekt für produktionsreife Full-Stack-Architekturen, hybride LLM-Pipelines und zuverlässige Automatisierungs-Workflows.',
    checklist: [
      'Full-Stack-Web-Apps & KI-Plattformen mit Python, FastAPI, React & Node.js',
      'Veröffentlichtes indisches Patent (App. No. 202641046843) für hybride LLM-Prüfung',
      'Live-Kundenplattformen, n8n/Make-Automatisierungen & Enterprise-SQL-Systeme',
    ],
    exploreCta: 'PROJEKTE ENTDECKEN',
    resumeCta: 'LEBENSLAUF PDF',
    role: 'KI-Ingenieur & Full-Stack-Entwickler',
    metrics: [
      "B.Tech CSE '26 Schnitt",
      'Bezirke per Satelliten-KI modelliert',
      'Führungs- & Industrierollen',
      'Zertifikate & Patent',
    ],
    marqueeItems: [
      'KI-Infrastruktur',
      'Full-Stack-Engineering',
      'Dokumentenforensik',
      'Automatisierungs-Workflows',
      'Hybride LLM-Verifizierung',
      'Enterprise-SQL-Systeme',
      'Computer-Vision-Pipelines',
    ],
  },
  projects: {
    eyebrow: '01 / Ausgewählte Projekte',
    heading: 'AUSGEWÄHLTE SYSTEME.',
    subtitle:
      'Produktionsreife KI-Plattformen, Dokumentenforensik-Tools und live bereitgestellte Full-Stack-Webanwendungen.',
    noteTop: 'Karte anklicken für',
    noteBottom: 'Stack & Architektur',
    filterAriaLabel: 'Projekte nach Disziplin filtern',
    categories: {
      All: 'ALLE',
      'AI & Forensics': 'KI & FORENSIK',
      'Full-Stack': 'FULL-STACK',
      'AI & ML': 'KI & ML',
      'Computer Vision': 'COMPUTER VISION',
    },
    minReadSuffix: 'Min. Lesezeit',
    inspectCta: 'FALLSTUDIE ÖFFNEN',
    openLiveCta: 'LIVE-APP ÖFFNEN',
    viewSourceCta: 'QUELLCODE',
    inDevelopment: 'IN ENTWICKLUNG',
    statusBadges: {
      'IN DEVELOPMENT': 'IN ENTWICKLUNG',
      'LIVE CLIENT DEPLOYMENT': 'LIVE-KUNDENSYSTEM',
      'LIVE DEPLOYMENT': 'LIVE-DEPLOYMENT',
    },
    modal: {
      caseStudy: 'FALLSTUDIE',
      systemArchitecture: 'SYSTEMARCHITEKTUR',
      stage: 'STUFE',
      keyOutcomes: 'ZENTRALE ERGEBNISSE',
      techStack: 'TECH-STACK',
      openLiveDemo: 'LIVE-DEMO ÖFFNEN',
      sourceOnGithub: 'CODE AUF GITHUB',
      requestPrivateDemo: 'PRIVATE DEMO ANFRAGEN',
      closeDossier: 'Projektdossier schließen',
    },
    items: {
      verivault: {
        subtitle: 'Forensische Finanzdokumenten-Prüfplattform',
        summary:
          'Forensische Prüfkonsole zur Erkennung von PDF-Manipulationen, Metadaten-Anomalien und rechnerischen Abweichungen in Finanzbelegen.',
        architecture:
          'Python- und FastAPI-Forensik-Engine kombiniert mit einem React-Audit-Dashboard, PyMuPDF-Strukturprüfung, NumPy-ELA-Heatmaps und exakter Dezimalprüfung.',
        highlights: [
          'Kombiniert PyMuPDF-Metadatenprüfung, NumPy-ELA-Heatmaps und exakte Dezimalabstimmung.',
          'Erkennt verdächtige PDF-Editor-Spuren, Schriftwechsel und Revisionskonflikte.',
          'Prüft Rechnungs- und Kontosummen exakt auf stille Rechenmanipulationen.',
        ],
        pipelineSteps: [
          {
            title: 'Metadaten- & Struktur-Audit',
            detail:
              'PyMuPDF analysiert PDF-Objektbäume, Revisionen und Schriftarten, um nachträgliche Änderungen aufzudecken.',
          },
          {
            title: 'NumPy Error Level Analysis',
            detail:
              'Dokumentbereiche werden neu komprimiert und per NumPy verglichen, um manipulierte Pixelzonen hervorzuheben.',
          },
          {
            title: 'Finanzielle Dezimalprüfung',
            detail:
              'Exakte Prüfung von Positionen, Steuern und Gesamtsummen deckt verborgene Rechenfehler auf.',
          },
        ],
      },
      'skyray-holidays': {
        subtitle: 'Reise- & Urlaubsbuchungsplattform',
        summary:
          'Kommerzielle Produktionswebsite für ein Reiseunternehmen mit maßgeschneiderten Paketen, interaktiven Reiseplänen und Direktanfragen.',
        architecture:
          'Entwickelt mit React, modernem JavaScript und Tailwind CSS für schnelles Laden auf Mobilgeräten und Desktop, gehostet auf Vercel.',
        highlights: [
          'Responsive, conversion-orientierte Reiseplattform im kommerziellen Live-Betrieb.',
          'Interaktive Routen- und Reisepaket-Übersichten für Urlauber.',
          'Direkte Anfrage-Workflows für schnelle Kundenreaktionen.',
        ],
      },
      'water-quality-forecast': {
        subtitle: 'Satellitengestützte Umweltintelligenz',
        summary:
          'Ensemble-KI-Plattform zur Prognose von Chlorophyll-a und Wasserrisiken in allen 38 Bezirken von Tamil Nadu mit Google Earth Engine.',
        architecture:
          'Verbindet Prophet-, ARIMA- und LSTM-Pipelines in Python mit einer Node.js/Express-API, Chart.js-Dashboards und Docker.',
        highlights: [
          'Verarbeitet multitemporale Satellitenindizes für 38 Bezirke via Google Earth Engine.',
          'Kombiniert statistische (ARIMA, Prophet) und Sequenzmodelle (LSTM) für robuste Saisonprognosen.',
          'Live bereitgestellt als Webservice mit Bezirks-Risikokarten.',
        ],
      },
      'traffic-density-analyzer': {
        subtitle: 'Echtzeit-Computer-Vision',
        summary:
          'Städtisches Verkehrsüberwachungssystem zur Schätzung von Stau und Fahrzeugdichte mit YOLOv8 über ein Python-Flask-Backend.',
        architecture:
          'Verarbeitet Live- und aufgezeichnete Verkehrsbilder per YOLOv8-Inferenz zur Fahrzeugzählung pro Frame und Echtzeit-Auswertung.',
        highlights: [
          'Mehrklassen-Fahrzeugerkennung pro Frame mit YOLOv8.',
          'Berechnet strukturierte Dichteschwellen für Kreuzungs- und Flussanalysen.',
          'Modulares Flask-Backend für latenzarme Auswertung.',
        ],
      },
    },
  },
  about: {
    eyebrow: '02 / Engineering-Ethos',
    headingStart: 'WIE ICH ECHTE',
    headingHighlight: 'SYSTEME BAUE.',
    bio: 'Von der Mitgründung von Vyntrix Technologies und der Leitung der KI-Abteilung bei Kutty Pixel Inc. über Live-Websites wie SkyRay Holidays bis zur Enterprise-SQL-Optimierung bei TNPL liegt mein Fokus auf klarer, schneller und wartbarer Software.',
    pillarBadge: 'Säule',
    pillars: [
      {
        title: 'Full-Stack-Architektur',
        detail:
          'Entwurf wartbarer Web-Apps, APIs und Plattformen von der Datenbank bis zum UI.',
      },
      {
        title: 'Automatisierung',
        detail:
          'Orchestrierung operativer Pipelines mit n8n, Make und eigenen Python-Services.',
      },
      {
        title: 'KI-Infrastruktur',
        detail:
          'Überführung von Forschungsmodellen in containerisierte, verlässliche Produktionsdienste.',
      },
      {
        title: 'Technische Leitung',
        detail:
          'Aufbau von Startup-KI-Teams und Mentoring von Studierenden bei Hackathons und Clubs.',
      },
    ],
  },
  experience: {
    eyebrow: '03 / Karriere & Führung',
    heading: 'ERFAHRUNG.',
    educationEyebrow: 'Akademische Grundlage',
    educationHeading: 'AUSBILDUNG',
    roles: {
      'vyntrix-technologies': {
        role: 'Mitgründer & KI-Systemarchitekt',
        mode: 'Mitgründer',
        period: '2026 – Heute',
        summary:
          'Entwicklung KI-gestützter Plattformen für Finanzbetrugserkennung und Dokumentenforensik mit moderner Full-Stack-Architektur.',
        deliverables: [
          'Architektur von VeriVault für automatische PDF-Manipulationsprüfung, ELA und Finanzabgleich.',
          'Entwurf hochpräziser Forensik-Pipelines mit Python, FastAPI und React.',
          'Führung von Produktstrategie, KI-Systemdesign und technischer Umsetzung.',
        ],
      },
      kuttypixel: {
        role: 'KI-Abteilungsleiter – Praktikum',
        mode: 'Remote',
        period: 'Sept 2025 – 2026',
        summary:
          'Leitung der KI-Abteilung in einem Startup mit Fokus auf Kern-KI-Infrastruktur und einsatzbereite Automatisierungen.',
        deliverables: [
          'Modulare KI-Service-Pipelines für planbare Deployments konzipiert.',
          'Tool-übergreifende Automatisierungen mit n8n und Make für Inferenz-APIs aufgebaut.',
          'Engineering-Standards und technische Richtung der KI-Abteilung definiert.',
        ],
      },
      'blue-screen-club': {
        role: 'Chefberater – Teilzeit',
        mode: 'Hybrid',
        period: 'Sept 2025 – 2026',
        summary:
          'Technisches Mentoring und strategische Begleitung für studentische Programmierprojekte, Workshops und Hackathons.',
        deliverables: [
          'Teams in Full-Stack-Architektur, Git-Workflows und Projektauslieferung betreut.',
          'Technische Roadmaps und Hackathon-Vorbereitungen gestaltet.',
          'Studentische Projekte auf saubere Architektur und Stabilität geprüft.',
        ],
      },
      tnpl: {
        role: 'IT-Technik-Praktikant',
        mode: 'Vor Ort',
        period: 'Dez 2024 – Jan 2025',
        summary:
          'Verwaltung und Optimierung geschäftskritischer SQL-Datenbanken für industrielle Enterprise-ERP-Systeme.',
        deliverables: [
          'Relationale SQL-Schemata für kritische ERP-Workflows optimiert und gepflegt.',
          'Datenkonsistenz und Zuverlässigkeit im internen Reporting verbessert.',
          'Enterprise-IT-Upgrades gemeinsam mit Senior-Ingenieuren unterstützt.',
        ],
      },
    },
    education: {
      hits: {
        degree: 'B.Tech – Informatik & Computer Engineering',
        metricLabel: 'CGPA',
        metricValue: '8.5 / 10 (Abgeschlossen)',
      },
      'raj-matric': {
        degree: 'Allgemeine Hochschulreife',
        metricLabel: 'Note',
        metricValue: '79.8%',
      },
    },
  },
  skills: {
    eyebrow: '04 / Kompetenzen & Stack',
    heading: 'TECHNISCHES TOOLKIT.',
    subtitle:
      'Praxiserprobte Technologien für Backend-Services, Linux-Systeme, Workflow-Automatisierung und KI-Entwicklung.',
    marqueeCountLabel: 'Technische Kompetenzen',
    marqueeHint: 'Zum Pausieren hovern oder zum Filtern klicken',
    marqueePausedHint: 'Pausiert — Skill anklicken, um unten zu filtern',
    pause: 'Pause',
    resume: 'Weiter',
    filterAriaLabel: 'Skills nach Kategorie filtern',
    tabs: {
      All: 'ALLE',
      'Languages & Frameworks': 'SPRACHEN',
      'Tools & Environments': 'TOOLS & OPS',
      'AI & Agentic Development': 'KI & AGENTEN',
      'Practices & Leadership': 'FÜHRUNG',
    },
    sheetLabel: 'Blatt',
    toolsUnit: 'TOOLS',
    groups: {
      'Languages & Frameworks': {
        title: 'Sprachen & Frameworks',
        description:
          'Kernsprachen und Web-Frameworks für Backend-Dienste und Benutzeroberflächen.',
      },
      'Tools & Environments': {
        title: 'Tools & Umgebungen',
        description:
          'Infrastruktur, Betriebssysteme, Versionskontrolle und Automatisierungs-Engines.',
      },
      'AI & Agentic Development': {
        title: 'KI & Agenten-Entwicklung',
        description:
          'Modell-Ökosysteme, Notebooks und agentische Werkzeuge für schnelle KI-Iteration.',
      },
      'Practices & Leadership': {
        title: 'Praktiken & Führung',
        description:
          'Lieferdisziplin, technisches Mentoring und kollaborative Arbeitsweise.',
      },
    },
  },
  github: {
    eyebrow: 'Live-Commit-Rhythmus',
    heading: 'GITHUB-AKTIVITÄT.',
    subtitle:
      'Live mit GitHub synchronisierte Commit-Aktivität — über ein Feld fahren für Tageswerte oder Zeitraum wechseln.',
    last12m: 'LETZTE 12M',
    contributionsLast12m: '{{count}} Beiträge in den letzten 12 Monaten',
    contributionsYear: '{{count}} Beiträge in {{year}}',
    less: 'Weniger',
    more: 'Mehr',
    errorMessage:
      'GitHub-Aktivitätsdaten vorübergehend nicht verfügbar — Commits direkt auf GitHub ansehen.',
  },
  credentials: {
    eyebrow: '05 / Verifizierte Nachweise',
    heading: 'ZERTIFIKATE & PATENT.',
    noteTop: 'Alle 7 Karten',
    noteBottom: 'durchblättern.',
    filterAriaLabel: 'Nachweise filtern',
    categories: {
      All: 'ALLE',
      'AI & Cloud': 'KI & CLOUD',
      'Code & SQL': 'CODE & SQL',
      'Security & Events': 'SICHERHEIT & EVENTS',
    },
    backTop: 'KARTE',
    backBottom: 'ZURÜCK',
    nextTop: 'NÄCHSTER',
    nextBottom: 'NACHWEIS',
    prevShort: 'ZURÜCK',
    nextShort: 'WEITER',
    pauseDeck: 'DECK PAUSIEREN',
    resumeDeck: 'DECK FORTSETZEN',
    patentArchitecture: 'PATENT-ARCHITEKTUR',
    ipIndiaSearch: 'IP INDIA SUCHE',
    verifyCredential: 'NACHWEIS PRÜFEN',
    dossier: {
      filingAuthority: 'Anmeldebehörde',
      copyAppNo: 'ANMELDENR. KOPIEREN',
      copied: 'KOPIERT',
      technicalAbstract: 'TECHNISCHE ZUSAMMENFASSUNG',
      hybridArchitecture: 'HYBRIDE VERIFIZIERUNGSARCHITEKTUR',
      step: 'SCHRITT',
      verifyHintPrefix: 'Anmeldenummer kopieren',
      verifyHintSuffix:
        'und im offiziellen öffentlichen Suchportal von IP India eingeben.',
      verifyPortalLabel: 'IP INDIA PATENTSUCHE ÖFFNEN',
      closeDossier: 'Patentdossier schließen',
    },
    items: {
      'indian-patent-202641046843': {
        category: 'Veröffentlichtes Patent',
        title: 'Indische Patentanmeldung Nr. 202641046843',
        description:
          'Erfinder eines veröffentlichten indischen Patents für hybride lokale LLM-Inferenz und Echtzeit-Web-Quellenprüfung (Intelligen AI).',
      },
      'intellithon-2025': {
        category: 'Wettbewerb',
        title: 'Intellithon 2025 — 2. Platz',
        description:
          'Zweiter Platz beim 24-Stunden-KI- und Software-Hackathon an der Hindustan University.',
      },
      'azure-ai': {
        category: 'Cloud & KI',
        title: 'Microsoft Certified: Azure AI Fundamentals (AICTE)',
        description:
          'Verifiziertes Grundlagenwissen zu Machine Learning, Computer Vision, NLP und verantwortungsvoller KI auf Microsoft Azure.',
      },
      'cybersecurity-aicte': {
        category: 'Sicherheit',
        title: 'Cybersecurity-Praktikum (AICTE)',
        description:
          'Strukturiertes AICTE-Training in Systemhärtung, Bedrohungsanalyse und sicherer Softwareentwicklung.',
      },
      'sql-advanced': {
        category: 'Datenbanken',
        title: 'SQL (Fortgeschritten)',
        description:
          'Nachgewiesene Stärke in SQL-Abfrageoptimierung, Fensterfunktionen und analytischem Schema-Design auf HackerRank.',
      },
      'guvi-python': {
        category: 'Programmierung',
        title: 'Python-Zertifizierung',
        description:
          'Zertifizierte Kenntnisse in Python-Scripting, modularer Logik und Algorithmen für Backend und ML.',
      },
      'guvi-html-css': {
        category: 'Web',
        title: 'HTML & CSS Zertifizierung',
        description:
          'Verifizierte Beherrschung von semantischem HTML, responsiven CSS-Layouts und barrierefreien Web-Grundlagen.',
      },
    },
  },
  contact: {
    eyebrow: '06 / Direkter Kontakt',
    heading: 'SPRECHEN WIR ÜBER IHR NÄCHSTES PROJEKT.',
    subtitle:
      'Sie suchen einen KI- oder Full-Stack-Ingenieur? Oder planen eine maßgeschneiderte Web- oder KI-Plattform? Schreiben Sie mir unten.',
    nameLabel: 'Ihr Name',
    emailLabel: 'E-Mail',
    topicLabel: 'Thema (Optional)',
    topicPlaceholder: 'Full-Stack-Rolle, KI-Infrastruktur oder Zusammenarbeit',
    messageLabel: 'Nachricht',
    messagePlaceholder: 'Erzählen Sie mir von Ihrem Team, Projekt oder der Rolle...',
    sendButton: 'NACHRICHT SENDEN',
    sendingButton: 'WIRD GESENDET...',
    deliveredTitle: 'NACHRICHT ZUGESTELLT.',
    deliveredThanks: 'Vielen Dank,',
    deliveredViaEmail: 'und direkt an mein Postfach weitergeleitet',
    deliveredViaInbox: 'in meiner direkten Anfrage-Warteschlange',
    deliveredOutro: 'Ich melde mich zeitnah zurück.',
    sendAnother: 'WEITERE NACHRICHT SENDEN',
    openMailCopy: 'Kopie auch in Mail-App öffnen ↗',
    chatTop: 'LASS UNS KURZ',
    chatBottom: 'sprechen',
    chatDesc:
      'Direkter Kontakt bevorzugt? Kopieren Sie meine E-Mail oder besuchen Sie GitHub, LinkedIn und Lebenslauf.',
    copy: 'KOPIEREN',
    copied: 'KOPIERT',
    downloadResume: 'Lebenslauf PDF laden',
    demoRequestSuffix: 'Private Demo & Architektur-Walkthrough',
  },
  footer: {
    focus: 'KI-Infrastruktur & Automatisierung',
    email: 'E-MAIL',
    github: 'GITHUB',
    linkedin: 'LINKEDIN',
    copyrightSuffix: 'Mit Präzision entwickelt.',
    top: 'OBEN',
    backToTopAria: 'Nach oben scrollen',
  },
};
