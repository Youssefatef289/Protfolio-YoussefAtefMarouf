# 🖼️ برومبت مودال المشروع (Project Case Study Modal)

> **الغرض:** عند الضغط على صورة أي مشروع في البورتفوليو، يفتح **مودال أنيق وسلس** يعرض تفاصيل المشروع كاملة: نظرة عامة، التحدي، الحل، **خطوات التنفيذ**، النتائج، ومعرض صور قابل للتكبير.
>
> **متكامل مع:** `PROMPT-YEHIA-STYLE-PORTFOLIO.md` — نفس الهوية (Neo-Brutalist كريمي/أسود/أصفر)، نفس الظلال والحدود والخطوط.

---

## 0) المراجعة — أصول المشاريع الموجودة

راجعت مجلد `img/project` بالكامل. الموجود فعلًا:

### مشاريع لها معرض صور كامل (Case Studies)

| # | المشروع | المجال | عدد الصور | ملاحظات من الصور |
|---|---|---|---|---|
| 1 | **El Geheny Real Estate Development** | عقارات / تطوير عقاري | 8 | موقع داكن + ذهبي فاخر، هيرو سينمائي، صفحة مشاريع بفلاتر أحياء، صفحة تفاصيل مشروع + فورم استفسار + حالة نجاح، **لوحة تحكم** (إحصائيات، إدارة مشاريع/مدونة/خدمات/فريق، جدول طلبات العملاء)، نسخة موبايل |
| 2 | **Al Hafni Farms — مزارع الحفني** | تجارة إلكترونية / لحوم وأغذية | 9 | متجر كحلي + سماوي، 133 منتج، تصنيفات (عروض، لحوم، مصنعات، دواجن، ألبان، جبن)، كروت منتج بالوزن والسعر، سلة، Checkout، تأكيد طلب، **ملخص طلب واتساب**، موبايل Bottom Nav |
| 3 | **Al Mostafa Meats — لحوم المصطفى** | تجارة إلكترونية / لحوم | 11 | متجر داكن، هيرو فيديو/صورة، منتجات، سلة، Checkout، ملخص واتساب (إجمالي 793 ج.م)، موبايل |
| 4 | **Lithioo Perfumes** | عطور / تجارة إلكترونية | 9 | متجر أبيض/أخضر هادئ، إنجليزي + تبديل عربي RTL، **208 منتج** و**19 ماركة**، شبكة ماركات، فلاتر أقسام (Men/Women/Original/Oriental/Various)، كروت بالنوتات والسعر، **Quick View Modal** بتقييم ونوتات وأزرار Order Now/Add to Cart، قسم Original Perfumes بكاروسيل، **لوحة تحكم** (Overview بإحصائيات ورسوم، Products بجدول ومفاتيح مخزون/تفعيل، Brands، Orders بحالات وCOD وExport CSV، Settings) |

### مشاريع بصورة واحدة (تحتاج معرضًا لاحقًا أو عرضًا مختصرًا)

| # | المشروع | المجال | الأسلوب البصري |
|---|---|---|---|
| 5 | **Al-Saad Company** | أنظمة أمان وإطفاء | أبيض/أزرق، صورة مهندس، CTA «استشارة مجانية» |
| 6 | **Al-Umara Real Estate** | تطوير عقاري | هيرو جوي سينمائي، برتقالي، «نصنع مجتمعات سكنية» |
| 7 | **Brilliant Home** | أثاث فاخر | داكن/ذهبي، «Brilliant Home»، صور أثاث |
| 8 | **Emaar** | استثمار عقاري | أبيض/ذهبي، صفحة هبوط تسويقية، أرقام تواصل |
| 9 | **Farouja — فروجة** | دواجن | أحمر/أصفر، ماسكوت كرتوني، «منتجات دواجن متميزة» |
| 10 | **Macello — ماتشيللو** | لحوم وجزارة | أحمر داكن/أسود، «لحوم يدوي فاخرة» |
| 11 | **Mariem El Swefy** | أزياء وإكسسوارات | وردي/بيج، «New Collection» |
| 12 | **Mix Kitchen** | مطابخ | داكن/ذهبي، «مطابخ فاخرة بتصاميم راقية» |
| 13 | **Profile Furniture** | أثاث | بني/أبيض، «حيث تحكي التحف قصتها» |

**التوصية:** المودال الكامل للمشاريع 1–4، والمشاريع 5–13 تعرض مودال مختصر (صورة + نظرة عامة + 3 خطوات + نتيجة) لحين توفر صور إضافية.

**ملاحظات QA على لقطات Lithioo (لازم تتصلح قبل ما تتحط في البورتفوليو):**

- **تعارض عدد الماركات:** Dashboard بيقول `Total Brands 16`، وصفحة Brands عنوانها `Brands (19)`، والمتجر بيعرض 19 ماركة → وحّد الرقم.
- **تعارض الأقسام:** المتجر بيعرض `ORIENTAL SECTION (44)` بينما الأدمن بيعرض `Oriental 0` → راجع مصدر العدّ.
- **الطلبات:** كلها `Cancelled` و`New Orders = 0`، والرسم البياني فاضي → دي بيانات تجريبية؛ إما تتنضّف أو تتشال من اللقطات.
- **Settings:** حقول `Address (English)` و`Address (Arabic)` فاضية رغم وجود `Map URL`.
- **زر `Receive`** ظاهر جنب طلبات `Cancelled` — مش منطقي؛ أخفيه أو غيّر الحالة.
- **الغلاف:** صورة `Lithioo Perfumes.png` الحالية (1914×940) مناسبة كغلاف، لكن الأفضل لقطة المتجر النظيفة من غير الـ Back button.

---

## 1) تجربة المستخدم (UX Flow)

```
ضغط على صورة المشروع
        ↓
[1] يظهر Overlay أسود 80% + المودال بحركة Scale/Fade ناعمة (0.35s)
        ↓
[2] المودال يفتح على «نظرة عامة» — صورة الغلاف + معلومات المشروع
        ↓
[3] شريط تبويبات ثابت أعلى جسم المودال (نظرة عامة / التحدي والحل / الخطوات / النتائج / المعرض)
        ↓
[4] المستخدم يتنقل داخل المودال بسلاسة (Scroll + Tabs + مؤشر تقدم)
        ↓
[5] ضغط على أي صورة في المعرض → Lightbox داخل المودال (أسهم + عداد)
        ↓
[6] Esc أو زر X → إغلاق سلس + إعادة الفوكس لصورة المشروع + إزالة ?project من الرابط
```

