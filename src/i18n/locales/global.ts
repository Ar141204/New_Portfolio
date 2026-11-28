import type { PortfolioTranslations } from '../types';

export const ar: PortfolioTranslations = {
  nav: {
    subtitle: 'مهندس ذكاء اصطناعي وتطوير شامل',
    links: {
      projects: 'المشاريع',
      about: 'نبذة عني',
      experience: 'الخبرات',
      skills: 'المهارات',
      credentials: 'الشهادات',
    },
    ctaPrefix: 'لنتعاون',
    ctaVerbs: ['ونتحدث', 'ونبني', 'ونطلق'],
    ctaSuffix: 'معاً',
    mobileCta: 'لنتحدث معاً',
    languageButtonLabel: 'تغيير اللغة',
    languageMenuLabel: 'اختر لغة الموقع',
    openMenu: 'فتح قائمة التنقل',
    closeMenu: 'إغلاق قائمة التنقل',
  },
  hero: {
    degreeTag: "بكالوريوس علوم الحاسب '26",
    patentTag: 'مخترع ببراءة اختراع منشورة',
    location: 'تاميل نادو، الهند',
    availability: 'متاح للفرص الجديدة',
    headlineStart: 'بناء برمجيات',
    headlineAccent: 'قابلة للتوسع',
    headlineEnd: 'وأنظمة ذكاء اصطناعي تطبيقية.',
    intro:
      'خريج علوم الحاسب ومهندس معمارية أنظمة الذكاء الاصطناعي، أصمم تطبيقات ويب متكاملة جاهزة للإنتاج، ومسارات نماذج لغوية هجينة، وتدفقات أتمتة تتحمل العمل الفعلي.',
    checklist: [
      'تطبيقات ويب ومنصات ذكاء اصطناعي باستخدام Python وFastAPI وReact وNode.js',
      'براءة اختراع هندية منشورة (App. No. 202641046843) للتحقق الهجين من النماذج اللغوية',
      'منصات عملاء حية وأتمتة n8n/Make وأنظمة قواعد بيانات SQL مؤسسية',
    ],
    exploreCta: 'استكشف أبرز المشاريع',
    resumeCta: 'السيرة الذاتية PDF',
    role: 'مهندس ذكاء اصطناعي ومطور Full-Stack',
    metrics: [
      "معدل البكالوريوس CSE '26",
      'مقاطعة مُنمذجة بالذكاء الفضائي',
      'أدوار قيادية وصناعية',
      'شهادات موثقة وبراءة اختراع',
    ],
    marqueeItems: [
      'البنية التحتية للذكاء الاصطناعي',
      'الهندسة الشاملة Full-Stack',
      'التحقيق الجنائي للمستندات',
      'أتمتة سير العمل',
      'التحقق الهجين من LLM',
      'أنظمة SQL المؤسسية',
      'مسارات الرؤية الحاسوبية',
    ],
  },
  projects: {
    eyebrow: '01 / أعمال هندسية مختارة',
    heading: 'أبرز المشاريع.',
    subtitle:
      'منصات ذكاء اصطناعي جاهزة للإنتاج، وأدوات تدقيق جنائي للمستندات، وتطبيقات ويب شاملة من الفكرة حتى الإطلاق.',
    noteTop: 'انقر على أي بطاقة',
    noteBottom: 'لاستعراض البنية التقنية',
    filterAriaLabel: 'تصفية المشاريع حسب التخصص',
    categories: {
      All: 'الكل',
      'AI & Forensics': 'ذكاء وتدقيق جنائي',
      'Full-Stack': 'تطوير شامل',
      'AI & ML': 'ذكاء وتعلم آلي',
      'Computer Vision': 'رؤية حاسوبية',
    },
    minReadSuffix: 'دقائق قراءة',
    inspectCta: 'استعراض دراسة الحالة',
    openLiveCta: 'فتح التطبيق الحي',
    viewSourceCta: 'عرض الكود المصدري',
    inDevelopment: 'قيد التطوير',
    statusBadges: {
      'IN DEVELOPMENT': 'قيد التطوير',
      'LIVE CLIENT DEPLOYMENT': 'نشر حي لعميل',
      'LIVE DEPLOYMENT': 'منشور ويعمل',
    },
    modal: {
      caseStudy: 'دراسة حالة',
      systemArchitecture: 'معمارية النظام',
      stage: 'المرحلة',
      keyOutcomes: 'أبرز النتائج الهندسية',
      techStack: 'التقنيات المستخدمة',
      openLiveDemo: 'فتح العرض الحي',
      sourceOnGithub: 'الكود على GitHub',
      requestPrivateDemo: 'طلب عرض خاص',
      closeDossier: 'إغلاق ملف المشروع',
    },
    items: {
      verivault: {
        subtitle: 'منصة التدقيق الجنائي للمستندات المالية',
        summary:
          'وحدة تحقق جنائي للمستندات مصممة لكشف التلاعب بملفات PDF وشذوذ البيانات الوصفية وتناقضات الحسابات المالية.',
        architecture:
          'مبنية على محرك معالجة جنائية بـ Python وFastAPI مع لوحة تدقيق بـ React، تجمع فحص PyMuPDF وخرائط NumPy ELA ومطابقة عشرية دقيقة.',
        highlights: [
          'تجمع فحص بيانات PyMuPDF وخرائط NumPy Error Level Analysis والمطابقة العشرية الدقيقة.',
          'ترصد آثار برامج التعديل المشبوهة وتبديل الخطوط وتضارب سجل التعديلات.',
          'تتحقق بدقة من العمليات الحسابية عبر الفواتير وكشوف الحسابات.',
        ],
        pipelineSteps: [
          {
            title: 'تدقيق البيانات الوصفية والبنية',
            detail:
              'يحلل PyMuPDF شجرة كائنات PDF والمراجعات والخطوط لكشف التعديل بعد التصدير.',
          },
          {
            title: 'تحليل مستوى الخطأ بـ NumPy',
            detail:
              'إعادة ضغط ومقارنة مناطق المستند بمصفوفات NumPy لإبراز المناطق المعدلة بالبكسل.',
          },
          {
            title: 'المطابقة المالية العشرية',
            detail:
              'تحقق حسابي دقيق من بنود الفواتير والضرائب والإجمالي لكشف التلاعب الرقمي الصامت.',
          },
        ],
      },
      'skyray-holidays': {
        subtitle: 'منصة ويب لحجوزات السفر والعطلات',
        summary:
          'موقع إنتاجي متكامل لعميل سفر تجاري يضم باقات سياحية مخصصة وتصفح برامج الرحلات وطلبات الحجز المباشرة.',
        architecture:
          'تم تطويره بـ React وJavaScript الحديث وTailwind CSS لأداء سريع على الجوال وسطح المكتب مع نشر عبر Vercel.',
        highlights: [
          'تجربة ويب متجاوبة تركز على التحويل ومنشورة لعمليات عميل تجاري فعلي.',
          'تصفح تفاعلي لبرامج الرحلات والباقات السياحية المختارة.',
          'مسارات استفسار مباشرة لسرعة استجابة العملاء وإتمام الحجوزات.',
        ],
      },
      'water-quality-forecast': {
        subtitle: 'ذكاء بيئي عبر الأقمار الصناعية',
        summary:
          'منصة ذكاء اصطناعي تتنبأ بمستويات الكلوروفيل ومخاطر المياه في جميع مقاطعات تاميل نادو الـ 38 باستخدام صور Google Earth Engine.',
        architecture:
          'تدمج نماذج Prophet وARIMA وLSTM بـ Python مع واجهة Node.js وExpress ولوحات Chart.js ونشر عبر Docker.',
        highlights: [
          'تستوعب مؤشرات فضائية متعددة الفترات عبر 38 مقاطعة بواسطة Google Earth Engine.',
          'تمزج النماذج الإحصائية (ARIMA, Prophet) والتسلسلية (LSTM) لتنبؤات موسمية دقيقة.',
          'منشورة كخدمة ويب جاهزة للإنتاج مع خرائط مخاطر على مستوى المقاطعات.',
        ],
      },
      'traffic-density-analyzer': {
        subtitle: 'رؤية حاسوبية في الوقت الفعلي',
        summary:
          'نظام ذكي لمراقبة المرور الحضري يقدّر الازدحام وكثافة المركبات لحظياً باستخدام YOLOv8 عبر تطبيق Python Flask.',
        architecture:
          'يعالج بث الطرق الحي والمسجل عبر نماذج YOLOv8 لإحصاء المركبات في كل إطار وعرض مؤشرات الازدحام في لوحة خفيفة.',
        highlights: [
          'كشف متعدد الفئات للمركبات في كل إطار بواسطة YOLOv8.',
          'يحسب عتبات كثافة منظمة لمراقبة التقاطعات وتحليل التدفق.',
          'يعمل عبر خادم Flask معياري مصمم لفحص منخفض التأخير.',
        ],
      },
    },
  },
  about: {
    eyebrow: '02 / منهجية الهندسة',
    headingStart: 'كيف أبني',
    headingHighlight: 'أنظمة حقيقية.',
    bio: 'من المشاركة في تأسيس Vyntrix Technologies وقيادة قسم الذكاء الاصطناعي في Kutty Pixel Inc.، إلى تسليم مواقع إنتاجية مثل SkyRay Holidays وتحسين قواعد SQL المؤسسية في TNPL، أركز على برمجيات واضحة وسريعة وقابلة للصيانة تحت الضغط الفعلي.',
    pillarBadge: 'ركيزة',
    pillars: [
      {
        title: 'معمارية Full-Stack',
        detail:
          'تصميم تطبيقات ويب وواجهات برمجية ومنصات قابلة للصيانة من قاعدة البيانات حتى الواجهة.',
      },
      {
        title: 'تدفقات الأتمتة',
        detail:
          'تنظيم المسارات التشغيلية باستخدام n8n وMake وخدمات Python مخصصة.',
      },
      {
        title: 'بنية الذكاء الاصطناعي',
        detail:
          'تحويل النماذج البحثية إلى خدمات حاوية موثوقة وجاهزة للنشر الإنتاجي.',
      },
      {
        title: 'القيادة التقنية',
        detail:
          'قيادة هندسة الذكاء الاصطناعي في الشركات الناشئة وإرشاد الطلاب في الهاكاثونات والأندية.',
      },
    ],
  },
  experience: {
    eyebrow: '03 / المسيرة والقيادة',
    heading: 'سجل الخبرات.',
    educationEyebrow: 'الأساس الأكاديمي',
    educationHeading: 'التعليم',
    roles: {
      'vyntrix-technologies': {
        role: 'مؤسس مشارك ومهندس أنظمة ذكاء اصطناعي',
        mode: 'مؤسس مشارك',
        period: '2026 – الحاضر',
        summary:
          'بناء منصات ذكاء اصطناعي لكشف الاحتيال المالي والتدقيق الجنائي للمستندات باستخدام الرؤية الحاسوبية والمعمارية الحديثة.',
        deliverables: [
          'تصميم معمارية VeriVault لكشف التلاعب بملفات PDF وتحليل ELA والمطابقة المالية.',
          'تطوير مسارات Python وFastAPI وReact للتحقق الجنائي عالي الدقة.',
          'قيادة استراتيجية المنتج وتصميم أنظمة الذكاء الاصطناعي والتنفيذ الهندسي.',
        ],
      },
      kuttypixel: {
        role: 'قائد قسم الذكاء الاصطناعي – تدريب',
        mode: 'عن بُعد',
        period: 'سبتمبر 2025 – 2026',
        summary:
          'قيادة قسم الذكاء الاصطناعي في شركة ناشئة وتصميم البنية التحتية الأساسية ومسارات الأتمتة الجاهزة للإطلاق.',
        deliverables: [
          'تصميم مسارات خدمات ذكاء اصطناعي معيارية قابلة للنشر الموثوق.',
          'إنشاء أتمتة متكاملة تربط واجهات الاستدلال والبيانات عبر n8n وMake.',
          'وضع معايير الهندسة والتوجيه التقني لقسم الذكاء الاصطناعي.',
        ],
      },
      'blue-screen-club': {
        role: 'المستشار الرئيسي – دوام جزئي',
        mode: 'هجين',
        period: 'سبتمبر 2025 – 2026',
        summary:
          'تقديم الإرشاد التقني والتوجيه الاستراتيجي لمبادرات البرمجة الطلابية وورش العمل ومسابقات الهندسة.',
        deliverables: [
          'إرشاد فرق الطلاب في معمارية Full-Stack وسير عمل Git وتسليم المشاريع.',
          'تشكيل خرائط الطريق التقنية وبرامج الاستعداد للهاكاثونات.',
          'مراجعة مشاريع الطلاب لضمان جودة الهندسة واستقرار النشر.',
        ],
      },
      tnpl: {
        role: 'متدرب تقني في تقنية المعلومات',
        mode: 'حضوري',
        period: 'ديسمبر 2024 – يناير 2025',
        summary:
          'إدارة وتحسين قواعد بيانات SQL التي تدعم أنظمة ERP المؤسسية الحيوية للعمليات الصناعية.',
        deliverables: [
          'تحسين وصيانة مخططات SQL العلائقية لأنظمة ERP الأساسية.',
          'تعزيز اتساق البيانات وموثوقية التقارير التشغيلية الداخلية.',
          'دعم ترقيات البنية التحتية لتقنية المعلومات بالتعاون مع المهندسين الأقدم.',
        ],
      },
    },
    education: {
      hits: {
        degree: 'بكالوريوس – علوم وهندسة الحاسب',
        metricLabel: 'المعدل',
        metricValue: '8.5 / 10 (متخرج)',
      },
      'raj-matric': {
        degree: 'التعليم الثانوي العالي',
        metricLabel: 'الدرجة',
        metricValue: '79.8%',
      },
    },
  },
  skills: {
    eyebrow: '04 / القدرات والتقنيات',
    heading: 'مجموعة الأدوات التقنية.',
    subtitle:
      'تقنيات عملية أعتمد عليها في خدمات الخلفية وبيئات Linux وأتمتة سير العمل وتطوير الذكاء الاصطناعي.',
    marqueeCountLabel: 'كفاءة تقنية',
    marqueeHint: 'مرر للإيقاف المؤقت أو انقر على أي مهارة للتصفية',
    marqueePausedHint: 'متوقف مؤقتاً — انقر على أي مهارة للتصفية أدناه',
    pause: 'إيقاف',
    resume: 'استئناف',
    filterAriaLabel: 'تصفية المهارات حسب الفئة',
    tabs: {
      All: 'الكل',
      'Languages & Frameworks': 'اللغات والأطر',
      'Tools & Environments': 'الأدوات والبيئات',
      'AI & Agentic Development': 'الذكاء والوكلاء',
      'Practices & Leadership': 'القيادة',
    },
    sheetLabel: 'بطاقة',
    toolsUnit: 'أدوات',
    groups: {
      'Languages & Frameworks': {
        title: 'اللغات وأطر العمل',
        description:
          'اللغات الأساسية وأطر الويب المستخدمة في خدمات الخلفية وواجهات المستخدم.',
      },
      'Tools & Environments': {
        title: 'الأدوات وبيئات التشغيل',
        description:
          'البنية التحتية وأنظمة التشغيل والتحكم بالإصدارات ومحركات الأتمتة.',
      },
      'AI & Agentic Development': {
        title: 'الذكاء الاصطناعي والوكلاء',
        description:
          'منظومات النماذج ودفاتر التجارب وأدوات الهندسة الوكيلة لتسريع تطوير الذكاء الاصطناعي.',
      },
      'Practices & Leadership': {
        title: 'الممارسات والقيادة',
        description:
          'انضباط التسليم والإرشاد التقني وعادات العمل الجماعي الفعال.',
      },
    },
  },
  github: {
    eyebrow: 'إيقاع المساهمات المباشر',
    heading: 'نشاط مساهمات GITHUB.',
    subtitle:
      'وتيرة المساهمات المتزامنة مباشرة من GitHub — مرر فوق أي مربع لعرض عدد المساهمات اليومية.',
    last12m: 'آخر 12 شهراً',
    contributionsLast12m: '{{count}} مساهمة خلال آخر 12 شهراً',
    contributionsYear: '{{count}} مساهمة في عام {{year}}',
    less: 'أقل',
    more: 'أكثر',
    errorMessage:
      'بيانات مساهمات GitHub غير متاحة مؤقتاً — يمكنك استعراض أحدث التحديثات مباشرة على GitHub.',
  },
  credentials: {
    eyebrow: '05 / إثباتات موثقة',
    heading: 'الشهادات وبراءة الاختراع.',
    noteTop: 'تصفح جميع',
    noteBottom: 'البطاقات السبع.',
    filterAriaLabel: 'تصفية بطاقات الشهادات',
    categories: {
      All: 'الكل',
      'AI & Cloud': 'الذكاء والسحابة',
      'Code & SQL': 'البرمجة وSQL',
      'Security & Events': 'الأمن والفعاليات',
    },
    backTop: 'البطاقة',
    backBottom: 'السابقة',
    nextTop: 'الشهادة',
    nextBottom: 'التالية',
    prevShort: 'السابق',
    nextShort: 'التالي',
    pauseDeck: 'إيقاف العرض',
    resumeDeck: 'استئناف العرض',
    patentArchitecture: 'معمارية البراءة',
    ipIndiaSearch: 'بحث IP INDIA',
    verifyCredential: 'التحقق من الشهادة',
    dossier: {
      filingAuthority: 'جهة التسجيل',
      copyAppNo: 'نسخ رقم الطلب',
      copied: 'تم النسخ',
      technicalAbstract: 'الملخص التقني',
      hybridArchitecture: 'معمارية التحقق الهجينة',
      step: 'الخطوة',
      verifyHintPrefix: 'انسخ رقم الطلب',
      verifyHintSuffix: 'وأدخله في بوابة البحث العامة الرسمية لمكتب IP India.',
      verifyPortalLabel: 'فتح بوابة بحث براءات IP INDIA',
      closeDossier: 'إغلاق ملف البراءة',
    },
    items: {
      'indian-patent-202641046843': {
        category: 'براءة اختراع منشورة',
        title: 'طلب براءة اختراع هندية رقم 202641046843',
        description:
          'مخترع لبراءة اختراع هندية منشورة للاستدلال الهجين للنماذج اللغوية المحلية والتحقق اللحظي من الاستشهادات عبر الويب (Intelligen AI).',
      },
      'intellithon-2025': {
        category: 'مسابقة',
        title: 'Intellithon 2025 — المركز الثاني',
        description:
          'المركز الثاني في هاكاثون تنافسي لمدة 24 ساعة في الذكاء الاصطناعي وهندسة البرمجيات بجامعة هندوستان.',
      },
      'azure-ai': {
        category: 'السحابة والذكاء',
        title: 'شهادة Microsoft: أساسيات Azure AI (AICTE)',
        description:
          'معرفة موثقة في تعلم الآلة والرؤية الحاسوبية ومعالجة اللغات الطبيعية والذكاء الاصطناعي المسؤول على Microsoft Azure.',
      },
      'cybersecurity-aicte': {
        category: 'الأمن السيبراني',
        title: 'تدريب الأمن السيبراني (AICTE)',
        description:
          'إتمام تدريب منظم في تحصين الأنظمة والوعي بالتهديدات وممارسات الهندسة الآمنة.',
      },
      'sql-advanced': {
        category: 'قواعد البيانات',
        title: 'SQL (متقدم)',
        description:
          'إتقان تحسين استعلامات SQL المتقدمة ودوال النوافذ ونمذجة المخططات التحليلية على HackerRank.',
      },
      'guvi-python': {
        category: 'البرمجة',
        title: 'شهادة Python',
        description:
          'كفاءة معتمدة في برمجة Python والمنطق المعياري وحل الخوارزميات للخلفية وتعلم الآلة.',
      },
      'guvi-html-css': {
        category: 'الويب',
        title: 'شهادة HTML وCSS',
        description:
          'إتقان موثق لهيكل HTML الدلالي وتخطيطات CSS المتجاوبة وأساسيات الويب المتاحة.',
      },
    },
  },
  contact: {
    eyebrow: '06 / تواصل مباشر',
    heading: 'لنتحدث عمّا تبنيه تالياً.',
    subtitle:
      'هل توظف لمهندس ذكاء اصطناعي أو مطور Full-Stack؟ أو ترغب في بناء منصة ويب أو ذكاء اصطناعي مخصصة؟ أرسل رسالة وسأرد سريعاً.',
    nameLabel: 'الاسم',
    emailLabel: 'البريد الإلكتروني',
    topicLabel: 'الموضوع (اختياري)',
    topicPlaceholder: 'وظيفة Full-Stack أو بنية ذكاء اصطناعي أو تعاون',
    messageLabel: 'الرسالة',
    messagePlaceholder: 'أخبرني عن الفريق أو المشروع أو الدور الذي تفكر فيه...',
    sendButton: 'إرسال الرسالة',
    sendingButton: 'جارٍ الإرسال...',
    deliveredTitle: 'تم استلام الرسالة.',
    deliveredThanks: 'شكراً لك،',
    deliveredViaEmail: 'وتم تحويلها مباشرة إلى بريدي الوارد',
    deliveredViaInbox: 'في قائمة الاستفسارات المباشرة',
    deliveredOutro: 'سأتواصل معك قريباً.',
    sendAnother: 'إرسال رسالة أخرى',
    openMailCopy: 'فتح نسخة في تطبيق البريد أيضاً ↗',
    chatTop: 'دعنا نجري',
    chatBottom: 'محادثة سريعة',
    chatDesc:
      'تفضل التواصل المباشر؟ انسخ بريدي الإلكتروني أو تصفح حسابات GitHub وLinkedIn والسيرة الذاتية.',
    copy: 'نسخ',
    copied: 'تم النسخ',
    downloadResume: 'تحميل السيرة الذاتية PDF',
    demoRequestSuffix: 'عرض خاص وجولة معمارية',
  },
  footer: {
    focus: 'البنية التحتية للذكاء الاصطناعي والأتمتة',
    email: 'البريد',
    github: 'GITHUB',
    linkedin: 'LINKEDIN',
    copyrightSuffix: 'بُني بدقة وإتقان.',
    top: 'الأعلى',
    backToTopAria: 'العودة إلى الأعلى',
  },
};

