export type ProjectStep = {
  title: string;
  description: string;
  duration?: string;
};

export type ProjectResult = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  client: string;
  year: string;
  services: string[];
  cover: string;
  gallery: string[];
  summary: string;
  highlights: string[];
  challenge: string;
  solution: string;
  steps: ProjectStep[];
  results: ProjectResult[];
  tools: string[];
  liveUrl?: string;
  status?: "live" | "delivered" | "wip";
};

export const projects: Project[] = [
  {
    slug: "el-geheny",
    title: "El Geheny Real Estate Development",
    category: "عقارات",
    client: "الجهيني للتطوير العقاري",
    year: "2025",
    services: ["تصميم UI/UX", "تطوير Next.js", "لوحة تحكم", "SEO"],
    cover: "/images/projects/el-geheny/cover.webp",
    gallery: [
      "/images/projects/el-geheny/cover.webp",
      "/images/projects/el-geheny/projects.webp",
      "/images/projects/el-geheny/project-details.webp",
      "/images/projects/el-geheny/inquiry-form.webp",
      "/images/projects/el-geheny/inquiry-success.webp",
      "/images/projects/el-geheny/mobile.webp",
      "/images/projects/el-geheny/admin-dashboard.webp",
      "/images/projects/el-geheny/admin-inquiries.webp",
    ],
    summary:
      "منصة تسويق عقاري فاخرة تعرض مشاريع الشركة في الأحياء المختلفة، مع صفحات تفاصيل لكل مشروع، ونظام استفسارات وحجز، ولوحة تحكم كاملة لإدارة المحتوى والطلبات.",
    highlights: [
      "هوية داكنة/ذهبية تعكس فخامة المشاريع",
      "صفحات مشاريع ديناميكية مع فلاتر أحياء",
      "نموذج استفسار متصل بلوحة التحكم",
      "لوحة إدارة للمشاريع والمدونة والخدمات والفريق",
    ],
    challenge:
      "الشركة كانت تعرض مشاريعها عبر صور متفرقة وواتساب، بدون مكان واحد يوضح تفاصيل كل مشروع أو يستقبل الاستفسارات ويتابعها. المطلوب: منصة تليق بالعلامة، سهلة التحديث من غير مطور، وتحوّل الزائر لطلب حقيقي.",
    solution:
      "بنينا موقعًا داكنًا بلمسات ذهبية، مع صفحات مشاريع منظمة حسب الحي، وصفحة تفاصيل لكل مشروع فيها معرض صور ونموذج حجز، ولوحة تحكم تدير المشاريع والمدونة والخدمات وتستقبل الطلبات وتتابع حالتها.",
    steps: [
      {
        title: "الاكتشاف وتحليل السوق",
        description:
          "جلسات مع فريق المبيعات لفهم دورة الشراء، دراسة 5 منافسين، وتحديد رحلة العميل من أول إعلان لحد الحجز.",
        duration: "3 أيام",
      },
      {
        title: "بناء الهوية الرقمية",
        description:
          "اختيار لوحة داكنة/ذهبية، تحديد الخطوط والأيقونات، وبناء نظام مكونات متسق يعكس فخامة المشاريع.",
        duration: "4 أيام",
      },
      {
        title: "تصميم تجربة المستخدم",
        description:
          "هيكلة الصفحات، تصميم صفحة المشاريع بفلاتر الأحياء، وصفحة التفاصيل مع المعرض ونموذج الاستفسار.",
        duration: "6 أيام",
      },
      {
        title: "التطوير والبرمجة",
        description:
          "تنفيذ الموقع بـ Next.js مع صفحات ديناميكية، تحسين السرعة، وربط النماذج بلوحة التحكم.",
        duration: "10 أيام",
      },
      {
        title: "لوحة التحكم",
        description:
          "بناء Dashboard لإدارة المشاريع والمدونة والخدمات والفريق، مع جدول طلبات العملاء وحالاتها.",
        duration: "5 أيام",
      },
      {
        title: "الاختبار والإطلاق",
        description:
          "اختبار على المتصفحات والموبايل، تحسين SEO، إعداد التحليلات، وتسليم فريق المبيعات.",
        duration: "3 أيام",
      },
    ],
    results: [
      { value: "6", label: "مشاريع معروضة" },
      { value: "8", label: "صفحات متكاملة" },
      { value: "100%", label: "إدارة محتوى بدون كود" },
    ],
    tools: ["Next.js", "Tailwind CSS", "TypeScript", "لوحة تحكم مخصصة"],
    liveUrl: "https://el-geheny.vercel.app/",
    status: "live",
  },
  {
    slug: "anakeed",
    title: "عناقيد — للاستيراد والتصدير والخدمات اللوجستية",
    category: "استيراد وتصدير",
    client: "شركة عناقيد",
    year: "2025",
    services: ["تصميم UI/UX", "موقع شركة", "متجر إلكتروني", "متعدد اللغات"],
    cover: "/images/projects/anakeed/cover.webp",
    gallery: ["/images/projects/anakeed/cover.webp"],
    summary:
      "منصة وموقع متكامل لشركة عناقيد للاستيراد والتصدير والخدمات اللوجستية، يعرض خدمات الشحن الدولي والمنصة الإلكترونية والمتجر والمدونة بواجهة عربية احترافية.",
    highlights: [
      "واجهة هيرو تعبر عن الشحن الجوي والبحري والبري",
      "دعم تعدد اللغات (عربي / إنجليزي) وتسجيل دخول",
      "ربط المتجر الإلكتروني مع عرض المشاريع والخدمات",
    ],
    challenge:
      "عرض خدمات الشحن الدولي والتجارة الإلكترونية والمنصة في موقع واحد منظم يبني ثقة العملاء.",
    solution:
      "تصميم واجهة مؤسسية بألوان التيل الداكن والذهبي مع تنقل واضح لكل الأقسام وتواصل مباشر.",
    steps: [
      {
        title: "هيكلة الأقسام والخدمات",
        description: "تنظيم صفحات من نحن، خدماتنا، المتجر، المشاريع، والمنصة.",
        duration: "3 أيام",
      },
      {
        title: "التصميم والتطوير",
        description: "تنفيذ الواجهة بـ RTL ودعم اللغات وسرعة الأداء.",
        duration: "6 أيام",
      },
      {
        title: "الإطلاق",
        description: "اختبار الشاشات والتسليم على الدومين الرسمي.",
        duration: "2 أيام",
      },
    ],
    results: [
      { value: "Live", label: "منشور على anakeed.com" },
      { value: "100%", label: "توافق الشاشات" },
    ],
    tools: ["Next.js", "Tailwind CSS", "RTL"],
    liveUrl: "https://www.anakeed.com/",
    status: "live",
  },
  {
    slug: "oramtec",
    title: "Oramtec — حلول ERP وأنظمة Odoo",
    category: "تقنية وحلول ERP",
    client: "Oramtec",
    year: "2025",
    services: ["تصميم UI/UX", "تطوير ويب", "صفحة استشارات"],
    cover: "/images/projects/oramtec/cover.webp",
    gallery: ["/images/projects/oramtec/cover.webp"],
    summary:
      "موقع تقني احترافي لشركة Oramtec المتخصصة في تطوير حلول ERP وأنظمة Odoo المصممة حسب دورة العمل الحقيقية للشركات، مع دعوة لطلب استشارة مجانية.",
    highlights: [
      "تصميم تقني عصري يوضح قيمة حلول ERP المخصصة",
      "دعم كامل للغة العربية (RTL) وتبديل اللغات",
      "أزرار دعوة واضحة لطلب استشارة مجانية",
    ],
    challenge:
      "تبسيط مفهوم أنظمة ERP المخصصة لأصحاب الشركات وتحويل الزائر لطلب استشارة.",
    solution:
      "واجهة نظيفة بألوان أزرق وبنفسجي هادئة مع رسائل تسويقية مركزة ونموذج تواصل مباشر.",
    steps: [
      {
        title: "صياغة الرسالة التقنية",
        description: "إبراز ميزة أنظمة Odoo و ERP المصممة حسب احتياج الشركة.",
        duration: "2 أيام",
      },
      {
        title: "التصميم والتطوير",
        description: "بناء واجهة سريعة ومتجاوبة مع دعم RTL.",
        duration: "5 أيام",
      },
      {
        title: "الإطلاق",
        description: "مراجعة الأداء والنشر على oramtec.com.",
        duration: "1 يوم",
      },
    ],
    results: [
      { value: "Live", label: "منشور على oramtec.com" },
      { value: "100%", label: "تجربة عربية RTL" },
    ],
    tools: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://oramtec.com/ar",
    status: "live",
  },
  {
    slug: "al-hafni-farms",
    title: "Al Hafni Farms — مزارع الحفني",
    category: "تجارة إلكترونية",
    client: "مزارع الحفني",
    year: "2025",
    services: ["متجر إلكتروني", "تصميم موبايل", "سلة وشراء", "طلبات واتساب"],
    cover: "/images/projects/al-hafni/cover.webp",
    gallery: [
      "/images/projects/al-hafni/cover.webp",
      "/images/projects/al-hafni/products.webp",
      "/images/projects/al-hafni/product-mobile.webp",
      "/images/projects/al-hafni/add-to-cart.webp",
      "/images/projects/al-hafni/cart.webp",
      "/images/projects/al-hafni/checkout.webp",
      "/images/projects/al-hafni/order-confirmation.webp",
      "/images/projects/al-hafni/whatsapp-order.webp",
      "/images/projects/al-hafni/mobile-home.webp",
    ],
    summary:
      "متجر إلكتروني لمزارع الحفني يعرض اللحوم الطازجة والمصنعات والدواجن والألبان، مع تصنيفات واضحة، اختيار الوزن، سلة، وإتمام الطلب عبر واتساب.",
    highlights: [
      "133 منتج مصنّف في 6 أقسام",
      "اختيار الوزن وحساب السعر تلقائيًا",
      "سلة وCheckout على 3 خطوات",
      "ملخص طلب جاهز للإرسال على واتساب",
    ],
    challenge:
      "المزرعة كانت تستقبل الطلبات على واتساب بشكل عشوائي، والعميل مش عارف يختار الوزن أو يعرف الإجمالي غير بعد سؤال. المطلوب: تجربة شراء سريعة على الموبايل تقلل الرسائل وتزيد الطلبات المؤكدة.",
    solution:
      "صممنا متجرًا كحليًا/سماويًا، بكروت منتج واضحة، واختيار وزن فوري، وسلة تحسب الإجمالي، وCheckout يجمع البيانات ويولّد رسالة واتساب منظمة بكل تفاصيل الطلب.",
    steps: [
      {
        title: "تحليل المنتجات والتصنيفات",
        description:
          "حصر 133 منتجًا وتقسيمها إلى 6 أقسام، وتحديد وحدات البيع (كيلو/نصف كيلو).",
        duration: "2 أيام",
      },
      {
        title: "هيكلة المتجر",
        description:
          "تخطيط الصفحات: الرئيسية، المنتجات، تفاصيل المنتج، السلة، الدفع، التأكيد.",
        duration: "2 أيام",
      },
      {
        title: "تصميم الواجهة",
        description:
          "هوية كحلية/سماوية، كروت منتج بصورة كبيرة وسعر واضح، وتجربة موبايل أولًا.",
        duration: "5 أيام",
      },
      {
        title: "تطوير المتجر",
        description:
          "بناء الكتالوج والفلاتر والسلة، مع تحسين الصور والسرعة.",
        duration: "8 أيام",
      },
      {
        title: "السلة والدفع",
        description:
          "اختيار الوزن، حساب الإجمالي، نموذج بيانات التوصيل، وصفحة تأكيد الطلب.",
        duration: "4 أيام",
      },
      {
        title: "ربط واتساب والإطلاق",
        description:
          "توليد ملخص طلب منسق وإرساله لواتساب المزرعة، ثم اختبار وإطلاق.",
        duration: "2 أيام",
      },
    ],
    results: [
      { value: "133", label: "منتج في المتجر" },
      { value: "6", label: "تصنيفات رئيسية" },
      { value: "3", label: "خطوات لإتمام الطلب" },
    ],
    tools: ["Next.js", "Tailwind CSS", "WhatsApp API", "TypeScript"],
    liveUrl: "https://mzraa-al-hfny.vercel.app/",
    status: "live",
  },
  {
    slug: "al-mostafa-meats",
    title: "Al Mostafa Meats — لحوم المصطفى",
    category: "تجارة إلكترونية",
    client: "لحوم المصطفى",
    year: "2025",
    services: ["متجر إلكتروني", "تصميم UI/UX", "تطوير Next.js", "ملخص واتساب"],
    cover: "/images/projects/al-mostafa/cover.webp",
    gallery: [
      "/images/projects/al-mostafa/cover.webp",
      "/images/projects/al-mostafa/mobile-home.webp",
      "/images/projects/al-mostafa/products.webp",
      "/images/projects/al-mostafa/products-2.webp",
      "/images/projects/al-mostafa/products-mobile.webp",
      "/images/projects/al-mostafa/add-to-cart.webp",
      "/images/projects/al-mostafa/cart.webp",
      "/images/projects/al-mostafa/checkout-1.webp",
      "/images/projects/al-mostafa/checkout.webp",
      "/images/projects/al-mostafa/whatsapp-order.webp",
    ],
    summary:
      "متجر إلكتروني داكن لبيع اللحوم الفاخرة والمصنعات، يجمع بين واجهة هيرو جذابة، كتالوج منتجات سريع، سلة مشتريات مرنة، وإتمام الطلب برسالة واتساب منسقة.",
    highlights: [
      "تصميم داكن يبرز جودة صور المنتجات",
      "إضافة سريعة للسلة وتعديل الكميات",
      "نموذج بيانات توصيل مبسط للموبايل",
      "ملخص طلب تلقائي على واتساب بالإجمالي",
    ],
    challenge:
      "العميل احتاج متجرًا إلكترونيًا يسهل على الزبون تصفح قطعيات اللحوم المختلفة وطلبها من الموبايل بدون تعقيد تسجيل حساب.",
    solution:
      "طورنا متجرًا متجاوبًا بواجهة داكنة أنيقة، مع تجربة إضافة للسلة بضغطة واحدة وإرسال فاتورة الطلب كاملة مباشرة إلى واتساب المتجر.",
    steps: [
      {
        title: "فهم الكتالوج وتجربة الشراء",
        description: "ترتيب الأقسام والقطعيات لتسهيل الوصول السريع من الموبايل.",
        duration: "2 أيام",
      },
      {
        title: "تصميم الواجهة الداكنة",
        description: "بناء واجهة تبرز المنتجات مع تباين واضح للأسعار وأزرار الطلب.",
        duration: "4 أيام",
      },
      {
        title: "تطوير السلة والـ Checkout",
        description: "برمجة السلة وحساب الإجمالي وربط نموذج التوصيل بملخص واتساب.",
        duration: "5 أيام",
      },
      {
        title: "الاختبار والإطلاق",
        description: "مراجعة شاملة على شاشات الموبايل وإطلاق المتجر.",
        duration: "2 أيام",
      },
    ],
    results: [
      { value: "10", label: "شاشات مصممة ومطورة" },
      { value: "3", label: "خطوات للطلب" },
      { value: "100%", label: "تجربة موبايل أولًا" },
    ],
    tools: ["Next.js", "React", "Tailwind CSS", "WhatsApp Integration"],
    liveUrl: "https://al-mustafa-meats.vercel.app/",
    status: "live",
  },
  {
    slug: "lithioo-for-perfumes",
    title: "Lithioo Perfumes — ليثيو للعطور",
    category: "عطور",
    client: "Lithioo Perfumes",
    year: "2025",
    services: ["تصميم المتجر", "تطوير Next.js", "لوحة تحكم", "تكامل واتساب"],
    cover: "/images/projects/lithioo/cover.webp",
    gallery: [
      "/images/projects/lithioo/cover.webp",
      "/images/projects/lithioo/products.webp",
      "/images/projects/lithioo/brands.webp",
      "/images/projects/lithioo/quick-view.webp",
      "/images/projects/lithioo/originals.webp",
      "/images/projects/lithioo/admin-dashboard.webp",
      "/images/projects/lithioo/admin-products.webp",
      "/images/projects/lithioo/admin-brands.webp",
      "/images/projects/lithioo/admin-orders.webp",
      "/images/projects/lithioo/admin-settings.webp",
    ],
    summary:
      "متجر عطور فاخر بواجهة إنجليزية هادئة وتبديل عربي RTL، يعرض 208 منتجًا من 19 ماركة عالمية وعربية، مع فلاتر أقسام، وQuick View لكل منتج يوضح النوتات والتقييم والسعر، ولوحة تحكم كاملة لإدارة المنتجات والماركات والطلبات والإعدادات.",
    highlights: [
      "208 منتج موزّعين على 5 أقسام (رجالي/نسائي/شرقي/متنوع/أصلي)",
      "19 ماركة في شبكة واحدة مع شعاراتها",
      "Quick View فيه التقييم والنوتات والمخزون وأزرار الطلب",
      "لوحة تحكم: منتجات، ماركات، طلبات بحالاتها، إعدادات المتجر",
    ],
    challenge:
      "المتجر كان بيعرض المنتجات في صفحات طويلة بدون تنظيم واضح للماركات أو الأقسام، والعميل كان محتاج يفتح صفحة كاملة عشان يعرف النوتات والسعر. المطلوب: كتالوج سهل التصفح، وتفاصيل سريعة من غير ما يغادر الصفحة، ولوحة تحكم تخلّي صاحب المتجر يحدّث كل حاجة بنفسه.",
    solution:
      "بنينا متجرًا بهوية بيضاء/خضراء هادئة، وشبكة ماركات وفلاتر أقسام، وكروت منتج واضحة بالنوتات والسعر، وQuick View يفتح فوق الصفحة فيه كل التفاصيل وأزرار الطلب. ووراه لوحة تحكم تدير 208 منتج و19 ماركة، وتستقبل الطلبات بحالاتها وتصدّرها CSV، وتتحكم في بيانات المتجر والشحن.",
    steps: [
      {
        title: "حصر الكتالوج والماركات",
        description:
          "تنظيم 208 منتجًا و19 ماركة، وتقسيمها إلى رجالي/نسائي/شرقي/متنوع/أصلي، وتوحيد أسماء المنتجات بالعربي والإنجليزي.",
      },
      {
        title: "تصميم هوية المتجر",
        description:
          "لوحة بيضاء/خضراء هادئة، خطوط واضحة، وشعارات الماركات كعنصر بصري أساسي، مع دعم إنجليزي/عربي واتجاه RTL.",
      },
      {
        title: "بناء صفحات التصفح",
        description:
          "صفحة المنتجات بفلاتر الأقسام والبحث، شبكة الماركات، قسم Original Perfumes بكاروسيل، وكروت تعرض النوتات والسعر.",
      },
      {
        title: "Quick View وتجربة الشراء",
        description:
          "مودال تفاصيل المنتج: صورة بأسهم، تقييم، وصف، نوتات، المزايا، المخزون، وأزرار Order Now وAdd to Cart والمفضلة.",
      },
      {
        title: "لوحة التحكم",
        description:
          "إدارة المنتجات (تفعيل/مخزون/نسخ/حذف)، الماركات، الطلبات بحالاتها (New/Preparing/Shipped/Received/Cancelled) وCOD، والإعدادات وروابط السوشيال.",
      },
      {
        title: "الاختبار والإطلاق",
        description:
          "اختبار المتجر واللوحة، تحسين صور المنتجات والسرعة، ربط زر الطلب بواتساب، ومراجعة تجربة الموبايل.",
      },
    ],
    results: [
      { value: "208", label: "منتج في المتجر" },
      { value: "19", label: "ماركة" },
      { value: "5", label: "أقسام رئيسية" },
    ],
    tools: ["Next.js", "Tailwind CSS", "لوحة تحكم مخصصة", "WhatsApp API"],
    liveUrl: "https://lithioo-for-perfumes.vercel.app/",
    status: "live",
  },
  {
    slug: "al-umaraa-for-development",
    title: "Al-Umara Real Estate — الأمراء للتطوير العقاري",
    category: "عقارات",
    client: "شركة الأمراء للتطوير العقاري",
    year: "2025",
    services: ["موقع تعريفي", "تصميم UI/UX", "تطوير Next.js"],
    cover: "/images/projects/al-umara/cover.webp",
    gallery: ["/images/projects/al-umara/cover.webp"],
    summary:
      "موقع تعريفي ومنصة عرض مشروعات لشركة الأمراء للتطوير العقاري بهيرو جوي سينمائي ولمسات برتقالية جريئة.",
    highlights: [
      "واجهة هيرو قوية تعكس رؤية الشركة في بناء المجتمعات السكنية",
      "تنظيم واضح للوحدات والمشاريع المتاحة",
      "أزرار تواصل سريعة لزيادة استفسارات العملاء",
    ],
    challenge:
      "تقديم مشاريع الشركة السكنية في واجهة حديثة وسريعة تجذب المشتري وتسهل التواصل مع المبيعات.",
    solution:
      "بنينا موقعًا متجاوبًا بهيرو سينمائي وتنظيم واضح لأقسام المشاريع والخدمات مع أزرار تواصل فوري.",
    steps: [
      {
        title: "تخطيط المحتوى والهيرو",
        description: "ترتيب الرسائل التسويقية وإبراز مشاريع الشركة.",
        duration: "2 أيام",
      },
      {
        title: "التصميم والبرمجة",
        description: "تنفيذ الواجهة بـ React و Next.js بأداء عالٍ.",
        duration: "5 أيام",
      },
      {
        title: "الإطلاق",
        description: "اختبار التوافق على الموبايل والديسكتوب والنشر.",
        duration: "2 أيام",
      },
    ],
    results: [
      { value: "100%", label: "توافق الشاشات" },
      { value: "SEO", label: "تهيئة محركات البحث" },
      { value: "Live", label: "منشور ويعمل بكفاءة" },
    ],
    tools: ["React", "Next.js", "TypeScript"],
    liveUrl: "https://al-umaraa-for-development.vercel.app/",
    status: "live",
  },
  {
    slug: "macello",
    title: "Macello — ماتشيللو للحوم",
    category: "تجارة إلكترونية",
    client: "Macello",
    year: "2025",
    services: ["متجر إلكتروني", "تصميم UI/UX", "تطوير Next.js"],
    cover: "/images/projects/macello/cover.webp",
    gallery: ["/images/projects/macello/cover.webp"],
    summary:
      "متجر جزارة حديثة بواجهة أحمر داكن وأسود تبرز جودة اللحوم اليدوية الفاخرة وتسهل الطلب أونلاين.",
    highlights: [
      "تصميم جريء يعكس هوية اللحوم الفاخرة",
      "عرض منظم للأقسام والقطعيات",
      "تصفح سريع وسلس على الهواتف",
    ],
    challenge:
      "تمييز العلامة التجارية في سوق اللحوم عبر واجهة رقمية فاخرة وسريعة.",
    solution:
      "صممنا متجرًا بواجهة داكنة ولمسات حمراء مع تركيز كامل على جودة الصور وسرعة الطلب.",
    steps: [
      {
        title: "تصميم الهوية الرقمية",
        description: "اختيار لوحة الأحمر الداكن والأسود لتناسب البراند.",
        duration: "2 أيام",
      },
      {
        title: "التطوير",
        description: "بناء المتجر بـ Next.js و TypeScript.",
        duration: "5 أيام",
      },
      {
        title: "الإطلاق",
        description: "مراجعة الأداء وإطلاق الموقع.",
        duration: "1 يوم",
      },
    ],
    results: [
      { value: "100%", label: "استجابة للموبايل" },
      { value: "Next.js", label: "بنية حديثة وسريعة" },
      { value: "Live", label: "متاح أونلاين" },
    ],
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://macello.vercel.app/",
    status: "live",
  },
  {
    slug: "emaar-company",
    title: "Emaar — إعمار للتطوير والاستثمار العقاري",
    category: "عقارات",
    client: "شركة إعمار",
    year: "2025",
    services: ["صفحة هبوط", "تسويق عقاري", "تطوير Next.js"],
    cover: "/images/projects/emaar/cover.webp",
    gallery: ["/images/projects/emaar/cover.webp"],
    summary:
      "صفحة هبوط وموقع تسويقي للاستثمار العقاري بألوان بيضاء وذهبية أنيقة وأرقام تواصل مباشرة.",
    highlights: [
      "تصميم تسويقي يركز على التحويل وطلب الاستشارة",
      "عرض واضح للمشاريع والمميزات الاستثمارية",
      "تواصل مباشر عبر الهاتف والواتساب",
    ],
    challenge:
      "تحويل زوار الحملات الإعلانية إلى عملاء محتملين عبر صفحة هبوط سريعة وواضحة.",
    solution:
      "تنفيذ صفحة هبوط بهيكلة تسويقية منظمة وأزرار تواصل واضحة تزيد معدل الاستفسارات.",
    steps: [
      {
        title: "هيكلة صفحة الهبوط",
        description: "ترتيب أقسام العرض العقاري ونقاط القوة.",
        duration: "2 أيام",
      },
      {
        title: "التصميم والتطوير",
        description: "بناء الصفحة بألوان بيضاء وذهبية متجاوبة بالكامل.",
        duration: "4 أيام",
      },
      {
        title: "الإطلاق",
        description: "اختبار السرعة وروابط التواصل.",
        duration: "1 يوم",
      },
    ],
    results: [
      { value: "100%", label: "توافق الموبايل" },
      { value: "CTA", label: "تواصل مباشر" },
      { value: "Live", label: "يعمل على الويب" },
    ],
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://emaar-company.vercel.app/",
    status: "live",
  },
  {
    slug: "al-saad-company",
    title: "Al-Saad Company — السعد لأنظمة الأمان",
    category: "أنظمة أمان وإطفاء",
    client: "شركة السعد",
    year: "2025",
    services: ["موقع شركة", "تصميم UI/UX", "تطوير ويب"],
    cover: "/images/projects/al-saad/cover.webp",
    gallery: ["/images/projects/al-saad/cover.webp"],
    summary:
      "موقع تعريفي احترافي لشركة متخصصة في أنظمة الأمان ومكافحة الحرائق بألوان بيضاء وزرقاء مع دعوة واضحة لطلب استشارة مجانية.",
    highlights: [
      "أسلوب بصري مؤسسي يعكس الثقة والاحترافية",
      "عرض واضح للخدمات الهندسية وأنظمة الإطفاء",
      "زر دعوة مباشر لطلب «استشارة مجانية»",
    ],
    challenge:
      "تقديم خدمات أنظمة الأمان والحريق بشكل مبسط واحترافي للشركات والمصانع.",
    solution:
      "تصميم موقع واضح باللونين الأبيض والأزرق يبرز الخبرة الهندسية ويسهل طلب المعاينة والاستشارة.",
    steps: [
      {
        title: "تحليل الخدمات",
        description: "تقسيم خدمات الأمان والإنذار والإطفاء بشكل واضح.",
        duration: "2 أيام",
      },
      {
        title: "التصميم والتطوير",
        description: "بناء واجهة مؤسسية متجاوبة وسريعة.",
        duration: "4 أيام",
      },
      {
        title: "التسليم",
        description: "مراجعة شاملة وإطلاق الموقع.",
        duration: "1 يوم",
      },
    ],
    results: [
      { value: "100%", label: "موقع متجاوب" },
      { value: "CTA", label: "نموذج استشارة مجانية" },
    ],
    tools: ["React", "Next.js", "Tailwind CSS"],
    status: "delivered",
  },
  {
    slug: "brilliant-home",
    title: "Brilliant Home — أثاث فاخر",
    category: "أثاث",
    client: "Brilliant Home",
    year: "2025",
    services: ["معرض منتجات", "تصميم UI/UX", "تطوير ويب"],
    cover: "/images/projects/brilliant-home/cover.webp",
    gallery: ["/images/projects/brilliant-home/cover.webp"],
    summary:
      "موقع ومعرض رقمي لعلامة أثاث فاخر بتصميم داكن وذهبي يبرز تفاصيل القطع وجودة التشطيب.",
    highlights: [
      "واجهة داكنة بلمسات ذهبية فاخرة",
      "معرض صور منظم لقطع الأثاث",
      "تصفح سلس على الموبايل والديسكتوب",
    ],
    challenge:
      "عرض قطع الأثاث الفاخرة بشكل يبرز التفاصيل دون ازدحام بصري.",
    solution:
      "استخدام خلفية داكنة فاخرة تبرز إضاءة الصور وتفاصيل الأثاث بوضوح.",
    steps: [
      {
        title: "اختيار الطابع البصري",
        description: "تحديد الهوية الداكنة والذهبية المناسبة للأثاث الفاخر.",
        duration: "2 أيام",
      },
      {
        title: "التصميم والتطوير",
        description: "بناء صفحات العرض والمعرض بأداء سريع.",
        duration: "4 أيام",
      },
      {
        title: "الإطلاق",
        description: "ضبط الصور والتوافق مع الشاشات.",
        duration: "1 يوم",
      },
    ],
    results: [{ value: "100%", label: "عرض متجاوب للأثاث" }],
    tools: ["Next.js", "Tailwind CSS"],
    status: "delivered",
  },
  {
    slug: "farouja",
    title: "Farouja — فروجة للدواجن",
    category: "أغذية ودواجن",
    client: "فروجة",
    year: "2025",
    services: ["هوية رقمية", "تصميم واجهة", "تطوير ويب"],
    cover: "/images/projects/farouja/cover.webp",
    gallery: ["/images/projects/farouja/cover.webp"],
    summary:
      "موقع حيوي لعلامة منتجات دواجن متميزة بألوان الأحمر والأصفر الجريئة وشخصية كرتونية (Mascot) مميزة.",
    highlights: [
      "هوية بصرية مبهجة بالأحمر والأصفر",
      "تصميم يبرز المنتجات والعروض",
      "واجهة سريعة وسهلة التصفح",
    ],
    challenge:
      "بناء واجهة تعكس حيوية العلامة وتجذب العملاء لمنتجات الدواجن الطازجة.",
    solution:
      "تصميم صفحة هيرو قوية بألوان العلامة مع عرض واضح للمنتجات.",
    steps: [
      {
        title: "توظيف الهوية",
        description: "دمج الألوان والشخصية الكرتونية داخل تخطيط الويب.",
        duration: "2 أيام",
      },
      {
        title: "التطوير",
        description: "بناء الواجهة وتنسيق الأقسام.",
        duration: "3 أيام",
      },
      {
        title: "الاختبار",
        description: "مراجعة التوافق على الموبايل.",
        duration: "1 يوم",
      },
    ],
    results: [{ value: "100%", label: "واجهة متوافقة بالكامل" }],
    tools: ["React", "Tailwind CSS"],
    status: "delivered",
  },
  {
    slug: "mariem-el-swefy",
    title: "Mariem El Swefy — أزياء وإكسسوارات",
    category: "أزياء وإكسسوارات",
    client: "Mariem El Swefy",
    year: "2025",
    services: ["متجر أزياء", "تصميم UI/UX", "تطوير ويب"],
    cover: "/images/projects/mariem-elswefy/cover.webp",
    gallery: ["/images/projects/mariem-elswefy/cover.webp"],
    summary:
      "واجهة أنيقة لعلامة أزياء وإكسسوارات بألوان وردية وبيج ناعمة تبرز أحدث التشكيلات (New Collection).",
    highlights: [
      "أسلوب بصري أنثوي عصري",
      "إبراز التشكيلات الجديدة بشكل جذاب",
      "تجربة تصفح مريحة على الهواتف",
    ],
    challenge:
      "تقديم تشكيلات الأزياء الجديدة بأسلوب عصري يليق بجمهور الموضة.",
    solution:
      "تصميم واجهة ناعمة بألوان البيج والوردي مع إبراز صور الكولكشن.",
    steps: [
      {
        title: "تصميم الواجهة",
        description: "بناء تخطيط ناعم يبرز صور الأزياء.",
        duration: "2 أيام",
      },
      {
        title: "التطوير",
        description: "تنفيذ الواجهة بـ React وتصميم متجاوب.",
        duration: "4 أيام",
      },
      {
        title: "الإطلاق",
        description: "اختبار الشاشات والتسليم.",
        duration: "1 يوم",
      },
    ],
    results: [{ value: "100%", label: "توافق كامل مع الموبايل" }],
    tools: ["React", "Next.js", "Tailwind CSS"],
    status: "delivered",
  },
  {
    slug: "mix-kitchen",
    title: "Mix Kitchen — مطابخ فاخرة",
    category: "مطابخ وديكور",
    client: "Mix Kitchen",
    year: "2025",
    services: ["موقع تعريفي", "معرض تصاميم", "تطوير ويب"],
    cover: "/images/projects/mix-kitchen/cover.webp",
    gallery: ["/images/projects/mix-kitchen/cover.webp"],
    summary:
      "موقع لعرض تصميمات المطابخ الفاخرة بأسلوب داكن وذهبي راقٍ يبرز جودة الخامات والتفاصيل.",
    highlights: [
      "هوية داكنة/ذهبية فاخرة",
      "معرض منظم لتصميمات المطابخ",
      "تواصل مباشر لطلب المعاينة والتصميم",
    ],
    challenge:
      "إبراز فخامة تصاميم المطابخ الحديثة وتسهيل طلب المعاينة.",
    solution:
      "تصميم واجهة داكنة تبرز صور المطابخ بوضوح مع دعوة مباشرة للتواصل.",
    steps: [
      {
        title: "التصميم البصري",
        description: "بناء واجهة داكنة بلمسات ذهبية.",
        duration: "2 أيام",
      },
      {
        title: "التطوير",
        description: "برمجة الصفحات وتنسيق المعرض.",
        duration: "4 أيام",
      },
      {
        title: "التسليم",
        description: "اختبار السرعة والتوافق.",
        duration: "1 يوم",
      },
    ],
    results: [{ value: "100%", label: "تجربة تصفح متجاوبة" }],
    tools: ["Next.js", "Tailwind CSS"],
    status: "delivered",
  },
  {
    slug: "profile-furniture",
    title: "Profile Furniture — أثاث وتحف",
    category: "أثاث",
    client: "Profile Furniture",
    year: "2025",
    services: ["موقع تعريفي", "تصميم UI/UX", "تطوير ويب"],
    cover: "/images/projects/profile-furniture/cover.webp",
    gallery: ["/images/projects/profile-furniture/cover.webp"],
    summary:
      "موقع لعلامة أثاث وديكور كلاسيكي وحديث بألوان بنية وبيضاء دافئة تحت شعار «حيث تحكي التحف قصتها».",
    highlights: [
      "هوية دافئة بالبني والأبيض تناسب عالم الأثاث",
      "عرض أنيق للقطع المميزة",
      "أداء سريع وتوافق كامل مع الموبايل",
    ],
    challenge:
      "نقل روح الأصالة والفخامة في عرض قطع الأثاث عبر الإنترنت.",
    solution:
      "تصميم واجهة متوازنة بألوان دافئة وتنظيم واضح للأقسام.",
    steps: [
      {
        title: "تحديد الهوية",
        description: "اختيار ألوان البني والأبيض والخطوط المتناسقة.",
        duration: "2 أيام",
      },
      {
        title: "التطوير",
        description: "بناء الموقع وتنسيق عرض المنتجات.",
        duration: "3 أيام",
      },
      {
        title: "الاختبار",
        description: "ضبط العرض على كل الشاشات.",
        duration: "1 يوم",
      },
    ],
    results: [{ value: "100%", label: "متوافق مع جميع الشاشات" }],
    tools: ["React", "Tailwind CSS"],
    status: "delivered",
  },
];