**قواعد أساسية:**

- الضغط على **الصورة نفسها** يفتح المودال (مش لازم زرار منفصل).
- `cursor: zoom-in` على صورة الكارت.
- عند الـ Hover: شريط أصفر أسفل الصورة مكتوب عليه `عرض المشروع` + سهم، مع `translateY` بسيط.
- المودال **لا يفتح في تاب جديد** ولا يعمل Reload.
- رابط قابل للمشاركة: `?project=el-geheny` — ولو المستخدم فتح الرابط مباشرة يفتح المودال تلقائيًا.
- زر الرجوع في المتصفح يغلق المودال (History API).

---

## 2) شكل المودال (Anatomy)

### 2.1 الـ Overlay

```tsx
className="fixed inset-0 z-[100] bg-black/80"
```

- بدون Blur (Neo-Brutalism).
- Fade in **200ms**.
- `onClick` على الـ Overlay يغلق المودال، و`onClick` داخل البانل `stopPropagation`.

### 2.2 البانل (Desktop)

```tsx
className="relative w-[min(1120px,calc(100vw-2rem))] max-h-[92dvh] overflow-hidden border-[3px] border-black bg-[#FAF4E6] shadow-[12px_12px_0_0_#000]"
```

- حواف **0**، حدود **3px**، ظل صلب **12px 12px**.
- مثبت في المنتصف: `flex items-center justify-center p-4`.
- ارتفاع أقصى `92dvh`، والمحتوى الداخلي هو الذي يعمل Scroll.

### 2.3 البانل (Mobile)

- يتحول إلى **Bottom Sheet** كامل الشاشة: `inset-0`, `h-[100dvh]`, `w-full`, بدون ظل، حدود علوية 3px فقط.
- حركة الدخول: `y: 100% → 0` بمدة **0.35s** `cubic-bezier(.22,1,.36,1)`.
- زر الإغلاق **44×44** ثابت أعلى اليسار (RTL) داخل الهيدر.

### 2.4 الهيدر (ثابت أعلى البانل)

```
[شارة التصنيف]  [اسم المشروع + سطر فرعي]        [زر X]
```

- `relative z-30 shrink-0 bg-[#FAF4E6] border-b-2 border-black px-5 py-4 sm:px-8 sm:py-5`.
- شارة التصنيف: أصفر، حدود 2px، نص 12px/900.
- العنوان: **24px موبايل / 34px ديسكتوب**، Cairo 900.
- سطر فرعي: `العميل · السنة · المجال` بحجم 13px رمادي.
- زر X: مربع **44×44** أصفر، حدود 2px، ظل `3px 2px`، Hover `rotate-90` + ظل أكبر.

### 2.5 شريط التبويبات (ثابت تحت الهيدر)

- 5 تبويبات: `نظرة عامة` / `التحدي والحل` / `الخطوات` / `النتائج` / `المعرض`.
- نص **14px/900**، حشو `10px 16px`، بدون Radius.
- النشط: خلفية سوداء + نص أبيض + خط أصفر سفلي 3px.
- غير النشط: شفاف + Hover خلفية `#E8E8E8`.
- على الموبايل: أفقي قابل للتمرير (`overflow-x-auto` + `scrollbar-hide`).
- يتحول إلى Scroll-Spy: يحدّد التبويب النشط حسب القسم الظاهر.

### 2.6 شريط تقدم القراءة

- خط أصفر **3px** أسفل شريط التبويبات، عرضه يزيد مع Scroll المودال.
- `scaleX` من 0 إلى 1 باستخدام `useScroll` + `useSpring` (Framer Motion).

### 2.7 جسم المودال

- `overflow-y-auto overscroll-contain`، حشو `20px` موبايل / `32px` ديسكتوب.
- Scrollbar مخصص: عرض 10px، Track `#E8E8E8`، Thumb أسود بحدود صفراء 2px.
- مسافة بين الأقسام: **48px**.

---

## 3) محتوى المودال — قسم بقسم

### 3.1 الغلاف + المعرض المصغر

- صورة الغلاف: `aspect-[16/9]`، حدود 3px، ظل `6px 4px`، `object-cover`.
- فوقها شارة حالة (مثال: `قيد التسليم` أو `مباشر`): أصفر/أسود.
- أسفلها شريط Thumbnails أفقي:
  - 6–8 صور، كل واحدة `96×64px`، حدود 2px.
  - النشطة: حدود صفراء 3px + `opacity-100`، غير النشطة `opacity-60`.
  - الضغط يغيّر الصورة الرئيسية بـ Crossfade **200ms**.
  - سهمان يمين/يسار للتمرير على الموبايل.

### 3.2 بطاقة المعلومات (Meta Grid)

شبكة **2×2** موبايل / **4×1** ديسكتوب، كل خلية:

```
العميل        المجال        السنة        الخدمات
El Geheny     عقارات        2025         تصميم + تطوير + لوحة تحكم
```

- كل خلية: حدود 2px، خلفية `#FAF8F5`، حشو 16px.
- التسمية 11px رمادي، القيمة 14px/900.

### 3.3 نظرة عامة

- عنوان القسم: `نظرة عامة` — 24px/900 + مربع أصفر 14×14 بجانبه.
- فقرة **16–18px**، `line-height: 1.9`، بحد أقصى `70ch`.
- 3 نقاط سريعة (Highlights) بشكل قائمة بعلامة ✓ صفراء.

### 3.4 التحدي والحل

- كارتان متجاورتان (عمود واحد موبايل):
  - **التحدي** — رقم `01` أصفر + عنوان + وصف.
  - **الحل** — رقم `02` أصفر + عنوان + وصف.
- كل كارت: حدود 2px، ظل `3px 2px`، حشو 20px، خلفية `#FAF8F5`.
- كارت الحل يتميز بحدود صفراء 3px أو شريط أصفر جانبي 6px.

### 3.5 خطوات التنفيذ (Timeline) — **قلب المودال**

تصميم **Timeline رأسي** بخط أسود 2px على يمين المحتوى (RTL):

