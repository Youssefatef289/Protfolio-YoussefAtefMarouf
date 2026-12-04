export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface TrustedBrand {
  name: string;
  category: string;
  initials: string;
  logo: string;
  color: string;
  textColor?: string;
}

export interface ServicePillar {
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  illustrationType: "web" | "ecommerce" | "uiux" | "wordpress";
}

export interface CaseStudyItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  result: string;
  image: string;
  href: string;
}

export interface PackageItem {
  id: string;
  category: string;
  name: string;
  rating: number;
  price: string;
  oldPrice: string;
  discount: string;
  image: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
}

export interface ToolItem {
  name: string;
  iconKey: string;
}

export interface SystemPillar {
  number: string;
  category: string;
  title: string;
  description: string;
  techLine: string;
  illustration: "crm" | "saas" | "dashboard" | "bilingual";
}

export interface PricingPackage {
  id: string;
  number: string;
  name: string;
  description: string;
  duration: string;
  badge?: string;
  featured?: boolean;
  features: string[];
  prices: {
    EGP: string;
    SAR: string;
    USD: string;
  };
}

export interface ContentCardItem {
  number: string;
  title: string;
  description: string;
  image: string;
  href: string;
  ctaLabel: string;
}

export const siteContent = {
  brand: {
    name: "يوسف عاطف",
    shortName: "يوسف",
    role: "مطور واجهات أمامية",
    logoText: "YOUSSEF.",
    tagline: "بورتفوليو تطوير واجهات وتجربة مستخدم لمشاريع عربية طموحة.",
    email: "youssefmarouf289@gmail.com",
    phone: "+201505991425",
    whatsappUrl: "https://wa.me/201505991425",
    githubUrl: "https://github.com/Youssefatef289",
    linkedinUrl: "https://www.linkedin.com/in/youssef-ateef-0358b3235/",
    facebookUrl: "https://www.facebook.com/share/14T5rwc9rBk/?mibextid=wwXIfr",
    cvUrl: "/images/Youssef/Youssef Atef Maarouf  CV (1).pdf",
    heroPortrait: "/images/Youssef/Hero - Youssef.jpeg",
    aboutPhoto: "/images/Youssef/hero-1.jpeg",
  },

  ticker: {
    items: [
      "متاح لمشاريع جديدة",
      "تطوير مواقع Next.js & React",
      "متاجر إلكترونية سريعة",
      "تصميم واجهات UI/UX",
      "+20 موقع وصفحة هبوط منجزة",
    ],
  },

  header: {
    navLinks: [
      { label: "الرئيسية", href: "#hero" },
      { label: "خدماتي", href: "#services" },
      { label: "أعمالي", href: "#work" },
      { label: "آراء العملاء", href: "#testimonials" },
      { label: "عني", href: "#about" },
    ] as NavLink[],
    ctaLabel: "تواصل معي",
    ctaHref: "#packages",
  },

  hero: {
    greeting: "أهلاً، أنا",
    name: "يوسف.",
    roles: ["مطور واجهات أمامية", "مصمم UI/UX", "خبير Next.js"],
    bioBefore: "أنا",
    bioAfter:
      "— بساعد البراندات والشركات تبني مواقع سريعة، متاجر إلكترونية بتبيع، وحضور رقمي احترافي.",
    ctaLabel: "استكشف أعمالي",
    ctaHref: "#work",
    rating: "4.9",
    ratingLabel: "متوسط تقييم العملاء",
    stats: [
      { value: "+20", label: "موقع منجز" },
      { value: "+15", label: "عميل سعيد" },
      { value: "4+", label: "سنوات خبرة" },
    ] as StatItem[],
  },

  tools: {
    eyebrow: "الأدوات والتقنيات",
    headingPrefix: "بشتغل بـ",
    headingHighlight: "أدوات حديثة",
    description:
      "مجموعة التقنيات اللي بستخدمها يوميًا في بناء واجهات سريعة، متاجر إلكترونية، ولوحات تحكم قابلة للتوسع.",
    rows: [
      [
        { name: "React", iconKey: "react" },
        { name: "Next.js", iconKey: "nextjs" },
        { name: "TypeScript", iconKey: "typescript" },
        { name: "JavaScript", iconKey: "javascript" },
        { name: "Tailwind CSS", iconKey: "tailwindcss" },
        { name: "HTML5", iconKey: "html5" },
        { name: "CSS3", iconKey: "css" },
        { name: "Framer Motion", iconKey: "framer" },
        { name: "Redux Toolkit", iconKey: "redux" },
        { name: "Vite", iconKey: "vite" },
      ],
      [
        { name: "Node.js", iconKey: "nodejs" },
        { name: "REST API", iconKey: "openapi" },
        { name: "MongoDB", iconKey: "mongodb" },
        { name: "Firebase", iconKey: "firebase" },
        { name: "Supabase", iconKey: "supabase" },
        { name: "Prisma", iconKey: "prisma" },
        { name: "Git", iconKey: "git" },
        { name: "GitHub", iconKey: "github" },
        { name: "Vercel", iconKey: "vercel" },
        { name: "NPM", iconKey: "npm" },
      ],
      [
        { name: "Figma", iconKey: "figma" },
        { name: "WordPress", iconKey: "wordpress" },
        { name: "WooCommerce", iconKey: "woocommerce" },
        { name: "Google Analytics", iconKey: "ga" },
        { name: "Search Console", iconKey: "gsc" },
        { name: "Meta Business", iconKey: "meta" },
        { name: "Postman", iconKey: "postman" },
      ],
    ] as ToolItem[][],
  },

  systems: {
    eyebrow: "ما أقدمه والأنظمة التقنية",
    headingLine1: "أنظمة CRM و ERP، منصات SaaS،",
    headingLine2Prefix: "ولوحات تحكم",
    headingHighlight: "تفاعلية",
    description:
      "خبرة عملية متقدمة في بناء تطبيقات مؤسسية متكاملة وسريعة تلبي احتياجات إدارة الأعمال بدقة فائقة، مع دعم كامل للغتين العربية والإنجليزية (RTL & LTR) بأعلى معايير تجربة المستخدم.",
    items: [
      {
        number: "01",
        category: "أنظمة مؤسسية",
        title: "أنظمة CRM & ERP متكاملة",
        description:
          "تطوير واجهات إدارة العملاء والمبيعات والمخزون بتدفق عمل سلس يربط الفريق ويقلل الأخطاء اليدوية.",
        techLine: "REACT • TYPESCRIPT • أتمتة الأعمال • SQL",
        illustration: "crm",
      },
      {
        number: "02",
        category: "منصات سحابية",
        title: "منصات سحابية (SaaS)",
        description:
          "بناء تطبيقات ويب متعددة المستخدمين باشتراكات وصلاحيات دقيقة وأداء مستقر قابل للتوسع.",
        techLine: "NEXT.JS • مصادقة آمنة • اشتراكات • APIS",
        illustration: "saas",
      },
      {
        number: "03",
        category: "لوحات تحكم",
        title: "لوحات تحكم تفاعلية (Dashboards)",
        description:
          "تحويل البيانات والتقارير المعقدة إلى مؤشرات أداء واضحة وجداول سريعة تساعد في اتخاذ القرار.",
        techLine: "جداول بيانات • رسوم بيانية • مؤشرات أداء فورية",
        illustration: "dashboard",
      },
      {
        number: "04",
        category: "ثنائي اللغة",
        title: "دعم كامل للغتين (عربي وإنجليزي)",
        description:
          "تصميم وهندسة واجهات تدعم الانتقال اللحظي بين العربية RTL والإنجليزية LTR بتناسق بصري كامل.",
        techLine: "عربي RTL • إنجليزي LTR • توطين رقمي متكامل",
        illustration: "bilingual",
      },
    ] as SystemPillar[],
  },

  trustedBy: {
    eyebrow: "خبرة من السوق",
    headingLine1: "علامات تجارية",
    headingLine2Prefix: "وثقت في",
    headingName: "يوسف",
    brands: [
      {
        name: "مزارع الحفني",
        category: "تجارة إلكترونية",
        initials: "HF",
        logo: "/images/brands/mzraa-al-hfny..webp",
        color: "#FFFFFF",
        textColor: "#0D0D0D",
      },
      {
        name: "الجهيني العقارية",
        category: "تطوير عقاري",
        initials: "GJ",
        logo: "/images/brands/El-Geheny.png",
        color: "#FFFFFF",
        textColor: "#0D0D0D",
      },
      {
        name: "ليثيو للعطور",
        category: "متجر فاخر",
        initials: "LT",
        logo: "/images/brands/Leithioo logo gold.png",
        color: "#111111",
        textColor: "#FACC14",
      },
      {
        name: "لحوم المصطفى",
        category: "متجر طلبات",
        initials: "MS",
        logo: "/images/brands/لحوم المصطفى .png",
        color: "#FFFFFF",
        textColor: "#0D0D0D",
      },
      {
        name: "الأمراء العقارية",
        category: "عقارات",
        initials: "UM",
        logo: "/images/brands/الامراء.png",
        color: "#FFFFFF",
        textColor: "#0D0D0D",
      },
      {
        name: "ماسيلو",
        category: "جزارة حديثة",
        initials: "MC",
        logo: "/images/brands/macello.png",
        color: "#FFFFFF",
        textColor: "#0D0D0D",
      },
      {
        name: "إعمار للتطوير",
        category: "استثمار عقاري",
        initials: "EM",
        logo: "/images/brands/اعمار.png",
        color: "#FFFFFF",
        textColor: "#0D0D0D",
      },
      {
        name: "ميكس كيتشن",
        category: "مطابخ ومطاعم",
        initials: "MX",
        logo: "/images/brands/ميكس.png",
        color: "#FFFFFF",
        textColor: "#0D0D0D",
      },
      {
        name: "عناقيد",
        category: "استيراد وتصدير ولوجستيات",
        initials: "AN",
        logo: "/images/brands/anakeed-logo.svg",
        color: "#FFFFFF",
        textColor: "#0D0D0D",
      },
      {
        name: "Oramtec",
        category: "حلول ERP وتطوير أعمال",
        initials: "OT",
        logo: "/images/brands/oramtec-logo.webp",
        color: "#FFFFFF",
        textColor: "#0D0D0D",
      },
    ] as TrustedBrand[],
  },

  services: {
    eyebrow: "أنا بعمل إيه ؟",
    headingLine1: "ببني مواقع سريعة",
    headingLine2: "وبحول الأفكار لمنتجات حقيقية",
    headingLine3: "وبصمم تجارب مستخدم بتبيع",
    pillars: [
      {
        number: "01",
        title: "تطوير مواقع Next.js & React",
        description:
          "مواقع شركات، منصات، وصفحات هبوط مكتوبة بكود نظيف، سريعة جدًا على الموبايل، ومهيأة لمحركات البحث (SEO) من أول يوم.",
        ctaLabel: "اطلب موقعك",
        ctaHref: "#packages",
        illustrationType: "web",
      },
      {
        number: "02",
        title: "متاجر إلكترونية وطلبات واتساب",
        description:
          "متاجر متكاملة بسلة مشتريات ذكية، صفحات منتجات واضحة، وتجربة دفع سريعة أو ربط مباشر بطلبات الواتساب لزيادة المبيعات.",
        ctaLabel: "شوف أمثلة المتاجر",
        ctaHref: "#work",
        illustrationType: "ecommerce",
      },
      {
        number: "03",
        title: "تصميم واجهات UI/UX عربي (RTL)",
        description:
          "تصميم واجهات عصرية تراعي قراءة المستخدم العربي وتجربة الموبايل أولًا، مع هوية بصرية جريئة تفرق براندك عن المنافسين.",
        ctaLabel: "ابدأ مشروعك",
        ctaHref: "#packages",
        illustrationType: "uiux",
      },
      {
        number: "04",
        title: "تصميم مواقع ومتاجر WordPress",
        description:
          "بناء مواقع شركات ومدونات ومتاجر WooCommerce احترافية بلوحة تحكم سهلة الإدارة، سرعة عالية، وتخصيص كامل يناسب هويتك.",
        ctaLabel: "اطلب موقع ووردبريس",
        ctaHref: "#packages",
        illustrationType: "wordpress",
      },
    ] as ServicePillar[],
  },

  caseStudies: {
    eyebrow: "أعمال مختارة",
    headingPrefix: "نتائج حقيقية",
    headingHighlight: "لبراندات حقيقية",
    description:
      "مشاريع حقيقية تم تنفيذها وتسليمها لعملاء في مجالات العقارات، المتاجر الإلكترونية، والأغذية — بتصميم متجاوب وأداء عالي.",
    subEyebrow: "اقرأ تفاصيل المشاريع",
    items: [
      {
        id: "al-hafni-farms",
        tag: "دراسة حالة 01",
        title: "مزارع الحفني — متجر منتجات طازجة وطلبات سريعة",
        summary: "تحويل تجربة الطلب من الرسائل العشوائية لمتجر متكامل بربط واتساب فوري.",
        result: "+180% سرعة إتمام الطلب",
        image: "/images/portfolio/Al Hafni Farms.png",
        href: "https://mzraa-al-hfny.vercel.app/",
      },
      {
        id: "al-geheny",
        tag: "دراسة حالة 02",
        title: "الجهيني للتطوير العقاري — منصة عرض المشاريع ولوحة إدارة",
        summary: "موقع تعريفي ومنصة عقارية مع لوحة تحكم لمتابعة استفسارات العملاء.",
        result: "+140% استفسارات عملاء",
        image: "/images/portfolio/Al-Geheny Real Estate Development.png",
        href: "https://el-geheny.vercel.app/",
      },
      {
        id: "lithioo-perfumes",
        tag: "دراسة حالة 03",
        title: "ليثيو للعطور — واجهة متجر فاخرة وتجربة تصفح سلسة",
        summary: "تصميم متجر عطور بهوية بصرية مميزة وتجربة مستخدم مخصصة للموبايل.",
        result: "98/100 أداء الموبايل",
        image: "/images/portfolio/Lithioo Perfumes.png",
        href: "https://lithioo-for-perfumes.vercel.app/",
      },
      {
        id: "al-mustafa-meats",
        tag: "دراسة حالة 04",
        title: "لحوم المصطفى — متجر طلبات وسلة مشتريات ذكية",
        summary: "تجربة تسوق متكاملة على الموبايل مع سلة سريعة وملخص طلبات فوري عبر واتساب.",
        result: "+165% معدل إتمام الطلبات",
        image: "/images/portfolio/Al Fadi.png",
        href: "https://al-mustafa-meats.vercel.app/",
      },
      {
        id: "al-umaraa",
        tag: "دراسة حالة 05",
        title: "الأمراء للتطوير العقاري — منصة وحدات ومشاريع",
        summary: "عرض احترافي للمشاريع العقارية مع صفحات تفاصيل وتواصل مباشر مع المبيعات.",
        result: "99/100 سرعة التحميل",
        image: "/images/portfolio/Al-Umara Real Estate Development.png",
        href: "https://al-umaraa-for-development.vercel.app/",
      },
      {
        id: "macello",
        tag: "دراسة حالة 06",
        title: "ماسيلو — متجر جزارة حديثة وتجربة طلب فورية",
        summary: "واجهة عصرية لعرض المنتجات اللحومية مع تصميم يبرز جودة الصور وسهولة الاختيار.",
        result: "+130% طلبات الموبايل",
        image: "/images/portfolio/Macello Meat butcher.png",
        href: "https://macello.vercel.app/",
      },
      {
        id: "emaar-company",
        tag: "دراسة حالة 07",
        title: "إعمار للتطوير العقاري — موقع شركة وتسويق مشاريع",
        summary: "موقع تعريفي متكامل يعكس قوة البراند العقاري ويعرض المشروعات بأسلوب منظم.",
        result: "100% توافق الشاشات",
        image: "/images/portfolio/Emaar.png",
        href: "https://emaar-company.vercel.app/",
      },
    ] as CaseStudyItem[],
  },

  ctaBand: {
    headingLine1: "محتاج تكبر مشروعك،",
    headingLine2: "أو تأسس موقعك من الأول صح؟",
    description:
      "تواصل معايا مباشرة على الواتساب أو احجز باقتك المناسبة، وهنبدأ تنفيذ مشروعك بأعلى جودة وفي أسرع وقت.",
    ctaLabel: "تواصل معي",
    ctaHref: "https://wa.me/201505991425",
  },

  packages: {
    eyebrow: "اشتغل معايا",
    headingPrefix: "باقات مصممة تجيب",
    headingHighlight: "نتائج",
    countdownTitle: "عرض خاص ينتهي خلال:",
    items: [
      {
        id: "landing-page",
        category: "انطلاقة سريعة",
        name: "باقة صفحة الهبوط الاحترافية",
        rating: 5,
        price: "4,500 ج.م",
        oldPrice: "6,500 ج.م",
        discount: "خصم 30%",
        image: "/images/portfolio/Emaar.png",
        features: [
          "تصميم UI/UX مخصص لهوية براندك",
          "تطوير بـ Next.js و Tailwind CSS",
          "متوافق 100% مع الموبايل و RTL",
          "ربط مباشر بالواتساب ونموذج تواصل",
        ],
        ctaLabel: "اطلب الباقة",
        ctaHref: "https://wa.me/201505991425?text=%D8%A3%D9%87%D9%84%D8%A7%D9%8B%20%D9%8A%D9%88%D8%B3%D9%81%D8%8C%20%D9%85%D9%87%D8%AA%D9%85%20%D8%A8%D8%A8%D8%A7%D9%82%D8%A9%20%D8%B5%D9%81%D8%AD%D8%A9%20%D8%A7%D9%84%D9%87%D8%A8%D9%88%D8%B7",
      },
      {
        id: "business-site",
        category: "للشركات والبراندات",
        name: "باقة الموقع التعريفي المتكامل",
        rating: 5,
        price: "8,500 ج.م",
        oldPrice: "12,000 ج.م",
        discount: "خصم 29%",
        image: "/images/portfolio/Al-Umara Real Estate Development.png",
        features: [
          "حتى 6 صفحات متكاملة (الرئيسية، الخدمات، الأعمال...)",
          "تهيئة كاملة لمحركات البحث (SEO)",
          "سرعة تحميل فائقة وأداء مضمون",
          "دعم فني وتعديلات لمدة شهر مجانًا",
        ],
        ctaLabel: "اطلب الباقة",
        ctaHref: "https://wa.me/201505991425?text=%D8%A3%D9%87%D9%84%D8%A7%D9%8B%20%D9%8A%D9%88%D8%B3%D9%81%D8%8C%20%D9%85%D9%87%D8%AA%D9%85%20%D8%A8%D8%A8%D8%A7%D9%82%D8%A9%20%D8%A7%D9%84%D9%85%D9%88%D9%82%D8%B9%20%D8%A7%D9%84%D8%AA%D8%B9%D8%B1%D9%8A%D9%81%D9%8A",
      },
      {
        id: "ecommerce-store",
        category: "الأكثر طلبًا",
        name: "باقة المتجر الإلكتروني الذكي",
        rating: 5,
        price: "13,500 ج.م",
        oldPrice: "18,000 ج.م",
        discount: "خصم 25%",
        image: "/images/portfolio/Macello Meat butcher.png",
        features: [
          "عرض منتجات غير محدود مع تصنيفات وفلاتر",
          "سلة مشتريات + إتمام طلب عبر الواتساب أو الدفع",
          "تجربة موبايل سلسة ترفع معدل التحويل",
          "لوحة تحكم سهلة لإدارة المنتجات والطلبات",
        ],
        ctaLabel: "اطلب الباقة",
        ctaHref: "https://wa.me/201505991425?text=%D8%A3%D9%87%D9%84%D8%A7%D9%8B%20%D9%8A%D9%88%D8%B3%D9%81%D8%8C%20%D9%85%D9%87%D8%AA%D9%85%20%D8%A8%D8%A8%D8%A7%D9%82%D8%A9%20%D8%A7%D9%84%D9%85%D8%AA%D8%AC%D8%B1%20%D8%A7%D9%84%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A",
      },
    ] as PackageItem[],
  },

  pricing: {
    eyebrow: "لنتحدث معًا",
    headingPrefix: "لنتحدث عن",
    headingHighlight: "مشروعك القادم",
    description:
      "اختر الباقة التقديرية المناسبة لمشروعك من القائمة، ثم أرسل تفاصيلك عبر النموذج مباشرة على واتساب.",
    packages: [
      {
        id: "landing",
        number: "01",
        badge: "الأكثر طلبًا",
        featured: true,
        name: "موقع تعريفي / صفحة هبوط",
        duration: "3 - 5 أيام عمل",
        description:
          "مناسب للشركات الناشئة، صفحات الهبوط السريعة، وبناء حضور رقمي أنيق.",
        features: [
          "تصميم متجاوب 100% للموبايل والديسكتوب",
          "دعم اللغة العربية والإنجليزية (RTL & LTR)",
          "حركات وتفاعلات سلسة + تهيئة SEO أساسية",
        ],
        prices: { EGP: "4,500", SAR: "350", USD: "95" },
      },
      {
        id: "business",
        number: "02",
        name: "موقع تعريفي متكامل",
        duration: "7 - 12 يوم عمل",
        description:
          "موقع شركة متعدد الصفحات يعرض خدماتك وأعمالك ويبني ثقة العملاء.",
        features: [
          "حتى 6 صفحات متكاملة (الرئيسية، الخدمات، الأعمال...)",
          "تهيئة كاملة لمحركات البحث (SEO)",
          "سرعة تحميل فائقة وأداء مضمون",
        ],
        prices: { EGP: "8,500", SAR: "650", USD: "175" },
      },
      {
        id: "ecommerce",
        number: "03",
        name: "متجر إلكتروني ذكي",
        duration: "2 - 4 أسابيع",
        description:
          "متجر متكامل بسلة مشتريات ذكية وإتمام طلب عبر واتساب أو الدفع الإلكتروني.",
        features: [
          "عرض منتجات غير محدود مع تصنيفات وفلاتر",
          "سلة مشتريات + إتمام طلب عبر الواتساب",
          "لوحة تحكم سهلة لإدارة المنتجات والطلبات",
        ],
        prices: { EGP: "13,500", SAR: "1,000", USD: "280" },
      },
      {
        id: "custom",
        number: "04",
        name: "باقة مخصصة / استشارة",
        duration: "مرن حسب الاتفاق",
        description:
          "لتطوير ميزات محددة، تحسين أداء موقع قائم، أو تنفيذ مشروع بمواصفات خاصة.",
        features: [
          "تحليل المتطلبات ووضع خطة تنفيذ واضحة",
          "إمكانية التعاقد بالمشروع أو بنظام الساعات",
          "مراجعة الكود وتحسين السرعة وتجربة المستخدم",
        ],
        prices: { EGP: "حسب النطاق", SAR: "حسب النطاق", USD: "حسب النطاق" },
      },
    ] as PricingPackage[],
  },

  testimonials: {
    headingPrefix: "آراء العملاء عن",
    headingName: "يوسف",
    items: [
      {
        name: "م. أحمد الجهيني",
        role: "عميل لدى يوسف عاطف",
        quote:
          "يوسف فاهم شغله كويس جدًا، سلّمنا منصة الجهيني العقارية بسرعة وبجودة عالية، واهتم بكل تفصيلة في تجربة العميل على الموبايل.",
      },
      {
        name: "أ. محمود الحفني",
        role: "عميل لدى يوسف عاطف",
        quote:
          "المتجر الجديد فرّق معانا جدًا في تنظيم الطلبات. العملاء بقوا يطلبوا بسهولة ورسائل الواتساب بتوصلنا مترتبة بالكامل.",
      },
      {
        name: "سارة المنصور",
        role: "عميلة لدى يوسف عاطف",
        quote:
          "التزام تام بالمواعيد وتصميم عصري مختلف عن القوالب التقليدية. أنصح أي حد عايز موقع سريع ومحترم يشتغل مع يوسف.",
      },
      {
        name: "كريم عبد الرحمن",
        role: "عميل لدى يوسف عاطف",
        quote:
          "من أفضل مطوري الواجهات اللي اتعاملت معاهم. بيفهم المطلوب بسرعة وبيقترح حلول بتحسّن المبيعات فعلًا.",
      },
      {
        name: "م. طارق السعد",
        role: "عميل لدى يوسف عاطف",
        quote:
          "شغل نظيف، سرعة في الأداء، وتجاوب ممتاز في التعديلات. موقع الشركة بقى واجهة مشرفة قدام عملائنا.",
      },
      {
        name: "ندى الشريف",
        role: "عميلة لدى يوسف عاطف",
        quote:
          "تجربة سلسة من أول مكالمة لحد إطلاق الموقع. الاهتمام بالتفاصيل الصغيرة هو اللي بيميز شغل يوسف.",
      },
    ] as TestimonialItem[],
  },

  contentGrid: {
    eyebrow: "المعرض والمحتوى",
    headingPrefix: "مشاريعي على",
    headingHighlight: "الويب",
    description:
      "نظرة سريعة على أحدث المنصات والمتاجر اللي صممتها وطورتها مؤخرًا بأحدث تقنيات الويب.",
    items: [
      {
        number: "01",
        title: "الجهيني للتطوير العقاري",
        description: "منصة عرض مشاريع عقارية مع نموذج استفسارات ولوحة تحكم لإدارة العملاء.",
        image: "/images/portfolio/Al-Geheny Real Estate Development.png",
        href: "https://el-geheny.vercel.app/",
        ctaLabel: "شاهد المشروع",
      },
      {
        number: "02",
        title: "ليثيو للعطور",
        description: "متجر عطور فاخر بهوية بصرية مميزة وتجربة تصفح سلسة على الموبايل.",
        image: "/images/portfolio/Lithioo Perfumes.png",
        href: "https://lithioo-for-perfumes.vercel.app/",
        ctaLabel: "شاهد المشروع",
      },
      {
        number: "03",
        title: "عناقيد للاستيراد والتصدير",
        description: "موقع شركة متكامل للخدمات اللوجستية والتجارة الدولية مع متجر ومنصة إلكترونية.",
        image: "/images/projects/anakeed/cover.webp",
        href: "https://www.anakeed.com/",
        ctaLabel: "شاهد المشروع",
      },
      {
        number: "04",
        title: "Oramtec — حلول ERP مخصصة",
        description: "موقع تقني احترافي لعرض أنظمة Odoo و ERP المصممة حسب دورة عمل الشركات.",
        image: "/images/projects/oramtec/cover.webp",
        href: "https://oramtec.com/ar",
        ctaLabel: "شاهد المشروع",
      },
    ] as ContentCardItem[],
  },

  about: {
    headingPrefix: "مين",
    headingName: "يوسف",
    bio: "أنا يوسف عاطف معروف، مطور واجهات أمامية (Front-end Developer) ومهتم بتصميم تجربة المستخدم وبناء مواقع الويب الحديثة. اشتغلت مع أكتر من 15 براند وشركة في مجالات العقارات، التجارة الإلكترونية، والخدمات، وهدفي دايمًا إني أطلع منتج رقمي سريع، واضح، ويساعد مشروعك يكبر ويزيد مبيعاته.",
    trustedTitlePrefix: "علامات وثقت في",
    trustedSubtitle: "شركات ومتاجر حقيقية تم تنفيذ مشاريعها بنجاح",
    stickerTop: "MAKE WEB",
    stickerBottom: "SIMPLE",
  },

  footer: {
    columns: [
      {
        title: "الشركة",
        links: [
          { label: "الرئيسية", href: "#hero" },
          { label: "عني", href: "#about" },
          { label: "أعمالي", href: "#work" },
          { label: "آراء العملاء", href: "#testimonials" },
        ],
      },
      {
        title: "الخدمات",
        links: [
          { label: "تطوير مواقع Next.js", href: "#services" },
          { label: "متاجر إلكترونية", href: "#services" },
          { label: "تصميم UI/UX", href: "#services" },
          { label: "الباقات والأسعار", href: "#packages" },
        ],
      },
      {
        title: "موارد",
        links: [
          { label: "السيرة الذاتية (CV)", href: "/images/Youssef/Youssef Atef Maarouf  CV (1).pdf" },
          { label: "معرض المشاريع", href: "#content" },
          { label: "دراسات الحالة", href: "#work" },
        ],
      },
      {
        title: "تواصل",
        links: [
          { label: "واتساب مباشر", href: "https://wa.me/201505991425" },
          { label: "01505991425", href: "tel:+201505991425" },
          { label: "البريد الإلكتروني", href: "mailto:youssefmarouf289@gmail.com" },
        ],
      },
    ],
    copyright: "© 2026 يوسف عاطف معروف. جميع الحقوق محفوظة.",
  },
};