export const zh: PortfolioTranslations = {
  nav: {
    subtitle: 'AI 工程师与全栈开发',
    links: {
      projects: '项目',
      about: '关于',
      experience: '经历',
      skills: '技能',
      credentials: '认证',
    },
    ctaPrefix: '一起',
    ctaVerbs: ['交流', '构建', '交付'],
    ctaSuffix: '',
    mobileCta: '一起交流合作',
    languageButtonLabel: '切换语言',
    languageMenuLabel: '选择作品集语言',
    openMenu: '打开导航菜单',
    closeMenu: '关闭导航菜单',
  },
  hero: {
    degreeTag: "计算机工程学士 '26",
    patentTag: '已公开专利发明人',
    location: '印度泰米尔纳德邦',
    availability: '开放工作与合作机会',
    headlineStart: '构建可扩展的',
    headlineAccent: '软件',
    headlineEnd: '与应用型 AI 系统。',
    intro:
      '计算机科学毕业生与 AI 系统架构师，专注于打造生产级全栈架构、混合大语言模型流水线，以及经得起真实负载考验的自动化工作流。',
    checklist: [
      '使用 Python、FastAPI、React 和 Node.js 构建全栈 Web 应用与 AI 平台',
      '已公开印度专利（App. No. 202641046843），用于混合 LLM 实时核验',
      '线上商业客户平台、n8n/Make 工作流自动化与企业级 SQL 系统',
    ],
    exploreCta: '探索精选项目',
    resumeCta: '简历 PDF',
    role: 'AI 工程师 & 全栈开发工程师',
    metrics: [
      "B.Tech CSE '26 绩点",
      '卫星 AI 建模覆盖地区',
      '技术领导与行业岗位',
      '权威认证与发明专利',
    ],
    marqueeItems: [
      'AI 基础设施',
      '全栈软件工程',
      '文档取证分析',
      '自动化工作流',
      '混合 LLM 核验',
      '企业级 SQL 系统',
      '计算机视觉流水线',
    ],
  },
  projects: {
    eyebrow: '01 / 精选工程作品',
    heading: '核心项目。',
    subtitle:
      '面向生产环境的 AI 平台、文档取证审计工具，以及端到端交付的线上全栈 Web 应用。',
    noteTop: '点击任意卡片',
    noteBottom: '查看技术架构',
    filterAriaLabel: '按领域筛选项目',
    categories: {
      All: '全部',
      'AI & Forensics': 'AI 与取证',
      'Full-Stack': '全栈开发',
      'AI & ML': 'AI 与机器学习',
      'Computer Vision': '计算机视觉',
    },
    minReadSuffix: '分钟阅读',
    inspectCta: '查看案例详情',
    openLiveCta: '访问线上应用',
    viewSourceCta: '查看源码',
    inDevelopment: '开发中',
    statusBadges: {
      'IN DEVELOPMENT': '开发中',
      'LIVE CLIENT DEPLOYMENT': '客户线上运行',
      'LIVE DEPLOYMENT': '线上部署',
    },
    modal: {
      caseStudy: '项目案例',
      systemArchitecture: '系统架构',
      stage: '阶段',
      keyOutcomes: '核心工程成果',
      techStack: '技术栈',
      openLiveDemo: '打开在线演示',
      sourceOnGithub: 'GITHUB 源码',
      requestPrivateDemo: '申请私密演示',
      closeDossier: '关闭项目详情',
    },
    items: {
      verivault: {
        subtitle: '金融文档取证审计平台',
        summary:
          '用于检测 PDF 篡改、编辑软件元数据异常及财务算术偏差的文档取证核验控制台。',
        architecture:
          '基于 Python 与 FastAPI 取证引擎搭配 React 审计看板，结合 PyMuPDF 结构解析、NumPy 误差级别分析热图与精确十进制核对。',
        highlights: [
          '融合 PyMuPDF 元数据检测、NumPy 误差级别分析（ELA）热图与精确十进制对账。',
          '标记可疑 PDF 生成器轨迹、字体替换及修订历史异常。',
          '对发票与对账单明细、税费和总计执行精确财务算术校验。',
        ],
        pipelineSteps: [
          {
            title: '元数据与结构审计',
            detail:
              'PyMuPDF 解析 PDF 对象树、增量修订和字体替换，揭示导出后的二次编辑痕迹。',
          },
          {
            title: 'NumPy 误差级别分析',
            detail:
              '通过重压缩与 NumPy 数组差分定位拼接或被篡改的像素区域。',
          },
          {
            title: '财务十进制精确对账',
            detail:
              '精确校验发票明细、税额与总计，自动识别隐蔽的数字篡改。',
          },
        ],
      },
      'skyray-holidays': {
        subtitle: '旅游与度假预订 Web 平台',
        summary:
          '为商业旅游客户打造的端到端生产官网，包含定制旅游套餐、交互式行程浏览与直接预订咨询。',
        architecture:
          '采用 React、现代 JavaScript 和 Tailwind CSS 构建极速移动端与桌面端体验，并部署于 Vercel。',
        highlights: [
          '面向商业客户运营的响应式、高转化率旅游网站。',
          '为度假旅客量身定制的交互式行程与精选套餐浏览体验。',
          '高效线索收集与直连咨询流程，加快客户响应速度。',
        ],
      },
      'water-quality-forecast': {
        subtitle: '卫星环境智能预测',
        summary:
          '利用 Google Earth Engine 卫星影像，对泰米尔纳德邦全部 38 个地区进行叶绿素-a 与水环境风险预测的集成 AI 平台。',
        architecture:
          '在 Python 中结合 Prophet、ARIMA 与 LSTM 预测流水线，配合 Node.js/Express API、Chart.js 仪表盘与 Docker 部署。',
        highlights: [
          '通过 Google Earth Engine 处理覆盖 38 个地区的多时相卫星遥感指数。',
          '融合统计模型（ARIMA、Prophet）与序列模型（LSTM）提升季节性预测稳健性。',
          '以生产级 Web 服务上线，提供分区域风险可视化。',
        ],
      },
      'traffic-density-analyzer': {
        subtitle: '实时计算机视觉分析',
        summary:
          '基于 YOLOv8 目标检测与 Python Flask 构建的城市交通监控系统，实时估算道路拥堵与车辆密度。',
        architecture:
          '通过 YOLOv8 推理处理实时与录制道路视频，按帧统计车辆数量并在轻量级控制台展示拥堵指标。',
        highlights: [
          'YOLOv8 驱动的逐帧多类别车辆目标检测。',
          '计算结构化交通密度阈值，支持路口监测与车流分析。',
          '采用模块化 Flask 后端，实现低延迟实时巡检。',
        ],
      },
    },
  },
  about: {
    eyebrow: '02 / 工程理念',
    headingStart: '如何打造',
    headingHighlight: '可靠系统。',
    bio: '从联合创立 Vyntrix Technologies、在 Kutty Pixel Inc. 领导早期 AI 部门，到交付 SkyRay Holidays 商业官网及在 TNPL 优化企业级 SQL 数据库，我始终专注于构建清晰、高效且易于维护的真实系统。',
    pillarBadge: '支柱',
    pillars: [
      {
        title: '全栈系统架构',
        detail: '从数据库到前端界面，设计高可维护性的 Web 应用、API 与客户平台。',
      },
      {
        title: '工作流自动化',
        detail: '使用 n8n、Make 与自定义 Python 服务编排高效业务流水线。',
      },
      {
        title: 'AI 基础设施',
        detail: '将研究模型转化为容器化、稳定可靠的生产级部署服务。',
      },
      {
        title: '技术领导力',
        detail: '带领早期 AI 工程团队，并在黑客松与技术社团中指导学生开发者。',
      },
    ],
  },
  experience: {
    eyebrow: '03 / 职业与领导经历',
    heading: '工作履历。',
    educationEyebrow: '学术背景',
    educationHeading: '教育经历',
    roles: {
      'vyntrix-technologies': {
        role: '联合创始人 & AI 系统架构师',
        mode: '联合创始人',
        period: '2026 – 至今',
        summary:
          '结合计算机视觉、元数据检测与现代全栈架构，构建 AI 金融反欺诈与文档取证平台。',
        deliverables: [
          '主导 VeriVault 架构设计，实现自动 PDF 篡改检测、ELA 热图与财务对账。',
          '打造 Python、FastAPI 与 React 高精度取证核验流水线。',
          '从零统筹产品战略、核心 AI 系统设计与工程落地。',
        ],
      },
      kuttypixel: {
        role: 'AI 部门负责人 – 实习',
        mode: '远程',
        period: '2025年9月 – 2026',
        summary:
          '在早期初创公司领导 AI 部门，架构核心 AI 基础设施、自动化工作流与可上线系统。',
        deliverables: [
          '设计模块化 AI 服务流水线，保障初创产品稳定交付。',
          '通过 n8n 与 Make 构建跨工具自动化工作流，打通推理 API 与业务数据。',
          '制定 AI 部门的工程规范与技术演进方向。',
        ],
      },
      'blue-screen-club': {
        role: '首席技术顾问 – 兼职',
        mode: '混合',
        period: '2025年9月 – 2026',
        summary:
          '为学生编程社团、技术工作坊及工程竞赛提供技术指导与战略规划。',
        deliverables: [
          '指导学生团队掌握全栈架构、Git 协作流与项目交付规范。',
          '制定技术学习路线图与黑客松备赛计划。',
          '评审学生项目代码，提升工程质量与部署稳定性。',
        ],
      },
      tnpl: {
        role: 'IT 技术实习生',
        mode: '现场',
        period: '2024年12月 – 2025年1月',
        summary:
          '管理并优化支撑核心企业 ERP 系统的 SQL 数据库，提升工业运营数据可靠性。',
        deliverables: [
          '调优并维护支撑关键 ERP 业务的关系型 SQL 模式。',
          '提升内部报表的数据一致性与运行稳定性。',
          '协助资深系统工程师推进企业级 IT 基础设施升级。',
        ],
      },
    },
    education: {
      hits: {
        degree: 'B.Tech – 计算机科学与工程',
        metricLabel: 'CGPA',
        metricValue: '8.5 / 10（已毕业）',
      },
      'raj-matric': {
        degree: '高中教育',
        metricLabel: '成绩',
        metricValue: '79.8%',
      },
    },
  },
  skills: {
    eyebrow: '04 / 技术能力栈',
    heading: '技术工具箱。',
    subtitle:
      '我在后端服务、Linux 环境、工作流自动化与 AI 开发中深度实践的实用技术栈。',
    marqueeCountLabel: '项核心技术能力',
    marqueeHint: '悬停暂停，或点击任意技能快速筛选',
    marqueePausedHint: '已暂停 — 点击任意技能即可筛选下方列表',
    pause: '暂停',
    resume: '继续',
    filterAriaLabel: '按分类筛选技能',
    tabs: {
      All: '全部',
      'Languages & Frameworks': '语言与框架',
      'Tools & Environments': '工具与运维',
      'AI & Agentic Development': 'AI 与智能体',
      'Practices & Leadership': '工程与领导力',
    },
    sheetLabel: '清单',
    toolsUnit: '项工具',
    groups: {
      'Languages & Frameworks': {
        title: '编程语言与框架',
        description: '贯穿后端服务与前端用户界面的核心语言与 Web 框架。',
      },
      'Tools & Environments': {
        title: '工具与运行环境',
        description: '基础设施、Linux 操作系统、版本控制与自动化工作流引擎。',
      },
      'AI & Agentic Development': {
        title: 'AI 与智能体开发',
        description: '用于高速 AI 迭代的模型生态、实验环境与智能体工程工具。',
      },
      'Practices & Leadership': {
        title: '工程实践与领导力',
        description: '敏捷交付纪律、技术指导以及高效团队协作习惯。',
      },
    },
  },
  github: {
    eyebrow: '实时提交节律',
    heading: 'GITHUB 贡献热力图。',
    subtitle:
      '实时同步自 GitHub 的代码提交记录 — 悬停任意方格查看每日贡献次数或切换年份。',
    last12m: '近12个月',
    contributionsLast12m: '过去 12 个月共 {{count}} 次贡献',
    contributionsYear: '{{year}} 年共 {{count}} 次贡献',
    less: '较少',
    more: '较多',
    errorMessage:
      '实时 GitHub 贡献数据暂不可用 — 请直接访问 GitHub 查看最新提交。',
  },
  credentials: {
    eyebrow: '05 / 权威资质证明',
    heading: '认证与专利。',
    noteTop: '翻阅全部',
    noteBottom: '7 项认证卡片。',
    filterAriaLabel: '筛选资质卡片',
    categories: {
      All: '全部',
      'AI & Cloud': 'AI 与云计算',
      'Code & SQL': '编程与 SQL',
      'Security & Events': '安全与竞赛',
    },
    backTop: '上一张',
    backBottom: '卡片',
    nextTop: '下一项',
    nextBottom: '资质',
    prevShort: '上一张',
    nextShort: '下一张',
    pauseDeck: '暂停轮播',
    resumeDeck: '继续轮播',
    patentArchitecture: '专利架构详情',
    ipIndiaSearch: 'IP INDIA 查询',
    verifyCredential: '核验证书',
    dossier: {
      filingAuthority: '受理机构',
      copyAppNo: '复制申请号',
      copied: '已复制',
      technicalAbstract: '技术摘要',
      hybridArchitecture: '混合核验系统架构',
      step: '步骤',
      verifyHintPrefix: '复制专利申请号',
      verifyHintSuffix: '并在印度知识产权局（IP India）官方公开检索门户中查询。',
      verifyPortalLabel: '打开 IP INDIA 专利检索',
      closeDossier: '关闭专利档案',
    },
    items: {
      'indian-patent-202641046843': {
        category: '已公开专利',
        title: '印度专利申请号 202641046843',
        description:
          '混合本地大语言模型推理与实时网页引用核验（Intelligen AI 框架）已公开印度专利发明人。',
      },
      'intellithon-2025': {
        category: '技术竞赛',
        title: 'Intellithon 2025 — 亚军',
        description:
          '在印度斯坦大学 24 小时 AI 与软件工程黑客松中高压冲刺交付并荣获亚军。',
      },
      'azure-ai': {
        category: '云与 AI',
        title: '微软认证：Azure AI Fundamentals (AICTE)',
        description:
          '通过 Microsoft Azure 机器学习、计算机视觉、自然语言处理与负责任 AI 架构认证。',
      },
      'cybersecurity-aicte': {
        category: '网络安全',
        title: '网络安全实习认证 (AICTE)',
        description:
          '完成系统加固、威胁识别与安全工程实践等结构化 AICTE 网络安全培训。',
      },
      'sql-advanced': {
        category: '数据库',
        title: 'SQL（高级认证）',
        description:
          '在 HackerRank 通过高级关系型查询优化、窗口函数与分析型数据库建模评估。',
      },
      'guvi-python': {
        category: '编程语言',
        title: 'Python 认证',
        description:
          '具备用于后端与机器学习流水线的 Python 脚本编写、模块化逻辑与算法求解能力。',
      },
      'guvi-html-css': {
        category: 'Web 前端',
        title: 'HTML & CSS 认证',
        description:
          '掌握语义化 HTML 结构、响应式 CSS 布局及无障碍 Web 基础规范。',
      },
    },
  },
  contact: {
    eyebrow: '06 / 直接联系',
    heading: '聊聊你正在构建的下一个项目。',
    subtitle:
      '正在招聘 AI 工程师或全栈开发岗位？或者希望合作开发定制 Web / AI 平台？在下方留言，我会尽快回复。',
    nameLabel: '您的姓名',
    emailLabel: '电子邮箱',
    topicLabel: '主题（选填）',
    topicPlaceholder: '全栈岗位、AI 基础设施或项目合作',
    messageLabel: '留言内容',
    messagePlaceholder: '告诉我您的团队、项目或岗位需求...',
    sendButton: '发送消息',
    sendingButton: '正在发送...',
    deliveredTitle: '消息已送达。',
    deliveredThanks: '感谢您，',
    deliveredViaEmail: '并已直接转发至我的收件箱',
    deliveredViaInbox: '并已录入我的直达消息队列',
    deliveredOutro: '我会尽快与您跟进。',
    sendAnother: '再发一条消息',
    openMailCopy: '同时在邮件应用中打开副本 ↗',
    chatTop: '来一场',
    chatBottom: '快速交流',
    chatDesc:
      '更喜欢直接联系？一键复制我的邮箱，或直接查看 GitHub、LinkedIn 与简历。',
    copy: '复制',
    copied: '已复制',
    downloadResume: '下载简历 PDF',
    demoRequestSuffix: '私密演示与架构讲解',
  },
  footer: {
    focus: 'AI 基础设施与自动化',
    email: '邮箱',
    github: 'GITHUB',
    linkedin: 'LINKEDIN',
    copyrightSuffix: '精益打造。',
    top: '顶部',
    backToTopAria: '返回顶部',
  },
};