```
[01] ●─┐  الاكتشاف وتحليل السوق
      │  وصف مختصر للخطوة…              [3 أيام]
      │
[02] ●─┤  بناء الهوية البصرية
      │  وصف…                            [5 أيام]
      │
[03] ●─┤  تصميم تجربة المستخدم
      │  …
      │
[04] ●─┤  التطوير والبرمجة
      │  …
      │
[05] ●─┘  الاختبار والإطلاق
         …
```

**المواصفات:**

- رقم الخطوة: دائرة **48×48px**، خلفية صفراء، حدود 2px، ظل `3px 2px`، خط **18px/900**.
- الخط الرأسي: `2px` أسود، يمر بين الدوائر.
- العنوان: **18px/900**، والوصف: **15px**، `line-height: 1.8`.
- مدة الخطوة: شارة صغيرة `bg-muted` بحدود 2px، نص 11px/900.
- **الحركة:** الخط الرأسي يُرسم تدريجيًا مع Scroll (`scaleY` من 0 → 1)، وكل خطوة تظهر `fade-up` بتأخير 80ms.
- على الديسكتوب: يمكن إضافة **Stepper أفقي** أعلى القسم يوضح التقدم (5 دوائر متصلة) — اختياري.
- آخر خطوة: الدائرة سوداء والنص أبيض (للتمييز).

### 3.6 النتائج

- 3 كروت أفقية (عمود واحد موبايل):
  - رقم كبير **40px/900** (أصفر على أسود أو أسود على أصفر).
  - تسمية **13px**.
- أمثلة: `6` مشاريع معروضة / `133` منتج / `3` خطوات للطلب.
- **لا تختلق أرقامًا** — استخدم أرقامًا موثقة أو `[ ]`.

### 3.7 المعرض الكامل

- شبكة **2 أعمدة موبايل / 3 أعمدة ديسكتوب**، `gap: 12px`.
- كل صورة: `aspect-video`، حدود 2px، Hover `scale-[1.03]` داخل حاوية `overflow-hidden` + أيقونة تكبير.
- الضغط يفتح **Lightbox**:
  - خلفية سوداء 95%.
  - صورة `max-h-[85vh]`، حدود 2px بيضاء.
  - أسهم يمين/يسار **48×48** صفراء، وعداد `3 / 8` أعلى اليمين.
  - Esc يقفل الـ Lightbox أولًا، ثم المودال.

### 3.8 CTA أسفل المودال

- شريط بخلفية سوداء، حشو 24px:
  - نص أبيض: `عايز مشروع بنفس الفكرة؟`
  - زر أصفر: `تواصل معي` + سهم.
- على الموبايل: عمودي، الزر بعرض كامل.

---

## 4) الحركة (Motion Spec)

```tsx
const overlay = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit:    { opacity: 0, transition: { duration: 0.15 } },
};

const panel = {
  hidden:  { opacity: 0, y: 32, scale: 0.98 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 26, mass: 0.9 },
  },
  exit: { opacity: 0, y: 16, scale: 0.99, transition: { duration: 0.18 } },
};

const mobilePanel = {
  hidden:  { y: "100%" },
  visible: { y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
  exit:    { y: "100%", transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};
```

**قواعد:**

- مدة الفتح **≤ 350ms**، والإغلاق **≤ 200ms**.
- لا Bounce مبالغ فيه — Spring ناعم فقط.
- `prefers-reduced-motion`: كل الحركات تصبح Fade فقط بدون Transform.
- عند فتح المودال: قفل Scroll الصفحة مع تعويض عرض الـ Scrollbar (`padding-right`) لمنع الاهتزاز.
- عند الإغلاق: إعادة الفوكس إلى العنصر الذي فتح المودال.

---

## 5) نموذج البيانات (TypeScript)

```ts
// src/content/projects.ts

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
  category: string;      // عقارات / تجارة إلكترونية / أثاث …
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
```

### 5.1 بيانات المشروع الأول — El Geheny

```ts
{
  slug: "el-geheny",
  title: "El Geheny Real Estate Development",
  category: "عقارات",
  client: "الجهيني للتطوير العقاري",
  year: "2025",
  services: ["تصميم UI/UX", "تطوير Next.js", "لوحة تحكم", "SEO"],
  cover: "/images/projects/el-geheny/cover.webp",
  gallery: [
    "/images/projects/el-geheny/home.webp",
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
    { title: "الاكتشاف وتحليل السوق", description: "جلسات مع فريق المبيعات لفهم دورة الشراء، دراسة 5 منافسين، وتحديد رحلة العميل من أول إعلان لحد الحجز.", duration: "3 أيام" },
    { title: "بناء الهوية الرقمية", description: "اختيار لوحة داكنة/ذهبية، تحديد الخطوط والأيقونات، وبناء نظام مكونات متسق يعكس فخامة المشاريع.", duration: "4 أيام" },
    { title: "تصميم تجربة المستخدم", description: "هيكلة الصفحات، تصميم صفحة المشاريع بفلاتر الأحياء، وصفحة التفاصيل مع المعرض ونموذج الاستفسار.", duration: "6 أيام" },
    { title: "التطوير والبرمجة", description: "تنفيذ الموقع بـ Next.js مع صفحات ديناميكية، تحسين السرعة، وربط النماذج بلوحة التحكم.", duration: "10 أيام" },
    { title: "لوحة التحكم", description: "بناء Dashboard لإدارة المشاريع والمدونة والخدمات والفريق، مع جدول طلبات العملاء وحالاتها.", duration: "5 أيام" },
    { title: "الاختبار والإطلاق", description: "اختبار على المتصفحات والموبايل، تحسين SEO، إعداد التحليلات، وتسليم فريق المبيعات.", duration: "3 أيام" },
  ],
  results: [
    { value: "6", label: "مشاريع معروضة" },
    { value: "8", label: "صفحات متكاملة" },
    { value: "100%", label: "إدارة محتوى بدون كود" },
  ],
  tools: ["Next.js", "Tailwind CSS", "Framer Motion", "لوحة تحكم مخصصة"],
  status: "live",
}
```

### 5.2 بيانات المشروع الثاني — Al Hafni Farms

```ts
{
  slug: "al-hafni-farms",
  title: "Al Hafni Farms — مزارع الحفني",
  category: "تجارة إلكترونية",
  client: "مزارع الحفني",
  year: "2025",
  services: ["متجر إلكتروني", "تصميم موبايل", "سلة وشراء", "طلبات واتساب"],
  cover: "/images/projects/al-hafni/cover.webp",
  gallery: [
    "/images/projects/al-hafni/home.webp",
    "/images/projects/al-hafni/products.webp",
    "/images/projects/al-hafni/product-mobile.webp",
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
    { title: "تحليل المنتجات والتصنيفات", description: "حصر 133 منتجًا وتقسيمها إلى 6 أقسام، وتحديد وحدات البيع (كيلو/نصف كيلو).", duration: "2 أيام" },
    { title: "هيكلة المتجر", description: "تخطيط الصفحات: الرئيسية، المنتجات، تفاصيل المنتج، السلة، الدفع، التأكيد.", duration: "2 أيام" },
    { title: "تصميم الواجهة", description: "هوية كحلية/سماوية، كروت منتج بصورة كبيرة وسعر واضح، وتجربة موبايل أولًا.", duration: "5 أيام" },
    { title: "تطوير المتجر", description: "بناء الكتالوج والفلاتر والسلة، مع تحسين الصور والسرعة.", duration: "8 أيام" },
    { title: "السلة والدفع", description: "اختيار الوزن، حساب الإجمالي، نموذج بيانات التوصيل، وصفحة تأكيد الطلب.", duration: "4 أيام" },
    { title: "ربط واتساب والإطلاق", description: "توليد ملخص طلب منسق وإرساله لواتساب المزرعة، ثم اختبار وإطلاق.", duration: "2 أيام" },
  ],
  results: [
    { value: "133", label: "منتج في المتجر" },
    { value: "6", label: "تصنيفات رئيسية" },
    { value: "3", label: "خطوات لإتمام الطلب" },
  ],
  tools: ["Next.js", "Tailwind CSS", "WhatsApp API", "Framer Motion"],
  status: "live",
}
```

### 5.3 بيانات المشروع الثالث — Lithioo Perfumes

```ts
{
  slug: "lithioo",
  title: "Lithioo Perfumes",
  category: "عطور",
  client: "Lithioo Perfumes",
  year: "2025",
  services: ["تصميم المتجر", "تطوير Next.js", "لوحة تحكم", "تكامل واتساب"],
  cover: "/images/projects/lithioo/cover.webp",
  gallery: [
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
    { title: "حصر الكتالوج والماركات", description: "تنظيم 208 منتجًا و19 ماركة، وتقسيمها إلى رجالي/نسائي/شرقي/متنوع/أصلي، وتوحيد أسماء المنتجات بالعربي والإنجليزي." },
    { title: "تصميم هوية المتجر", description: "لوحة بيضاء/خضراء هادئة، خطوط واضحة، وشعارات الماركات كعنصر بصري أساسي، مع دعم إنجليزي/عربي واتجاه RTL." },
    { title: "بناء صفحات التصفح", description: "صفحة المنتجات بفلاتر الأقسام والبحث، شبكة الماركات، قسم Original Perfumes بكاروسيل، وكروت تعرض النوتات والسعر." },
    { title: "Quick View وتجربة الشراء", description: "مودال تفاصيل المنتج: صورة بأسهم، تقييم، وصف، نوتات، المزايا، المخزون، وأزرار Order Now وAdd to Cart والمفضلة." },
    { title: "لوحة التحكم", description: "إدارة المنتجات (تفعيل/مخزون/نسخ/حذف)، الماركات، الطلبات بحالاتها (New/Preparing/Shipped/Received/Cancelled) وCOD، والإعدادات وروابط السوشيال." },
    { title: "الاختبار والإطلاق", description: "اختبار المتجر واللوحة، تحسين صور المنتجات والسرعة، ربط زر الطلب بواتساب، ومراجعة تجربة الموبايل." },
  ],
  results: [
    { value: "208", label: "منتج في المتجر" },
    { value: "19", label: "ماركة" },
    { value: "5", label: "أقسام رئيسية" },
  ],
  tools: ["Next.js", "Tailwind CSS", "لوحة تحكم مخصصة", "WhatsApp API"],
  status: "live",
}
```

> **ملاحظة:** الـ **Quick View** في Lithioo هو أقرب مرجع بصري لمودال المشروع بتاعنا — نفس الفكرة: صورة يسار/يمين، تفاصيل، أزرار، وإغلاق X، لكن مودال المشروع هيبقى أعرض وفيه تبويبات وTimeline.

### 5.4 باقي المشاريع

أضفها بنفس الشكل، بصورة غلاف واحدة و`gallery: [cover]`، و3 خطوات ونتيجة واحدة. استخدم الجدول في القسم 0 لكتابة الوصف الصحيح لكل مجال، ولا تختلق أرقامًا.

---

## 6) كود التنفيذ (جاهز للنسخ)

### 6.1 زر/كارت المشروع

```tsx
// src/components/projects/ProjectCard.tsx
"use client";

import Image from "next/image";
import { ArrowLeft, Maximize2 } from "lucide-react";

type Props = {
  project: {
    slug: string;
    title: string;
    category: string;
    cover: string;
  };
  onOpen: (slug: string) => void;
};

export function ProjectCard({ project, onOpen }: Props) {
  return (
    <article className="group border-2 border-black bg-[#FAF8F5] shadow-[3px_2px_0_0_#000] transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_4px_0_0_#000]">
      <button
        type="button"
        onClick={() => onOpen(project.slug)}
        aria-label={`عرض تفاصيل مشروع ${project.title}`}
        className="relative block w-full cursor-zoom-in overflow-hidden border-b-2 border-black"
      >
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={project.cover}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        {/* شارة التصنيف */}
        <span className="absolute start-3 top-3 border-2 border-black bg-[#FACC14] px-2.5 py-1 text-[11px] font-black text-black shadow-[2px_2px_0_0_#000]">
          {project.category}
        </span>

        {/* أيقونة تكبير */}
        <span className="absolute end-3 top-3 flex size-9 items-center justify-center border-2 border-black bg-white opacity-0 shadow-[2px_2px_0_0_#000] transition-opacity group-hover:opacity-100">
          <Maximize2 className="size-4" />
        </span>

        {/* شريط سفلي عند الهوفر */}
        <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-[#FACC14] px-4 py-2.5 text-sm font-black text-black transition-transform duration-200 group-hover:translate-y-0">
          عرض المشروع
          <ArrowLeft className="size-4 rtl:-scale-x-100" />
        </span>
      </button>

      <div className="p-4">
        <h3 className="text-lg font-black tracking-tight">{project.title}</h3>
        <p className="mt-1 text-sm text-black/60">اضغط على الصورة لعرض التفاصيل والخطوات</p>
      </div>
    </article>
  );
}
```