export const ja: PortfolioTranslations = {
  nav: {
    subtitle: 'AIエンジニア & フルスタック',
    links: {
      projects: '実績',
      about: '概要',
      experience: '経歴',
      skills: 'スキル',
      credentials: '資格・特許',
    },
    ctaPrefix: '一緒に',
    ctaVerbs: ['話そう', '創ろう', '届けよう'],
    ctaSuffix: '',
    mobileCta: 'お気軽にご相談ください',
    languageButtonLabel: '言語を切り替え',
    languageMenuLabel: 'ポートフォリオの言語を選択',
    openMenu: 'ナビゲーションメニューを開く',
    closeMenu: 'ナビゲーションメニューを閉じる',
  },
  hero: {
    degreeTag: "情報工学学士 '26",
    patentTag: '公開特許発明者',
    location: 'インド・タミルナードゥ州',
    availability: 'お仕事・採用のご相談受付中',
    headlineStart: 'スケーラブルな',
    headlineAccent: 'ソフトウェア',
    headlineEnd: '＆ 応用AIシステムを構築。',
    intro:
      'コンピュータサイエンス卒業生およびAIシステムアーキテクト。実運用に耐えるフルスタック設計、ハイブリッドLLMパイプライン、自動化ワークフローを開発しています。',
    checklist: [
      'Python・FastAPI・React・Node.jsによるフルスタックWeb＆AIプラットフォーム',
      'ハイブリッドLLM検証に関するインド公開特許（App. No. 202641046843）',
      '商用クライアントサイト、n8n/Make業務自動化、エンタープライズSQL基盤',
    ],
    exploreCta: '主要プロジェクトを見る',
    resumeCta: '履歴書 PDF',
    role: 'AIエンジニア & フルスタック開発者',
    metrics: [
      "B.Tech CSE '26 GPA",
      '衛星AIでモデル化した地区数',
      'リーダーシップ＆実務経験',
      '認定資格＆公開特許',
    ],
    marqueeItems: [
      'AIインフラ構築',
      'フルスタック開発',
      '文書フォレンジック',
      '自動化ワークフロー',
      'ハイブリッドLLM検証',
      'エンタープライズSQL',
      'コンピュータビジョン',
    ],
  },
  projects: {
    eyebrow: '01 / 厳選エンジニアリング実績',
    heading: '主要プロジェクト。',
    subtitle:
      '本番稼働を見据えたAIプラットフォーム、文書フォレンジック監査ツール、フルスタックWebアプリケーション。',
    noteTop: 'カードをクリックして',
    noteBottom: '技術構成を見る',
    filterAriaLabel: '分野別にプロジェクトを絞り込む',
    categories: {
      All: 'すべて',
      'AI & Forensics': 'AI & フォレンジック',
      'Full-Stack': 'フルスタック',
      'AI & ML': 'AI & 機械学習',
      'Computer Vision': '画像認識',
    },
    minReadSuffix: '分で読了',
    inspectCta: '詳細ケーススタディ',
    openLiveCta: 'ライブアプリを開く',
    viewSourceCta: 'ソースを見る',
    inDevelopment: '開発中',
    statusBadges: {
      'IN DEVELOPMENT': '開発中',
      'LIVE CLIENT DEPLOYMENT': '商用稼働中',
      'LIVE DEPLOYMENT': '公開中',
    },
    modal: {
      caseStudy: 'ケーススタディ',
      systemArchitecture: 'システムアーキテクチャ',
      stage: 'ステージ',
      keyOutcomes: '主な技術的成果',
      techStack: '技術スタック',
      openLiveDemo: 'ライブデモを開く',
      sourceOnGithub: 'GITHUBでソースを見る',
      requestPrivateDemo: '限定デモを依頼する',
      closeDossier: 'プロジェクト詳細を閉じる',
    },
    items: {
      verivault: {
        subtitle: '金融文書フォレンジック監査プラットフォーム',
        summary:
          'PDF改ざん、編集ソフトのメタデータ異常、財務計算の不一致を検出するフォレンジック検証コンソール。',
        architecture:
          'PythonとFastAPIのフォレンジック解析エンジンにReact監査ダッシュボードを組み合わせ、PyMuPDF構造検査・NumPy ELAヒートマップ・精密十進照合を統合。',
        highlights: [
          'PyMuPDFメタデータ解析、NumPy誤差レベル解析（ELA）、精密十進計算照合を統合。',
          '不審なPDF生成履歴、フォント置換、改訂履歴の矛盾を自動検出。',
          '請求書や明細書の小計・税額・合計の算術整合性を厳密に検証。',
        ],
        pipelineSteps: [
          {
            title: 'メタデータ＆構造監査',
            detail:
              'PyMuPDFでPDFオブジェクト構造・改訂履歴・フォント変更を解析し、出力後の編集痕跡を特定。',
          },
          {
            title: 'NumPy 誤差レベル解析 (ELA)',
            detail:
              '文書画像を再圧縮してNumPy配列で差分抽出し、改変されたピクセル領域を可視化。',
          },
          {
            title: '財務十進照合チェック',
            detail:
              '明細・税金・合計金額を厳密に照合し、静かな数値改ざんを検出。',
          },
        ],
      },
      'skyray-holidays': {
        subtitle: '旅行＆ホリデー予約Webプラットフォーム',
        summary:
          '商用旅行クライアント向けにエンドツーエンドで構築した本番Webサイト。カスタムツアーや直接予約問い合わせに対応。',
        architecture:
          'React、モダンJavaScript、Tailwind CSSで高速なモバイル・PC表示を実現し、Vercelにデプロイ。',
        highlights: [
          '商用運用向けにライブ公開されたレスポンシブ＆コンバージョン重視の旅行サイト。',
          '旅行者向けのインタラクティブな旅程＆厳選ツアーパッケージ閲覧機能。',
          '迅速な顧客対応と成約につながる直接問い合わせ導線を構築。',
        ],
      },
      'water-quality-forecast': {
        subtitle: '衛星環境インテリジェンス',
        summary:
          'Google Earth Engineの衛星画像を用い、タミルナードゥ州全38地区のクロロフィルa濃度と水質リスクを予測するAIプラットフォーム。',
        architecture:
          'PythonのProphet・ARIMA・LSTM予測パイプラインをNode.js/Express API、Chart.js可視化、Dockerコンテナと統合。',
        highlights: [
          'Google Earth Engine経由で38地区の多時期衛星データを統合解析。',
          '統計モデル（ARIMA・Prophet）と時系列モデル（LSTM）を組み合わせ季節変動を高精度予測。',
          '地区別リスク可視化を備えた本番Webサービスとして公開稼働中。',
        ],
      },
      'traffic-density-analyzer': {
        subtitle: 'リアルタイム画像認識',
        summary:
          'YOLOv8物体検出とPython Flaskにより都市交通の渋滞度と車両密度をリアルタイム推定する監視システム。',
        architecture:
          'ライブおよび録画道路映像をYOLOv8で推論し、フレーム毎の車両台数と混雑指標を軽量Webコンソールに表示。',
        highlights: [
          'YOLOv8によるフレーム単位のマルチクラス車両検出。',
          '交差点監視や交通流分析に向けた構造化密度しきい値を算出。',
          '低遅延確認向けに設計されたモジュラーFlaskバックエンド。',
        ],
      },
    },
  },
  about: {
    eyebrow: '02 / エンジニアリング哲学',
    headingStart: '実用的な',
    headingHighlight: 'システムを設計。',
    bio: 'Vyntrix Technologiesの共同創業やKutty Pixel Inc.でのAI部門リード、SkyRay Holidaysの本番納品、TNPLでの大規模SQL最適化まで、実負荷に耐える明快で高速なソフトウェア開発に注力しています。',
    pillarBadge: '柱',
    pillars: [
      {
        title: 'フルスタック設計',
        detail:
          'DB設計からAPI、UIまで保守性の高いWebアプリとクライアント基盤を一貫設計。',
      },
      {
        title: '自動化ワークフロー',
        detail:
          'n8n・MakeとカスタムPythonサービスで運用パイプラインを自動連携。',
      },
      {
        title: 'AIインフラ基盤',
        detail:
          '研究モデルをコンテナ化し、高い信頼性で本番デプロイ可能なサービスへ昇華。',
      },
      {
        title: '技術リーダーシップ',
        detail:
          'スタートアップAI開発の主導と、ハッカソン・クラブでの学生メンタリング。',
      },
    ],
  },
  experience: {
    eyebrow: '03 / 職歴・リーダーシップ',
    heading: 'キャリアの歩み。',
    educationEyebrow: '学歴・専門基盤',
    educationHeading: '学歴',
    roles: {
      'vyntrix-technologies': {
        role: '共同創業者 & AIシステムアーキテクト',
        mode: '共同創業者',
        period: '2026 – 現在',
        summary:
          '画像認識・メタデータ解析・モダンフルスタック技術を用いたAI金融不正検知および文書フォレンジック基盤を開発。',
        deliverables: [
          'PDF改ざん検知・ELA・財務照合を担うVeriVaultの全体設計を主導。',
          'Python・FastAPI・Reactによる高精度フォレンジック検証パイプラインを構築。',
          '創業初期からプロダクト戦略・AIシステム設計・開発実行を牽引。',
        ],
      },
      kuttypixel: {
        role: 'AI部門リード – インターン',
        mode: 'リモート',
        period: '2025年9月 – 2026',
        summary:
          'アーリーステージのスタートアップでAI部門を率い、基盤インフラと自動化ワークフローを設計。',
        deliverables: [
          '安定した本番配備を実現するモジュラーAIサービス基盤を構築。',
          'n8nとMakeで推論APIと業務データを結ぶ自動化ワークフローを設計。',
          'AI部門全体のエンジニアリング基準と技術方針を策定。',
        ],
      },
      'blue-screen-club': {
        role: 'チーフアドバイザー – パートタイム',
        mode: 'ハイブリッド',
        period: '2025年9月 – 2026',
        summary:
          '学生プログラミング団体・ワークショップ・ハッカソンの技術メンタリングと戦略助言を担当。',
        deliverables: [
          '学生チームにフルスタック設計・Git運用・プロジェクト完遂を指導。',
          '技術ロードマップおよびハッカソン対策プログラムを企画。',
          '堅牢なコード品質とデプロイ安定性の観点から成果物をレビュー。',
        ],
      },
      tnpl: {
        role: 'IT技術インターン',
        mode: 'オンサイト',
        period: '2024年12月 – 2025年1月',
        summary:
          '基幹エンタープライズERPを支えるSQLデータベースを運用・最適化し、データ信頼性を向上。',
        deliverables: [
          '基幹ERPワークフローを支えるリレーショナルSQLスキーマを最適化。',
          '社内レポーティングのデータ整合性と運用信頼性を強化。',
          'シニアエンジニアと連携しエンタープライズIT基盤刷新を支援。',
        ],
      },
    },
    education: {
      hits: {
        degree: '工学学士 (B.Tech) – コンピュータサイエンス＆エンジニアリング',
        metricLabel: 'CGPA',
        metricValue: '8.5 / 10（卒業）',
      },
      'raj-matric': {
        degree: '高等学校卒業課程',
        metricLabel: '成績',
        metricValue: '79.8%',
      },
    },
  },
  skills: {
    eyebrow: '04 / 技術スタック',
    heading: 'テクニカルツールキット。',
    subtitle:
      'バックエンド開発、Linux環境、業務自動化、AIエンジニアリングで実践活用している技術一覧。',
    marqueeCountLabel: 'の技術スキル',
    marqueeHint: 'ホバーで一時停止、クリックで下のシートを絞り込み',
    marqueePausedHint: '一時停止中 — 任意のスキルをクリックして絞り込み',
    pause: '一時停止',
    resume: '再開',
    filterAriaLabel: 'カテゴリ別にスキルを絞り込む',
    tabs: {
      All: 'すべて',
      'Languages & Frameworks': '言語・FW',
      'Tools & Environments': 'ツール・基盤',
      'AI & Agentic Development': 'AI・エージェント',
      'Practices & Leadership': '開発体制',
    },
    sheetLabel: 'シート',
    toolsUnit: 'ツール',
    groups: {
      'Languages & Frameworks': {
        title: '言語＆フレームワーク',
        description:
          'バックエンドサービスとUI開発の中核となるプログラミング言語とWebフレームワーク。',
      },
      'Tools & Environments': {
        title: 'ツール＆実行環境',
        description:
          'インフラ、Linux OS、バージョン管理、ワークフロー自動化エンジン。',
      },
      'AI & Agentic Development': {
        title: 'AI＆エージェント開発',
        description:
          '高速なAI開発サイクルを支えるモデル環境・ノートブック・エージェント開発ツール。',
      },
      'Practices & Leadership': {
        title: 'プラクティス＆リーダーシップ',
        description:
          'アジャイルな開発推進、技術メンタリング、チーム協業の推進力。',
      },
    },
  },
  github: {
    eyebrow: 'リアルタイム開発リズム',
    heading: 'GITHUB コントリビューション。',
    subtitle:
      'GitHubから同期された活動ヒートマップ — マスにカーソルを合わせると日別のコントリビューション数を表示します。',
    last12m: '直近12ヶ月',
    contributionsLast12m: '直近12ヶ月で {{count}} 件のコントリビューション',
    contributionsYear: '{{year}}年に {{count}} 件のコントリビューション',
    less: '少',
    more: '多',
    errorMessage:
      'GitHub活動データを一時的に取得できません — GitHubプロフィールで最新のコミットをご確認ください。',
  },
  credentials: {
    eyebrow: '05 / 認定・特許実績',
    heading: '資格＆公開特許。',
    noteTop: '全7枚のカードを',
    noteBottom: 'めくって確認。',
    filterAriaLabel: '資格カードを絞り込む',
    categories: {
      All: 'すべて',
      'AI & Cloud': 'AI & クラウド',
      'Code & SQL': 'コード & SQL',
      'Security & Events': 'セキュリティ & 大会',
    },
    backTop: '前の',
    backBottom: 'カード',
    nextTop: '次の',
    nextBottom: '実績へ',
    prevShort: '前へ',
    nextShort: '次へ',
    pauseDeck: '自動切替を停止',
    resumeDeck: '自動切替を再開',
    patentArchitecture: '特許アーキテクチャ',
    ipIndiaSearch: 'IP INDIA 検索',
    verifyCredential: '資格を検証',
    dossier: {
      filingAuthority: '出願受理機関',
      copyAppNo: '出願番号をコピー',
      copied: 'コピー完了',
      technicalAbstract: '技術概要',
      hybridArchitecture: 'ハイブリッド検証アーキテクチャ',
      step: 'ステップ',
      verifyHintPrefix: '出願番号',
      verifyHintSuffix: 'をコピーし、IP India公式公開検索ポータルで照会できます。',
      verifyPortalLabel: 'IP INDIA 特許検索を開く',
      closeDossier: '特許詳細を閉じる',
    },
    items: {
      'indian-patent-202641046843': {
        category: '公開特許',
        title: 'インド特許出願番号 202641046843',
        description:
          'ローカルLLM推論とリアルタイムWeb引用検証を組み合わせたハイブリッド構成（Intelligen AI）の公開特許発明者。',
      },
      'intellithon-2025': {
        category: 'ハッカソン',
        title: 'Intellithon 2025 — 準優勝',
        description:
          'ヒンドゥスタン大学の24時間AI＆ソフトウェア開発ハッカソンにて準優勝を獲得。',
      },
      'azure-ai': {
        category: 'クラウド & AI',
        title: 'Microsoft認定: Azure AI Fundamentals (AICTE)',
        description:
          'Microsoft Azure上の機械学習・画像認識・自然言語処理・責任あるAIの基盤知識を認定取得。',
      },
      'cybersecurity-aicte': {
        category: 'セキュリティ',
        title: 'サイバーセキュリティ インターンシップ (AICTE)',
        description:
          'システム堅牢化、脅威分析、セキュア開発の実践的なAICTE研修を修了。',
      },
      'sql-advanced': {
        category: 'データベース',
        title: 'SQL（上級）',
        description:
          'HackerRankにて高度なクエリ最適化・ウィンドウ関数・分析スキーマ設計スキルを認定。',
      },
      'guvi-python': {
        category: 'プログラミング',
        title: 'Python 認定資格',
        description:
          'バックエンドおよびMLパイプライン向けのPython開発とアルゴリズム問題解決能力を認定。',
      },
      'guvi-html-css': {
        category: 'Web',
        title: 'HTML & CSS 認定資格',
        description:
          'セマンティックHTML、レスポンシブCSS設計、アクセシブルなWeb基礎の習熟を認定。',
      },
    },
  },
  contact: {
    eyebrow: '06 / ダイレクト連絡',
    heading: '次のプロジェクトについて話しましょう。',
    subtitle:
      'AIエンジニア・フルスタック採用やカスタムWeb/AI開発のご相談は、下のフォームからお気軽にメッセージをお送りください。',
    nameLabel: 'お名前',
    emailLabel: 'メールアドレス',
    topicLabel: '件名（任意）',
    topicPlaceholder: '採用のご相談、AIインフラ開発、プロジェクト協業など',
    messageLabel: 'メッセージ',
    messagePlaceholder: 'チームや課題、ご検討中のポジションについて教えてください...',
    sendButton: 'メッセージを送信',
    sendingButton: '送信中...',
    deliveredTitle: 'メッセージを送信しました。',
    deliveredThanks: 'ありがとうございます、',
    deliveredViaEmail: 'メール受信トレイへ直接転送されました',
    deliveredViaInbox: 'お問い合わせキューに正常に登録されました',
    deliveredOutro: '折り返し迅速にご連絡いたします。',
    sendAnother: '別のメッセージを送る',
    openMailCopy: 'メールアプリでも控えを開く ↗',
    chatTop: 'まずは気軽に',
    chatBottom: 'ひとこと相談',
    chatDesc:
      '直接連絡をご希望ですか？メールアドレスのコピー、またはGitHub・LinkedIn・履歴書をご覧ください。',
    copy: 'コピー',
    copied: 'コピー済',
    downloadResume: '履歴書 PDF をダウンロード',
    demoRequestSuffix: '限定デモ＆アーキテクチャ解説',
  },
  footer: {
    focus: 'AIインフラ＆自動化',
    email: 'メール',
    github: 'GITHUB',
    linkedin: 'LINKEDIN',
    copyrightSuffix: '細部まで精密に構築。',
    top: 'トップへ',
    backToTopAria: 'ページの先頭へ戻る',
  },
};