### 6.2 المودال الكامل

```tsx
// src/components/projects/ProjectModal.tsx
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import type { Project } from "@/content/projects";

const TABS = [
  { id: "overview", label: "نظرة عامة" },
  { id: "challenge", label: "التحدي والحل" },
  { id: "steps", label: "الخطوات" },
  { id: "results", label: "النتائج" },
  { id: "gallery", label: "المعرض" },
] as const;

type Props = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: Props) {
  const [active, setActive] = useState<string>("overview");
  const [image, setImage] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({ container: bodyRef });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  /* قفل تمرير الصفحة + إعادة الفوكس */
  useEffect(() => {
    if (!project) return;
    lastFocused.current = document.activeElement as HTMLElement;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      lastFocused.current?.focus();
    };
  }, [project]);

  /* Esc + الأسهم */
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightbox !== null) setLightbox(null);
        else onClose();
      }
      if (lightbox !== null && project.gallery.length > 1) {
        if (e.key === "ArrowRight") setLightbox((i) => ((i ?? 0) + 1) % project.gallery.length);
        if (e.key === "ArrowLeft") setLightbox((i) => ((i ?? 0) - 1 + project.gallery.length) % project.gallery.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, lightbox, onClose]);

  /* Focus trap */
  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const nodes = panelRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  /* Scroll-spy */
  useEffect(() => {
    if (!project) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // الـ id في الـ DOM هو "project-overview" والتبويب id هو "overview"
            setActive(entry.target.id.replace("project-", ""));
          }
        });
      },
      { root: bodyRef.current, rootMargin: "-35% 0px -55% 0px" }
    );
    TABS.forEach(({ id }) => {
      const el = document.getElementById(`project-${id}`);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [project]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(`project-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-0 sm:p-4"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            onKeyDown={onKeyDown}
            onClick={(e) => e.stopPropagation()}
            variants={{
              hidden: { opacity: 0, y: 32, scale: 0.98 },
              visible: {
                opacity: 1, y: 0, scale: 1,
                transition: { type: "spring", stiffness: 260, damping: 26, mass: 0.9 },
              },
              exit: { opacity: 0, y: 16, scale: 0.99, transition: { duration: 0.18 } },
            }}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative flex h-[100dvh] w-full flex-col overflow-hidden border-black bg-[#FAF4E6] outline-none sm:h-auto sm:max-h-[92dvh] sm:w-[min(1120px,calc(100vw-2rem))] sm:border-[3px] sm:shadow-[12px_12px_0_0_#000]"
          >
            {/* ===== الهيدر ===== */}
            {/* الهيدر والتبويبات خارج منطقة الـ Scroll، فمش محتاجين sticky */}
            <header className="relative z-30 shrink-0 border-b-2 border-black bg-[#FAF4E6] px-5 py-4 sm:px-8 sm:py-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-block border-2 border-black bg-[#FACC14] px-2.5 py-1 text-[11px] font-black text-black shadow-[2px_2px_0_0_#000]">
                    {project.category}
                  </span>
                  <h2 id="project-title" className="mt-2 text-2xl font-black leading-tight tracking-tight sm:text-[34px]">
                    {project.title}
                  </h2>
                  <p className="mt-1 text-[13px] text-black/60">
                    {project.client} · {project.year} · {project.services.slice(0, 2).join(" · ")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="إغلاق"
                  className="flex size-11 shrink-0 items-center justify-center border-2 border-black bg-[#FACC14] shadow-[3px_2px_0_0_#000] transition hover:rotate-90 hover:shadow-[6px_4px_0_0_#000] active:translate-x-px active:translate-y-px active:shadow-none"
                >
                  <X className="size-5" />
                </button>
              </div>
            </header>

            {/* ===== التبويبات + التقدم ===== */}
            {/* ثابتة بطبيعتها لأنها شقيقة لمنطقة الـ Scroll داخل flex column */}
            <nav className="relative z-20 shrink-0 border-b-2 border-black bg-[#FAF4E6]">
              <div className="flex gap-1 overflow-x-auto px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => scrollTo(tab.id)}
                    className={`shrink-0 border-2 px-3 py-2 text-[13px] font-black transition-colors sm:px-4 sm:text-sm ${
                      active === tab.id
                        ? "border-black bg-black text-white"
                        : "border-transparent hover:border-black hover:bg-[#E8E8E8]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <motion.div className="h-[3px] origin-right bg-[#FACC14]" style={{ scaleX: progress }} />
            </nav>

            {/* ===== الجسم ===== */}
            <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-8">
              {/* الغلاف + المصغرات */}
              <section id="project-overview" className="scroll-mt-32">
                <div className="relative overflow-hidden border-[3px] border-black shadow-[6px_4px_0_0_#000]">
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={project.gallery[image] ?? project.cover}
                      alt={`${project.title} — صورة ${image + 1}`}
                      fill
                      sizes="(min-width: 1024px) 1000px, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {project.gallery.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setImage(i)}
                      aria-label={`صورة ${i + 1}`}
                      className={`relative h-16 w-24 shrink-0 overflow-hidden border-2 transition ${
                        i === image ? "border-[#FACC14] opacity-100" : "border-black opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image src={src} alt="" fill sizes="96px" className="object-cover" />
                    </button>
                  ))}
                </div>

                {/* المعلومات */}
                <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    ["العميل", project.client],
                    ["المجال", project.category],
                    ["السنة", project.year],
                    ["الخدمات", project.services.join(" + ")],
                  ].map(([k, v]) => (
                    <div key={k} className="border-2 border-black bg-[#FAF8F5] p-3">
                      <dt className="text-[11px] text-black/50">{k}</dt>
                      <dd className="mt-1 text-sm font-black leading-snug">{v}</dd>
                    </div>
                  ))}
                </dl>

                {/* نظرة عامة */}
                <div className="mt-10">
                  <SectionTitle>نظرة عامة</SectionTitle>
                  <p className="mt-3 max-w-[70ch] text-base leading-[1.9] sm:text-lg">{project.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-[15px]">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center border-2 border-black bg-[#FACC14]">
                          <Check className="size-3" />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* التحدي والحل */}
              <section id="project-challenge" className="mt-12 scroll-mt-32">
                <SectionTitle>التحدي والحل</SectionTitle>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="border-2 border-black bg-[#FAF8F5] p-5 shadow-[3px_2px_0_0_#000]">
                    <NumberChip>01</NumberChip>
                    <h3 className="mt-3 text-lg font-black">التحدي</h3>
                    <p className="mt-2 text-[15px] leading-[1.8]">{project.challenge}</p>
                  </div>
                  <div className="border-[3px] border-black border-s-[6px] border-s-[#FACC14] bg-[#FAF8F5] p-5 shadow-[3px_2px_0_0_#000]">
                    <NumberChip>02</NumberChip>
                    <h3 className="mt-3 text-lg font-black">الحل</h3>
                    <p className="mt-2 text-[15px] leading-[1.8]">{project.solution}</p>
                  </div>
                </div>
              </section>

              {/* الخطوات */}
              <section id="project-steps" className="mt-12 scroll-mt-32">
                <SectionTitle>خطوات التنفيذ</SectionTitle>
                <ol className="relative mt-5 space-y-6 border-s-2 border-black ps-6 sm:ps-8">
                  {project.steps.map((step, i) => (
                    <motion.li
                      key={step.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.35, delay: i * 0.05 }}
                      className="relative"
                    >
                      <span
                        className={`absolute -start-6 top-0 flex size-12 items-center justify-center border-2 border-black text-lg font-black shadow-[3px_2px_0_0_#000] sm:-start-8 ${
                          i === project.steps.length - 1 ? "bg-black text-white" : "bg-[#FACC14] text-black"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-black">{step.title}</h3>
                        {step.duration && (
                          <span className="border-2 border-black bg-[#E8E8E8] px-2 py-0.5 text-[11px] font-black">
                            {step.duration}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-[15px] leading-[1.8] text-black/75">{step.description}</p>
                    </motion.li>
                  ))}
                </ol>
              </section>

              {/* النتائج */}
              <section id="project-results" className="mt-12 scroll-mt-32">
                <SectionTitle>النتائج</SectionTitle>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {project.results.map((r) => (
                    <div key={r.label} className="border-2 border-black bg-[#FACC14] p-5 shadow-[3px_2px_0_0_#000]">
                      <p className="text-[40px] font-black leading-none">{r.value}</p>
                      <p className="mt-2 text-[13px] font-bold">{r.label}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* المعرض */}
              <section id="project-gallery" className="mt-12 scroll-mt-32">
                <SectionTitle>معرض الصور</SectionTitle>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {project.gallery.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setLightbox(i)}
                      className="group relative aspect-video overflow-hidden border-2 border-black bg-[#E8E8E8] shadow-[3px_2px_0_0_#000] transition hover:-translate-y-0.5 hover:shadow-[6px_4px_0_0_#000]"
                    >
                      <Image src={src} alt={`${project.title} — ${i + 1}`} fill sizes="(min-width: 640px) 33vw, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                    </button>
                  ))}
                </div>
              </section>

              {/* CTA */}
              <section className="mt-12 border-2 border-black bg-black p-6 text-white">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="text-xl font-black">عايز مشروع بنفس الفكرة؟</p>
                  <a
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 border-[3px] border-black bg-[#FACC14] px-6 py-3 text-base font-black text-black shadow-[6px_4px_0_0_#000] transition hover:-translate-y-0.5 hover:shadow-[8px_6px_0_0_#000] active:translate-x-px active:translate-y-px active:shadow-none sm:w-auto"
                  >
                    تواصل معي
                    <ArrowLeft className="size-4 rtl:-scale-x-100" />
                  </a>
                </div>
              </section>
            </div>

            {/* ===== Lightbox ===== */}
            <AnimatePresence>
              {lightbox !== null && (
                <motion.div
                  className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setLightbox(null)}
                >
                  <span className="absolute end-4 top-4 border-2 border-white px-3 py-1 text-sm font-black text-white">
                    {lightbox + 1} / {project.gallery.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label="إغلاق المعرض"
                    className="absolute start-4 top-4 flex size-11 items-center justify-center border-2 border-black bg-[#FACC14] text-black shadow-[3px_2px_0_0_#000]"
                  >
                    <X className="size-5" />
                  </button>

                  <div className="relative h-[75vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
                    <Image src={project.gallery[lightbox]} alt="" fill sizes="100vw" className="object-contain" />
                  </div>

                  <div className="mt-4 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      aria-label="السابق"
                      onClick={() => setLightbox((i) => ((i ?? 0) - 1 + project.gallery.length) % project.gallery.length)}
                      className="flex size-12 items-center justify-center border-2 border-black bg-[#FACC14] text-black shadow-[3px_2px_0_0_#000]"
                    >
                      <ArrowRight className="size-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="التالي"
                      onClick={() => setLightbox((i) => ((i ?? 0) + 1) % project.gallery.length)}
                      className="flex size-12 items-center justify-center border-2 border-black bg-[#FACC14] text-black shadow-[3px_2px_0_0_#000]"
                    >
                      <ArrowLeft className="size-5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="size-3.5 border-2 border-black bg-[#FACC14]" />
      <h2 className="text-xl font-black tracking-tight sm:text-2xl">{children}</h2>
    </div>
  );
}

function NumberChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex size-8 items-center justify-center border-2 border-black bg-[#FACC14] text-sm font-black shadow-[3px_2px_0_0_#000]">
      {children}
    </span>
  );
}
```

### 6.3 إدارة الفتح + الرابط

```tsx
// src/components/projects/ProjectsSection.tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import { projects } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function ProjectsSection() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const active = projects.find((p) => p.slug === openSlug) ?? null;

  /* فتح من الرابط */
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("project");
    if (slug && projects.some((p) => p.slug === slug)) setOpenSlug(slug);
  }, []);

  const open = useCallback((slug: string) => {
    setOpenSlug(slug);
    const url = new URL(window.location.href);
    url.searchParams.set("project", slug);
    window.history.pushState({ project: slug }, "", url);
  }, []);

  const close = useCallback(() => {
    setOpenSlug(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.pushState({}, "", url);
  }, []);

  /* زر الرجوع يقفل المودال */
  useEffect(() => {
    const onPop = () => {
      const slug = new URLSearchParams(window.location.search).get("project");
      setOpenSlug(slug && projects.some((p) => p.slug === slug) ? slug : null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <section className="bg-[#FAF4E6] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2.5">
          <span className="h-3.5 w-11 border-2 border-black bg-[#FACC14]" />
          <p className="text-sm font-black">أعمال مختارة</p>
        </div>
        <h2 className="mt-3 text-[1.65rem] font-black leading-[1.55] tracking-tight sm:text-4xl md:text-5xl">
          مشاريع حقيقية بنتائج حقيقية
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} onOpen={open} />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={close} />
    </section>
  );
}
```

---

## 7) التفاصيل البصرية الإلزامية

| العنصر | القيمة |
|---|---|
| خلفية المودال | `#FAF4E6` |
| خلفية الأقسام الداخلية | `#FAF8F5` |
| حدود | `2px` عادي / `3px` للغلاف والبانل |
| ظل البانل | `12px 12px 0 #000` |
| ظل الكروت | `3px 2px 0 #000` |
| ظل الغلاف | `6px 4px 0 #000` |
| الأصفر | `#FACC14` |
| الأسود | `#0D0D0D` |
| Radius | `0` في كل العناصر |
| عنوان المودال | 24px موبايل / 34px ديسكتوب / 900 |
| عنوان القسم | 20px / 900 + مربع أصفر |
| النص | 15–18px / 400–500 / `line-height 1.8–1.9` |
| أقصى عرض للمحتوى | 1120px |
| المسافة بين الأقسام | 48px |

**ممنوع:** Blur, Gradient, Radius, ظل ناعم, ألوان إضافية, أيقونات ملونة.

---

## 8) الوصول (Accessibility)

- `role="dialog"` + `aria-modal="true"` + `aria-labelledby`.
- Focus trap داخل المودال، و`Esc` يغلق.
- إعادة الفوكس للعنصر الذي فتح المودال بعد الإغلاق.
- `aria-label` لكل زر (إغلاق، سابق، تالي، صورة رقم كذا).
- الصور الزخرفية `alt=""`، وصور المحتوى `alt` وصفي.
- تباين AA على الأقل.
- `prefers-reduced-motion`: تحويل كل الحركات إلى Fade.
- الصفحة خلف المودال: `aria-hidden="true"` أو `inert` (اختياري لكن مستحسن).

---

## 9) الأداء

- حوّل صور المشاريع إلى **WebP** بعرض أقصى **1600px** وجودة **80**.
- استخدم `next/image` مع `sizes` مناسبة.
- حمّل صور المعرض بـ `loading="lazy"` (عدا الغلاف `priority`).
- لا تحمّل صور الـ Lightbox مسبقًا — عند الطلب فقط.
- المودال يُحمّل بـ `dynamic(() => import(...), { ssr: false })` لتقليل الحزمة الأولية.

```tsx
const ProjectModal = dynamic(() => import("./ProjectModal").then((m) => m.ProjectModal), { ssr: false });
```

---

## 10) معايير القبول

- [ ] الضغط على صورة المشروع يفتح المودال فورًا بدون Reload.
- [ ] حركة الفتح ناعمة ≤ 350ms، والإغلاق ≤ 200ms.
- [ ] المودال يعمل Full-screen على الموبايل وCentered على الديسكتوب.
- [ ] شريط التبويبات ثابت أعلى جسم المودال ويعمل Scroll-Spy.
- [ ] خط تقدم أصفر يتحرك مع الـ Scroll.
- [ ] خطوات التنفيذ تظهر كـ Timeline مع رسم تدريجي.
- [ ] كل صورة في المعرض تفتح Lightbox بأسهم وعداد.
- [ ] Esc يقفل الـ Lightbox أولًا ثم المودال.
- [ ] `?project=slug` يفتح المودال مباشرة، وزر الرجوع يقفله.
- [ ] Focus trap + إعادة الفوكس + قفل Scroll الصفحة.
- [ ] لا يوجد Scroll أفقي على 360px.
- [ ] كل الحدود 2/3px، وكل الظلال صلبة، وكل الحواف 0.
- [ ] الصور WebP ومحسّنة، وLighthouse ≥ 90.

---

## 11) خريطة الصور (Assets Map)

انسخ الصور من `img/project/` إلى `public/images/projects/<slug>/` بهذه الأسماء:

### el-geheny
| الأصل | الاسم الجديد |
|---|---|
| `El Geheny Real Estate Development – Home Page.png` | `cover.webp` |
| `… – Project.png` | `projects.webp` |
| `… – Project Details.png` | `project-details.webp` |
| `… – Inquiry Form.png` | `inquiry-form.webp` |
| `… – Inquiry Success.png` | `inquiry-success.webp` |
| `… – Mobile Home Page.png` | `mobile.webp` |
| `… – Admin Dashboard.png` | `admin-dashboard.webp` |
| `… – Customer Inquiries Dashboard.png` | `admin-inquiries.webp` |

### al-hafni
| الأصل | الاسم الجديد |
|---|---|
| `project Mazara al hfny/Home Page - Desktop.png` | `cover.webp` |
| `…/Products Page - Desktop.png` | `products.webp` |
| `…/Products Page - Mobile.png` | `product-mobile.webp` |
| `…/Add to Cart - Mobile.png` | `add-to-cart.webp` |
| `…/Shopping Cart - Mobile (2).png` | `cart.webp` |
| `…/Checkout - Delivery Details - Mobile (2).png` | `checkout.webp` |
| `…/Order Confirmation - Mobile.png` | `order-confirmation.webp` |
| `…/WhatsApp Order Summary.png` | `whatsapp-order.webp` |
| `…/Home Page - Mobile.png` | `mobile-home.webp` |

### al-mostafa
| الأصل | الاسم الجديد |
|---|---|
| `al-mustafa-meats/Home Page - Desktop.png` | `cover.webp` |
| `…/Home Page - Mobile.png` | `mobile-home.webp` |
| `…/Products Page - Desktop.png` | `products.webp` |
| `…/Products Page - Desktop (2).png` | `products-2.webp` |
| `…/Products Page - Mobile.png` | `products-mobile.webp` |
| `…/Add to Cart - Mobile (2).png` | `add-to-cart.webp` |
| `…/Shopping Cart - Mobile (2).png` | `cart.webp` |
| `…/Checkout - Delivery Details - Mobile (1).png` | `checkout-1.webp` |
| `…/Checkout - Delivery Details - Mobile (2).png` | `checkout.webp` |
| `…/WhatsApp Order Summary.png` | `whatsapp-order.webp` |

### lithioo
| الأصل | الاسم الجديد |
|---|---|
| `Lithioo Perfumes.png` (الغلاف الحالي) | `cover.webp` |
| لقطة صفحة المنتجات — «Our Products» + شبكة الماركات | `products.webp` |
| لقطة «All Products» — 208 منتج | `all-products.webp` |
| لقطة شبكة «Our Brands» — 19 ماركة | `brands.webp` |
| لقطة Quick View لمنتج (Afnan 9 PM Elixir) | `quick-view.webp` |
| لقطة قسم «Original Perfumes» بالكاروسيل | `originals.webp` |
| لقطة Admin — Overview / Dashboard | `admin-dashboard.webp` |
| لقطة Admin — Products | `admin-products.webp` |
| لقطة Admin — Brands | `admin-brands.webp` |
| لقطة Admin — Orders | `admin-orders.webp` |
| لقطة Admin — Settings | `admin-settings.webp` |

> صور Lithioo الجديدة وصلت في المحادثة كسكرين شوتس — احفظها يدويًا في `img/project/lithioo/` بنفس الأسماء أعلاه قبل التحويل، لأني مش بقدر أكتب ملفات صور من الشات.

### باقي المشاريع (غلاف واحد)
`al-saad` · `al-umara` · `brilliant-home` · `emaar` · `farouja` · `macello` · `mariem-elswefy` · `mix-kitchen` · `profile-furniture`

---

## 12) ملاحظات تنفيذية

1. المودال **Client Component** بالكامل (`"use client"`).
2. لا تضع `ProjectModal` داخل `map` — مرة واحدة فقط في القسم.
3. استخدم `AnimatePresence` حول المودال وإلا لن تعمل حركة الإغلاق.
4. تأكد أن `bodyRef` هو عنصر الـ Scroll الفعلي حتى يعمل `useScroll` والـ Scroll-Spy.
5. لو المشروع لا يملك إلا صورة واحدة، أخفِ شريط المصغرات وأسهم الـ Lightbox.
6. أضف `loading="lazy"` لكل الصور داخل المودال ما عدا الغلاف.
7. اختبر على 360px / 768px / 1440px.
8. راجع كل نص عربي للتأكد من عدم وجود لاتينية مقلوبة داخل RTL.
9. **مهم:** أسماء ملفات El Geheny تحتوي على **en dash** (`–` U+2013) وليس hyphen عادي. عند النسخ في PowerShell استخدم `-LiteralPath` أو انسخ من Explorer، وإلا هتفشل الأوامر.
10. الهيدر والتبويبات **خارج** عنصر الـ Scroll (أشقاء داخل `flex-col`)، فمتضفش `sticky` ولا `top-[...]` — ده كان بيكسر الارتفاع على الموبايل.
11. الـ Scroll-Spy يقارن `entry.target.id` بعد إزالة بادئة `project-`، وإلا التبويب النشط مش هيتحدّث أبدًا.
12. شريط التقدم `origin-right` في RTL عشان يتحرك من اليمين للشمال.

---

## 13) نسخة مختصرة (لو الأداة عندها حد توكنز)

```
ابنِ مودال مشروع (Project Case Study Modal) متكامل مع بورتفوليو Neo-Brutalist عربي RTL:

التشغيل: الضغط على صورة المشروع يفتح مودال فورًا (بدون Reload)، مع cursor:zoom-in،
ورابط ?project=slug قابل للمشاركة، وزر الرجوع في المتصفح يقفل المودال.

الشكل: Overlay أسود 80% (بدون blur). بانل خلفية #FAF4E6، حدود 3px سوداء، ظل 12px 12px 0 #000،
Radius = 0، أقصى عرض 1120px، أقصى ارتفاع 92dvh. موبايل: Bottom Sheet كامل الشاشة.

الهيدر: شارة تصنيف صفراء (#FACC14) + اسم المشروع 34px/900 + سطر (العميل · السنة · المجال) + زر X
مربع 44px أصفر يلف 90° عند الهوفر.

تحته شريط 5 تبويبات (نظرة عامة / التحدي والحل / الخطوات / النتائج / المعرض) + خط تقدم أصفر 3px
يتحرك مع Scroll (useScroll + useSpring، origin-right).

المحتوى:
- غلاف 16:9 + شريط Thumbnails (النشط بحدود صفراء).
- شبكة معلومات 4 خلايا (العميل/المجال/السنة/الخدمات) حدود 2px.
- نظرة عامة + 3 Highlights بعلامة ✓ صفراء.
- التحدي والحل: كارتان، كارت الحل بشريط أصفر جانبي 6px.
- خطوات التنفيذ: Timeline رأسي، دوائر 48px صفراء بظل 3px 2px، آخر خطوة سوداء،
  ظهور تدريجي fade-up لكل خطوة.
- النتائج: 3 كروت صفراء بأرقام 40px/900.
- المعرض: شبكة 3 أعمدة → Lightbox أسود 95% بأسهم 48px صفراء وعداد.
- CTA أسود: «عايز مشروع بنفس الفكرة؟» + زر أصفر «تواصل معي».

الحركة: فتح Spring ناعم ≤350ms، إغلاق ≤200ms، stagger 60ms،
prefers-reduced-motion → Fade فقط.

الوصول: role=dialog + aria-modal + aria-labelledby، Focus trap، Esc يقفل الـ Lightbox أولًا
ثم المودال، إعادة الفوكس، قفل Scroll الصفحة مع تعويض عرض الـ Scrollbar.

البيانات: src/content/projects.ts بنوع Project (slug,title,category,client,year,services,
cover,gallery,summary,highlights,challenge,solution,steps,results,tools,status).

المشاريع: el-geheny (8 صور)، al-hafni (9 صور)، al-mostafa (11 صورة)، lithioo (9 صور)، والباقي غلاف واحد.
لا تختلق أرقامًا. حوّل الصور لـ WebP ≤1600px واستخدم next/image + dynamic import للمودال.
```\

---
**ابدأ التنفيذ الآن:** اربط صور المشاريع، أضف بيانات المشاريع الأربعة كاملة، ثم نفّذ المودال، ثم راجع قائمة القبول بندًا بندًا.
