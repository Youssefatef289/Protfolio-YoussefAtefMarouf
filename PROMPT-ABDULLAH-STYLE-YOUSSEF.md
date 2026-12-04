# 🎯 برومبت إعادة بناء بورتفوليو يوسف — على طريقة موقع عبدالله جمعة

> **المرجع:** `https://gomaatech-alpha.vercel.app/`
> **الهدف:** نفس الإحساس والبنية والألوان والحركة — لكن باسم يوسف عاطف معروف وصوره ومشاريعه وأرقامه.
> **اللغة:** عربي RTL بالكامل.
> **الحالة:** برومبت تنفيذ — ابدأ من القسم 0 وامشِ بالترتيب.

---

## 0) ما تمت مراجعته من الموقع المرجعي (ملخص تنفيذي)

| العنصر | ما وجدناه |
|---|---|
| الخلفية (فاتح) | `#FAF4E6` كريمي |
| الخلفية (داكن) | `#000000` أسود نقي |
| اللون المميز | `#F05246` مرجاني/أحمر (مش أصفر) |
| الكروت | `#F2E9D6` فاتح · `#EBE0C8` محدد · `#121217` داكن |
| النص | `#161619` / `#111` · فاتح ثانوي `#3C3832` · خافت `#6B6B66` |
| الحدود | `rgba(22,22,25,0.08)` فاتح · `rgba(255,255,255,0.20)` داكن |
| Radius | **0px في كل حاجة** |
| الخطوط | **Cairo** (300–900) للعربي · **DM Mono** للأرقام والليبلات · **DotGothic16** للوجو |
| التوقيع البصري | خط فرشاة أحمر تحت كلمة واحدة في كل عنوان |
| التخطيط | `max-w-[1440px]` + حشو `20 / 40 / 72 / 80 / 96px` |
| السكشنات | Hero → Tools → Skills/Systems → Projects (سلايدر أفقي) → About → Companies → Contact/Pricing → Footer |
| الأيقونات | أيقونات براند أصلية (Simple Icons) مش أيقونات عامة |

**القرار:** نأخذ من الموقع: الهيرو، الأدوات، ما أقدمه والأنظمة، سلايدر المشاريع، مين عبدالله (تتحول لمين يوسف)، شريط الشركات، لنتحدث معاً بالأسعار، الفوتر، الوضع الليلي. **نستبعد:** النافبار (يبقى اللوجو فقط)، سكشن «شاشات الأعمال» (Showcase)، وصفحة التحديثات.

---

## 1) الهوية ونظام التصميم (Design Tokens)

### 1.1 الألوان — الوضع الفاتح

```css
:root {
  --bg:            #FAF4E6;   /* خلفية الصفحة */
  --surface:       #F2E9D6;   /* الكروت */
  --surface-2:     #EBE0C8;   /* الكارت المحدد / hover */
  --ink:           #161619;   /* النص الأساسي */
  --ink-soft:      #3C3832;   /* نص ثانوي */
  --muted:         #6B6B66;   /* نص خافت */
  --muted-2:       #5C574E;
  --accent:        #F05246;   /* الأحمر المرجاني */
  --accent-hover:  #DC4438;
  --accent-soft:   rgba(240, 82, 70, 0.12);
  --border:        rgba(22, 22, 25, 0.08);
  --border-strong: rgba(22, 22, 25, 0.20);
  --on-accent:     #FFFFFF;
  --radius:        0px;
}
```

### 1.2 الألوان — الوضع الداكن

```css
.dark {
  --bg:            #000000;
  --surface:       #121217;
  --surface-2:     #141416;
  --ink:           #F1F1EF;
  --ink-soft:      #D8D8D3;
  --muted:         #B8B8B2;
  --muted-2:       #9E9E98;
  --accent:        #F05246;
  --accent-hover:  #FF6459;
  --accent-soft:   rgba(240, 82, 70, 0.16);
  --border:        rgba(255, 255, 255, 0.20);
  --border-strong: rgba(255, 255, 255, 0.30);
  --on-accent:     #FFFFFF;
}
```

### 1.3 الخطوط

```css
/* Cairo — كل النصوص العربية والعناوين */
--font-sans: "Cairo", "Inter", system-ui, sans-serif;
/* DM Mono — الأرقام، العدادات، الليبلات اللاتينية */
--font-mono: "DM Mono", ui-monospace, monospace;
/* DotGothic16 — اللوجو النصي فقط (YA.) */
--font-dot: "DotGothic16", "basis33", monospace;
```

**المقاسات:**

| العنصر | موبايل | تابلت | ديسكتوب |
|---|---|---|---|
| H1 (الهيرو) | 38–44px | 62px | 72–80px / 900 / `line-height 1.12` |
| H2 (عنوان سكشن) | 22–26px | 32–38px | 38–54px / 900 / `1.14` |
| H3 (كارت) | 18–20px | 22px | 24px / 800 |
| نص أساسي | 15.5px | 18px | 19–20px / `1.65` |
| نص كارت | 13px | 14px | 14px / `1.6` |
| ليبل / Eyebrow | 12px | 12px | 13px / 600 / `tracking-wider` |
| أرقام (Mono) | 12px | 13px | 13px |

### 1.4 التوقيع البصري — خط الفرشاة الأحمر

SVG واحد يتكرر تحت كلمة واحدة في كل عنوان (الكلمة الأخيرة أو المميزة):

```tsx
export function Brush({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 18"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-0 w-full -bottom-1 h-3 sm:h-3.5 ${className}`}
    >
      <path
        d="M 4 11 Q 110 5 216 10"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}
```

**الاستخدام:** `<span className="relative inline-block"><span className="relative z-10">مختارة</span><Brush /></span>`
**قاعدة:** خط واحد فقط في العنوان — مش أكتر.

### 1.5 الـ Eyebrow (ليبل السكشن)

```
[● أحمر نابض]  02 / الأدوات والتقنيات البرمجية
```

```tsx
<div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[var(--surface)] mb-4">
  <span className="size-2 bg-[var(--accent)] animate-pulse" />
  <span className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-wider text-[var(--accent)]">
    02 / الأدوات والتقنيات البرمجية
  </span>
</div>
```

### 1.6 مؤشر السكشن الجانبي (اختياري لكنه موجود في المرجع)

خطوط رأسية قصيرة على يمين الشاشة (RTL)، عددها = عدد السكشنات، النشط أحمر أطول من الباقي. يتحرك مع الـ Scroll عبر `IntersectionObserver`.

### 1.7 الخلفية الشبكية في الهيرو

شبكة رقيقة جدًا خلف الهيرو:

```css
.hero-grid {
  background-image:
    linear-gradient(to right, var(--border) 1px, transparent 1px),
    linear-gradient(to bottom, var(--border) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(ellipse at center, black 30%, transparent 78%);
}
```

---

## 2) هيكل الصفحة + إزالة النافبار

### 2.1 ترتيب السكشنات النهائي

```
1. Hero                    #hero
2. الأدوات والتقنيات        #tools
3. ما أقدمه والأنظمة        #skills
4. أعمال ومشاريع مختارة     #work      (سلايدر أفقي)
5. مين يوسف؟               #about
6. شريط الشركات             (داخل #about أو سكشن مستقل)
7. لنتحدث معاً             #contact   (باقات + فورم)
8. Footer
```

### 2.2 الهيدر — اللوجو فقط

**امسح روابط النافبار بالكامل** (الرئيسية / الأدوات / ما أقدمه / …) وامسح زرار «تواصل معي» العلوي. يبقى:

```
[ لوجو يوسف ]                                   [ ☀/☾ الوضع ]  [ واتساب ]
```

```tsx
<header className="absolute top-0 inset-x-0 z-40 h-16 sm:h-20 px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 flex items-center justify-between bg-transparent">
  {/* اللوجو */}
  <a href="#hero" aria-label="العودة للرئيسية" className="flex items-center gap-1.5">
    <Image src="/images/logo/logo-youssef.png" alt="يوسف عاطف" width={44} height={44} className="size-10 object-contain" priority />
    <span className="size-1.5 bg-[var(--accent)] -mt-4 animate-pulse" />
  </a>

  {/* أدوات فقط */}
  <div className="flex items-center gap-1.5 sm:gap-2.5">
    <ThemeToggle />
    <a
      href="https://wa.me/201505991425"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="واتساب مباشر"
      className="size-9 sm:size-10 grid place-items-center text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
    >
      <WhatsAppIcon className="size-5" />
    </a>
  </div>
</header>
```

**قواعد:**
- `absolute` فوق الهيرو (مش `fixed`) — عشان ميبقاش نافبار.
- مفيش قائمة موبايل، مفيش Hamburger، مفيش روابط.
- اللوجو صورة `logo-youssef.png` (موجودة) أو نص `YA.` بخط DotGothic16.
- اللوجو في RTL يظهر يمين الشاشة تلقائيًا لو استخدمت `justify-between`.

---

## 3) الوضع الليلي / النهاري

### 3.1 التنفيذ

المشروع فيه `next-themes` بالفعل — استخدمه:

```tsx
// src/app/providers.tsx
"use client";
import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
```

```tsx
// src/components/ui/ThemeToggle.tsx
"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <button
      type="button"
      aria-label={resolvedTheme === "dark" ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي"}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="size-9 sm:size-10 grid place-items-center text-[var(--ink)] hover:text-[var(--accent)] hover:bg-[var(--ink)]/5 transition-colors"
    >
      {mounted && (resolvedTheme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />)}
    </button>
  );
}
```

### 3.2 قواعد صارمة

- `<html suppressHydrationWarning className="scroll-smooth">`.
- ممنوع وميض أبيض عند التحميل (FOUC) — `next-themes` بيحلها بـ script قبل الرسم.
- كل الألوان عبر متغيرات CSS (`var(--bg)` …) **مش** `dark:bg-...` متفرقة، عشان التبديل يبقى نظيف.
- الصور: اللي خلفيتها كريمي (زي `hero-1`) لازم تتحول PNG شفاف، وإلا هتبان مستطيل فاتح في الداكن.
- حدود الكروت والفواصل تتغير من `--border` تلقائيًا.
- الظلال: مفيش ظلال ناعمة — التمييز بالحدود واللون بس.
- التبديل بـ 200ms `transition-colors` على `body` والسكشنات.

---

## 4) سكشن 01 — الهيرو

### 4.1 التخطيط

- `min-h-[100dvh]`، محتوى في المنتصف رأسيًا.
- عمودان على الديسكتوب: **الصورة يمين** (RTL) والنص يسار، أو العكس — المهم الصورة تبقى العنصر الأكبر بصريًا.
- خلفية شبكية خفيفة + لوجو فوق.

### 4.2 المحتوى (يوسف)

```
أهلاً، أنا
يوسف.            ← خط فرشاة أحمر تحت «يوسف.»

مطور واجهات أمامية وتطبيقات ويب   ← خط فرشاة تحت «وتطبيقات ويب»

أبني مواقع وتطبيقات ويب سريعة ومتجاوبة، وأحوّل الأفكار
والتصاميم إلى تجارب استخدام حديثة وعملية.

[ استعراض أعمالي ← ]

+20        +15        4+
موقع منجز  عميل سعيد  سنوات خبرة
```

> الأرقام من `src/content/site.ts` الحالي (20 موقع / 15 عميل / 4+ سنوات). عدّلها لو الأرقام الفعلية مختلفة — **متخترعش أرقام**.

### 4.3 صورة الهيرو

**المصدر:** `img/Youssef/hero-1.jpeg` (خلفية كريمي + دايرة صفراء).

**المطلوب:**
1. انسخها إلى `public/images/Youssef/hero-1.jpeg`.
2. اقطع الشخصية بخلفية شفافة → `hero-1-cutout.webp` (أفضل حل للوضع الداكن).
3. ضع خلفها شكل أحمر (`#F05246`) بحواف غير منتظمة (Blob) + علامات «شرطة» سوداء مرسومة، زي المرجع:

```tsx
<div className="relative w-full max-w-[460px] aspect-[520/450]">
  <svg viewBox="0 0 520 450" className="w-full h-auto" role="img" aria-label="يوسف عاطف معروف">
    <defs>
      <clipPath id="hero-cut">
        <path d="M 30 -80 H 435 L 404 342 Q 408 374 376 377 L 114 405 Q 82 408 77 376 L 58 156 Z" />
      </clipPath>
    </defs>
    <path d="M 86 121 L 344 75 Q 376 69 380 101 L 404 342 Q 408 374 376 377 L 114 405 Q 82 408 77 376 L 58 156 Q 54 126 86 121 Z" fill="var(--accent)" />
    <image href="/images/Youssef/hero-1-cutout.webp" x="42" y="42" width="382" height="417" preserveAspectRatio="xMidYMid slice" clipPath="url(#hero-cut)" />
    {/* شرطات سوداء */}
    <path d="M 126 52 L 100 24" stroke="var(--ink)" strokeWidth="5.5" strokeLinecap="round" />
    <path d="M 110 76 L 72 66" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
    <path d="M 118 100 L 84 106" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
  </svg>
</div>
```

**بديل لو مفيش Cutout:** اعرض `hero-1.jpeg` داخل إطار `border-2` + `shadow-[8px_8px_0_var(--accent)]` — يشتغل في الوضعين.

### 4.4 الحركة

- دخول النص: `fade + y:20` بـ stagger 80ms.
- الصورة: `scale 0.96 → 1` مع `opacity`.
- خط الفرشاة: يُرسم بـ `pathLength` من 0 → 1 خلال 600ms.
- احترام `prefers-reduced-motion`.

---

## 5) سكشن 02 — الأدوات والتقنيات

### 5.1 الشكل

3 صفوف Marquee أفقي لا نهائي، الصف الأوسط في الاتجاه المعاكس، كل أداة في «شريحة»:

```
[icon]  React      [icon]  Next.js     [icon]  TypeScript ...
```

- خلفية الشريحة: `var(--surface)` — بدون حدود أو بحد خفيف.
- الحجم: `h-12 sm:h-14`، حشو `px-5`، `gap-3`.
- الأيقونة: **الشعار الرسمي** للأداة (Simple Icons / Devicon) بحجم 20–24px.
- النص: `font-mono text-[12px] sm:text-[13px]`.
- السرعة: 40–60 ثانية للدورة، تتوقف عند `hover`.
- الحواف: قناع تدرّج على الجانبين (`mask-image: linear-gradient(...)`) عشان الدخول والخروج ناعم.
- ممنوع: تكرار الأيقونات بلا داعي، أو استخدام إيموجي بدل الشعار.

### 5.2 المحتوى المقترح ليوسف

**الصف الأول — Frontend:**
`React` · `Next.js` · `TypeScript` · `JavaScript` · `Tailwind CSS` · `HTML5` · `CSS3` · `Framer Motion` · `Redux Toolkit` · `Vite`

**الصف الثاني — Backend & Data:**
`Node.js` · `REST API` · `MongoDB` · `Firebase` · `Supabase` · `Prisma` · `Git` · `GitHub` · `Vercel` · `NPM`

**الصف الثالث — Design & Growth:**
`Figma` · `WordPress` · `WooCommerce` · `SEO` · `Google Analytics` · `Search Console` · `Meta Business` · `Photoshop` · `Canva` · `Postman`

> لو أداة مش بتستخدمها فعليًا، اشيلها. المرجع بيعرض 20 أداة في الصف — مش شرط نفس العدد.

### 5.3 الكود (CSS فقط — بدون مكتبة)

```tsx
<div className="marquee group">
  <div className="marquee-track">
    {[...items, ...items].map((item, i) => (
      <div key={i} className="flex items-center gap-3 h-12 sm:h-14 px-5 bg-[var(--surface)] shrink-0">
        <item.icon className="size-5" />
        <span className="font-mono text-[12px] sm:text-[13px] whitespace-nowrap">{item.name}</span>
      </div>
    ))}
  </div>
</div>
```

```css
.marquee { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
.marquee-track { display: flex; gap: 12px; width: max-content; animation: marquee 48s linear infinite; }
.marquee.reverse .marquee-track { animation-direction: reverse; }
.marquee:hover .marquee-track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .marquee-track { animation: none; } }
```

---

## 6) سكشن 03 — ما أقدمه والأنظمة التقنية

### 6.1 الرأس

```
[●] 03 / ما أقدمه والأنظمة التقنية

أنظمة CRM و ERP، منصات SaaS،
ولوحات تحكم تفاعلية        ← خط فرشاة تحت «تفاعلية»

خبرة عملية متقدمة في بناء تطبيقات مؤسسية متكاملة وسريعة تلبي احتياجات
إدارة الأعمال بدقة فائقة، مع دعم كامل للغتين العربية والإنجليزية (RTL & LTR)
بأعلى معايير تجربة المستخدم.
```

### 6.2 الكروت الأربعة (2×2)

كل كارت فيه: رقم + تصنيف + **رسم توضيحي مصغّر** + عنوان + وصف + سطر تقنيات.

| # | التصنيف | العنوان | الرسم المصغّر | سطر التقنيات |
|---|---|---|---|---|
| 01 | أنظمة مؤسسية | أنظمة CRM & ERP متكاملة | تدفق: عميل → صفقة → فاتورة + شريط تقدم | `REACT • TYPESCRIPT • أتمتة الأعمال • SQL` |
| 02 | منصات سحابية | منصات سحابية (SaaS) | كارت 99.9% + بوابات (الإدارة/الفرق/الدفع) + API | `NEXT.JS • مصادقة آمنة • اشتراكات • APIS` |
| 03 | لوحات تحكم | لوحات تحكم تفاعلية (Dashboards) | أرقام KPI + رسوم أعمدة صغيرة | `جداول بيانات • رسوم بيانية • مؤشرات أداء فورية` |
| 04 | ثنائي اللغة | دعم كامل للغتين (عربي وإنجليزي) | مفتاح `RTL ⇄ LTR` + عربي/EN | `عربي RTL • إنجليزي LTR • توطين رقمي متكامل` |

**مواصفات الكارت:**

```tsx
<article className="relative p-5 sm:p-7 bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors">
  <div className="flex items-center justify-between mb-6">
    <span className="text-[11px] font-bold text-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1">{category}</span>
    <span className="font-mono text-[26px] font-bold text-[var(--accent)]">{number}</span>
  </div>

  {/* الرسم المصغّر — divs صغيرة، بدون صور */}
  <div className="mb-6 min-h-[110px] grid place-items-center bg-[var(--bg)]/40 p-4">…</div>

  <h3 className="text-[20px] sm:text-[24px] font-extrabold leading-tight mb-2">{title}</h3>
  <p className="text-[13px] sm:text-[14px] leading-relaxed text-[var(--muted)]">{description}</p>
  <p className="mt-4 font-mono text-[10.5px] sm:text-[11px] tracking-wide text-[var(--muted-2)]">{techLine}</p>
</article>
```

**قواعد:** الرسم المصغّر **HTML/CSS** مش صورة — عشان يتلوّن مع الثيم. الكروت بدون Radius وبدون ظل.

---

## 7) سكشن 04 — أعمال ومشاريع مختارة (السلايدر)

### 7.1 الشكل العام

سكشن بارتفاع `100dvh` تقريبًا، خلفية **سوداء داكنة حتى في الوضع الفاتح** (زي المرجع)، عنوان أبيض + كلمة «مختارة» بالأحمر.

```
┌────────────────────────────────────────────────────────────┐
│ [●] 04 / أعمال مختارة            [01 / 09]   كافة المشاريع ↖ │
│                                                            │
│  أعمال ومشاريع مختارة                                      │
│                                                            │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │ 01  عطور 2026│ │ 02  عقارات   │ │ 03  متاجر    │  →     │
│  │  [صورة]      │ │  [صورة]      │ │  [صورة]      │        │
│  │  Lithioo     │ │  El Geheny   │ │  Al Hafni    │        │
│  │  وصف…        │ │  وصف…        │ │  وصف…        │        │
│  │ [Next][TW]   │ │ [Next][TW]   │ │ [Next][TW]   │        │
│  │ [معاينة] [GH]│ │ [معاينة] [GH]│ │ [معاينة] [GH]│        │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
│                                                            │
│                  ● ○ ○ ○ ○ ○ ○ ○ ○                         │
└────────────────────────────────────────────────────────────┘
```

### 7.2 المواصفات

- حاوية `overflow-x-auto` + `scroll-snap-type: x mandatory` + `scrollbar-hide`.
- الكارت: `w-[86vw] sm:w-[540px] lg:w-[620px] xl:w-[660px]`، `h-[min(510px,calc(100dvh-240px))]`.
- الكارت: `bg-[#141416]` + `border border-white/25` + **شريط أحمر 2px أعلى الكارت**.
- المسافة بين الكروت: `gap-4 sm:gap-7`.
- أول كارت يبان كامل + جزء من اللي بعده (إحساس «في المزيد»).
- العدّاد: `01` أحمر / `/` رمادي / `09` رمادي — بخط Mono.
- أسهم يمين/يسار: مربعات `size-10` بحدود بيضاء شفافة، تظهر على الديسكتوب.
- Dots أسفل السكشن: النشط أحمر عريض، الباقي دوائر صغيرة.
- شريط تقدم أفقي رفيع أعلى الـ Dots (اختياري).
- **السحب بالماوس/اللمس** مفعّل (drag).
- كيبورد: `←/→` تنقل، `Home/End` أول/آخر.
- **الضغط على صورة المشروع يفتح مودال دراسة الحالة** (راجع `PROMPT-PROJECT-MODAL.md`) — نفس اللي اتفقنا عليه.

### 7.3 محتوى الكارت

```
[01]                    [التصنيف]                    [2026]

┌──────────────────────────────────────────┐
│              صورة المشروع                │
│         (object-cover object-top)        │
└──────────────────────────────────────────┘

اسم المشروع

وصف سطرين…

[Next.js] [Tailwind] [Framer Motion]

[ معاينة ↗ ]                    [ GitHub ]
```

### 7.4 بيانات المشاريع (9–14 مشروع)

| # | المشروع | التصنيف | السنة | صورة الكارت | رابط |
|---|---|---|---|---|---|
| 01 | Lithioo Perfumes | عطور | 2026 | `/images/projects/lithioo/cover.webp` | `https://lithioo-for-perfumes.vercel.app/` |
| 02 | El Geheny Real Estate | عقارات | 2026 | `/images/projects/el-geheny/cover.webp` | `https://el-geheny.vercel.app/` |
| 03 | Al Hafni Farms | تجارة إلكترونية | 2026 | `/images/projects/al-hafni/cover.webp` | `https://mzraa-al-hfny.vercel.app/` |
| 04 | Al Mostafa Meats | لحوم | 2026 | `/images/projects/al-mostafa/cover.webp` | `https://al-mustafa-meats.vercel.app/` |
| 05 | Al Umara | عقارات | 2025 | `/images/projects/al-umara/cover.webp` | `https://al-umaraa-for-development.vercel.app/` |
| 06 | Macello | لحوم | 2025 | `/images/projects/macello/cover.webp` | `https://macello.vercel.app/` |
| 07 | Emaar | استثمار عقاري | 2025 | `/images/projects/emaar/cover.webp` | `https://emaar-company.vercel.app/` |
| 08 | Mix Kitchen | مطابخ | 2025 | `/images/projects/mix-kitchen/cover.webp` | — |
| 09 | Brilliant Home | أثاث | 2025 | `/images/projects/brilliant-home/cover.webp` | — |

> يتيمه: 10 Mariem El Swefy · 11 Profile Furniture · 12 Al-Saad · 13 Farouja · 14 Anakeed — أضفهم بنفس الشكل لو عايز السلايدر أطول.

### 7.5 كود السلايدر (بدون GSAP)

```tsx
"use client";
import { useRef, useState, useEffect, useCallback } from "react";

export function ProjectsSlider({ items }: { items: ProjectCard[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    setActive(i);
  }, []);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0, bestDist = Infinity;
    [...track.children].forEach((el, i) => {
      const node = el as HTMLElement;
      const c = node.offsetLeft + node.offsetWidth / 2;
      const d = Math.abs(c - center);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    setActive(best);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") scrollToIndex(Math.min(active + 1, items.length - 1));
      if (e.key === "ArrowRight") scrollToIndex(Math.max(active - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, items.length, scrollToIndex]);

  return (
    <section className="relative h-[100dvh] flex flex-col justify-between pt-16 pb-6 bg-black text-[#F1F1EF] overflow-hidden">
      {/* الهيدر + العدّاد + الأسهم */}

      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex gap-4 sm:gap-7 overflow-x-auto snap-x snap-mandatory scrollbar-hide px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24"
      >
        {items.map((item, i) => (
          <article key={item.slug} className="snap-center shrink-0 w-[86vw] sm:w-[540px] lg:w-[620px] xl:w-[660px]">
            {/* الكارت */}
          </article>
        ))}
      </div>

      {/* Dots */}
    </section>
  );
}
```

```css
.scrollbar-hide { scrollbar-width: none; -ms-overflow-style: none; }
.scrollbar-hide::-webkit-scrollbar { display: none; }
```

---

## 8) سكشن 05 — مين يوسف؟

### 8.1 الشكل

عمودان: **صورة يوسف** (شكل Blob أحمر + شرطات) يمين، والنص يسار.

```
[صورة يوسف داخل شكل أحمر]        [●] 05 / نبذة عني
                                  مين يوسف؟        ← خط فرشاة تحت «يوسف؟»
MAKE
TECH                              يوسف عاطف معروف مطور واجهات أمامية…
SIMPLE                            بخبرة عملية في بناء…
(ملصق مائل)
                                  [ ⬇ تحميل السيرة الذاتية (CV) ]
```

### 8.2 المحتوى

```
يوسف عاطف معروف مطور واجهات أمامية (Frontend Developer) ومصمم UI/UX،
بيشتغل على بناء مواقع ومنصات ومتاجر إلكترونية سريعة ومتجاوبة،
وبيحوّل المتطلبات المعقدة لمنتجات ويب بسيطة وسهلة الاستخدام.
```

**زرار الـ CV:**
```tsx
<a
  href="/images/Youssef/Youssef Atef Maarouf  CV (1).pdf"
  download="Youssef-Atef-Maarouf-CV.pdf"
  className="inline-flex items-center justify-center gap-3 h-[52px] px-7 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-extrabold transition-colors"
>
  <FileText className="size-4" />
  تحميل السيرة الذاتية (CV)
</a>
```

### 8.3 ملصق MAKE TECH SIMPLE

3 كلمات فوق بعض، مائلة `-6deg`، كل كلمة بخلفية `rgba(240,82,70,0.35)` خلف النص السفلي، `font-black text-[13px]`.

### 8.4 شريط الشركات

```
شركات وفرق عمل عملت وتدربت معها
شاركت معهم في تطوير مشاريع وأنظمة حقيقية، والتدريب العملي مع فرق برمجية.

[El Geheny] [Lithioo] [Al Hafni] [Macello] [Anakeed] [Oramtec]
```

- شبكة `grid-cols-2 sm:grid-cols-3 lg:grid-cols-6` أو Marquee بطيء.
- الشعارات `grayscale opacity-60` → `grayscale-0 opacity-100` عند الهوفر.
- ارتفاع موحّد `max-h-12`، `object-contain`.
- **استخدم شعارات عملائه الحقيقية** من `public/images/brands/` — مش شعارات عبدالله (iCareer/Creativa/Mrooj/Aura/Route).

| الشركة | الملف |
|---|---|
| El Geheny | `/images/brands/El-Geheny.png` |
| Lithioo | `/images/brands/Leithioo logo gold.png` |
| Al Hafni | `/images/brands/mzraa-al-hfny..webp` |
| Macello | `/images/brands/macello.png` |
| Anakeed | `/images/brands/anakeed-logo.svg` |
| Oramtec | `/images/brands/oramtec-logo.webp` |

---

## 9) سكشن 07 — لنتحدث معاً (نسخة طبق الأصل + الأسعار)

> **مهم:** انسخ البنية والأسعار والكوبي حرفيًا من المرجع، وغيّر بيانات التواصل فقط لأرقام يوسف.

### 9.1 الرأس

```
[●] 07 / لنتحدث معاً

لنتحدث عن مشروعك القادم        ← خط فرشاة تحت «مشروعك القادم»

اختر الخدمة والباقة التقديرية المناسبة لمشروعك من القائمة أدناه،
ثم أرسل تفاصيلك عبر النموذج مباشرة.
```

### 9.2 محوّل العملة

```
[ ﷼ SAR ]   EGP   $ USD   🌐 أخرى ▾
```

- التبويب النشط: خلفية `var(--accent)` + نص أبيض.
- الباقي: شفاف + نص `var(--muted)`.
- عند التبديل تتغير الأسعار فورًا.

**جدول التحويل المستخدم في المرجع:**

| الباقة | SAR | EGP | USD |
|---|---|---|---|
| 01 | 550 | 7,500 | $150 |
| 02 | 1,350 | 17,500 | $350 |
| 03 | 2,850+ | 37,500+ | $750+ |
| 04 | حسب النطاق | حسب النطاق | حسب النطاق |

### 9.3 الباقات الأربعة — الكوبي الحرفي

**شريط فوق الباقة الأولى:** `أفضل اختيار · الأكثر استخداماً` (خلفية حمراء، نص أبيض، مثبت أعلى الكارت).

**01 — مختارة — موقع تعريفي / صفحة هبوط — 550 — 3 - 5 أيام عمل**
> مناسب للشركات الناشئة، صفحات الهبوط السريعة، وبناء حضور رقمي أنيق.
- تصميم متجاوب 100% للموبايل والديسكتوب
- دعم اللغة العربية والإنجليزية (RTL & LTR)
- حركات وتفاعلات سلسة + تهيئة SEO أساسية
- الزر: `✓ تم اختيار هذه الباقة` (حالة محددة) / `اختيار هذه الباقة`

**02 — لوحة تحكم / تطبيق ويب — 1,350 — 7 - 12 يوم عمل**
> واجهات إدارة بيانات وتقارير تفاعلية بـ React و Next.js و TypeScript.
- بناء معياري بـ React / Next.js + TypeScript
- ربط APIs وجداول ورسوم بيانية تفاعلية
- دعم Dark / Light Mode وصلاحيات المستخدمين

**03 — نظام CRM / ERP أو SaaS — 2,850+ — 2 - 4 أسابيع**
> أنظمة أعمال متكاملة لإدارة العملاء، المتاجر الكبيرة، والمنصات متعددة المستخدمين.
- معمارية قابلة للتوسع وإدارة حالة متقدمة
- تكامل شامل مع الباك إند وبوابات الدفع
- تحسين الأداء القياسي (Core Web Vitals)

**04 — باقة مخصصة / استشارة — حسب النطاق — مرن حسب الاتفاق**
> لتطوير ميزات محددة، تحسين أداء موقع قائم، أو تنفيذ مشروع بمواصفات خاصة.
- تحليل المتطلبات ووضع خطة تنفيذ واضحة
- إمكانية التعاقد بالمشروع أو بنظام الساعات
- مراجعة الكود وتحسين السرعة وتجربة المستخدم

### 9.4 مواصفات الكارت

```tsx
<button
  onClick={() => setSelected(pkg)}
  className={`relative text-start p-5 sm:p-7 transition-colors ${
    selected
      ? "bg-[var(--surface-2)] border border-[var(--accent)] ring-1 ring-[var(--accent)]"
      : "bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)]"
  }`}
>
  <div className="flex items-center justify-between">
    <span className="text-[10px] font-bold px-2 py-1 bg-[var(--accent)] text-white">{pkg.badge}</span>
    <span className="font-mono text-[13px] text-[var(--accent)]">{pkg.number}</span>
  </div>

  <h3 className="mt-3 text-[18px] sm:text-[22px] font-extrabold">{pkg.name}</h3>

  <p className="mt-2 flex items-baseline gap-1.5">
    <span className="text-[11px] text-[var(--muted)]">{currencySymbol}</span>
    <span className="font-mono text-[30px] sm:text-[38px] font-bold">{pkg.price}</span>
    <span className="text-[11px] text-[var(--muted)]">◷ {pkg.duration}</span>
  </p>

  <p className="mt-2 text-[12px] leading-relaxed text-[var(--muted)]">{pkg.description}</p>

  <ul className="mt-4 pt-4 border-t border-[var(--border)] space-y-2">
    {pkg.features.map(f => (
      <li key={f} className="flex items-start gap-2 text-[12px]">
        <Check className="size-3.5 mt-0.5 text-[var(--accent)]" /> {f}
      </li>
    ))}
  </ul>

  <span className={`mt-5 block text-center py-2.5 text-[12px] font-bold ${
    selected ? "bg-[var(--accent)] text-white" : "bg-[var(--bg)] border border-[var(--border)]"
  }`}>
    {selected ? "✓ تم اختيار هذه الباقة" : "اختيار هذه الباقة"}
  </span>
</button>
```

### 9.5 لوحة «الباقة المختارة حالياً»

بجانب/أسفل الباقات:

```
الباقة المختارة حالياً
[أفضل اختيار]
#01  موقع تعريفي / صفحة هبوط
550
مناسب للشركات الناشئة…
✓ تصميم متجاوب…
✓ دعم العربية…
✓ حركات…
المدة التقديرية: 3 - 5 أيام عمل

واتساب    +20 150 599 1425   [مراسلة]
البريد    youssefmarouf289@gmail.com
الموقع    القاهرة، مصر • متاح عن بُعد • متاح أي وقت

[GitHub] [LinkedIn] [Facebook] [WhatsApp] [Email]
```

### 9.6 الفورم + الربط بواتساب

**الحقول:**

| الحقل | النوع | إلزامي |
|---|---|---|
| الاسم الكريم | text | ✅ |
| البريد الإلكتروني | email | ✅ |
| رقم الهاتف / الواتساب | tel + كود الدولة (EG +20) | ✅ |
| الشركة / العلامة التجارية | text | ❌ |
| التوقيت المفضل للتسليم | segmented: عاجل (خلال أسبوع) / قياسي حسب الباقة / مرن (بدون استعجال) | ✅ |
| نبذة عن المشروع | textarea | ✅ |

**تحت الفورم:** شريط ملخص الباقة المختارة `#01 موقع تعريفي / صفحة هبوط • 550 SAR • 3 - 5 أيام عمل` + زر `إرسال الطلب الآن`.

**الإرسال → واتساب (بدون سيرفر):**

```ts
const WHATSAPP_NUMBER = "201505991425"; // 01505991425

function buildWhatsAppMessage(data: FormData, pkg: Package, currency: string) {
  const lines = [
    "أهلاً يوسف، عايز أطلب مشروع 👋",
    "",
    `📦 الباقة: ${pkg.number} — ${pkg.name}`,
    `💰 السعر التقديري: ${pkg.price} ${currency}`,
    `⏱️ المدة: ${pkg.duration}`,
    "",
    `👤 الاسم: ${data.name}`,
    `📧 البريد: ${data.email}`,
    `📱 الهاتف: ${data.countryCode}${data.phone}`,
    data.company ? `🏢 الشركة: ${data.company}` : null,
    `🚀 التوقيت المفضل: ${data.timing}`,
    "",
    "📝 تفاصيل المشروع:",
    data.brief,
    "",
    `🔗 المصدر: ${typeof window !== "undefined" ? window.location.href : ""}`,
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
```

```tsx
function onSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const data = Object.fromEntries(fd) as any;

  if (!data.name || !data.email || !data.phone || !data.brief) {
    setError("من فضلك كمّل الحقول المطلوبة");
    return;
  }

  const url = buildWhatsAppMessage(data, selectedPackage, currency);
  window.open(url, "_blank", "noopener,noreferrer");
}
```

**قواعد:**
- `target="_blank"` + `noopener`.
- مفيش API ولا إيميل — واتساب مباشر.
- بعد الإرسال: حالة نجاح داخلية `تم فتح واتساب — لو مفتحش اضغط هنا` مع رابط احتياطي.
- التحقق: بريد صحيح، رقم 10–15 خانة، رسالة خطأ عربية تحت الحقل.
- **ممنوع** إرسال الفورم لأي رقم تاني.

### 9.7 تنسيق الحقول

- خلفية `var(--bg)` + حد `1px var(--border)` + `radius 0`.
- ارتفاع `48px`، نص `14px`.
- Focus: حد `var(--accent)` + `ring-1 ring-[var(--accent)]` — بدون ظل.
- الليبل أعلى الحقل `12px` رمادي.
- الـ Segmented: 3 أزرار، النشط خلفية `var(--accent)`.

---

## 10) الفوتر — نسخة طبق الأصل

### 10.1 الترتيب

```
┌──────────────────────────────────────────────────────────────┐
│ لديك فكرة أو مشروع في ذهنك؟                                  │
│ لنحوّلها إلى واقع رقمي ↗        ← خط أحمر متدرج تحتها         │
├──────────────────────────────────────────────────────────────┤
│ [YA]  يوسف عاطف معروف        روابط الموقع      تواصل وشبكات   │
│       مطور واجهات أمامية…     الرئيسية         [GH][in][f]    │
│                               الأدوات          [WA][@]        │
│                               ما أقدمه                        │
│                               أعمال مختارة                    │
│                               مين يوسف؟                       │
│                               لنتحدث معاً                     │
│                               كل المشاريع                     │
├──────────────────────────────────────────────────────────────┤
│ © 2026 يوسف عاطف معروف. • جميع الحقوق محفوظة.   العودة للأعلى │
└──────────────────────────────────────────────────────────────┘
```

### 10.2 المواصفات

- خلفية `var(--bg)` + حد علوي `1px var(--border)`.
- `max-w-[1440px]` + نفس حشو السكشنات.
- العمود الأول `md:col-span-4`، الروابط `md:col-span-5`، السوشيال `md:col-span-3`.
- اللوجو النصي `YA` بخط DotGothic16 بحجم `34–38px` ولون `var(--accent)`.
- اسم يوسف `14–15px bold`، والدور `11–12px` رمادي.
- الروابط: شبكة عمودين على الموبايل، `flex flex-wrap` على الديسكتوب، `12–13px`، hover أحمر.
- زرار «لنحوّلها إلى واقع رقمي» يفتح واتساب مباشرة (`wa.me/201505991425`).
- خط أحمر متدرج تحت النص: `h-[2px] bg-gradient-to-r from-[var(--accent)] to-transparent`.
- «العودة للأعلى»: `window.scrollTo({ top: 0, behavior: "smooth" })`.

### 10.3 كوبي الفوتر

```
لديك فكرة أو مشروع في ذهنك؟
لنحوّلها إلى واقع رقمي ↗

YA  يوسف عاطف معروف
    مطور واجهات أمامية • UI/UX • متاجر إلكترونية

روابط الموقع: الرئيسية · الأدوات · ما أقدمه · أعمال مختارة ·
مين يوسف؟ · لنتحدث معاً · كل المشاريع

تواصل وشبكات: GitHub · LinkedIn · Facebook · WhatsApp · Email

© 2026 يوسف عاطف معروف. • جميع الحقوق محفوظة.        العودة للأعلى
```

---

## 11) الأيقونات الأصلية (Official Brand Icons)

**ممنوع** استخدام أيقونات Lucide العامة لبراند (مش هتبان أصلية). استخدم مسارات Simple Icons الرسمية كـ inline SVG، أو `react-icons/si`.

### 11.1 القائمة المطلوبة

| الشبكة | المسار | الرابط |
|---|---|---|
| GitHub | `react-icons/si` → `SiGithub` | `https://github.com/Youssefatef289` |
| LinkedIn | `SiLinkedin` | `https://www.linkedin.com/in/youssef-ateef-0358b3235/` |
| Facebook | `SiFacebook` | `https://www.facebook.com/share/14T5rwc9rBk/` |
| WhatsApp | `SiWhatsapp` | `https://wa.me/201505991425` |
| Email | أيقونة ظرف (Lucide `Mail`) | `mailto:youssefmarouf289@gmail.com` |

> الإيميل مش براند — عادي يستخدم أيقونة عامة. الباقي لازم الشعار الرسمي.

### 11.2 شكل الزرار

```tsx
<a
  href={href}
  target="_blank"
  rel="noopener noreferrer"
  aria-label={label}
  title={label}
  className="size-9 sm:size-10 grid place-items-center bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-white transition-colors"
>
  <Icon className="size-[18px]" />
</a>
```

**قواعد:**
- مربع `radius 0`، بدون حدود (أو حد خفيف).
- حجم الأيقونة موحّد 18px.
- Hover: خلفية حمراء + أيقونة بيضاء.
- `aria-label` عربي لكل أيقونة.
- ممنوع إعادة تلوين الشعارات بألوان البراند الأصلية (المرجع بيعرضها أحادية) — استخدم `currentColor`.

---

## 12) الحركة (Motion)

| العنصر | الحركة |
|---|---|
| الهيرو | Fade + `y: 20`، stagger 80ms |
| خط الفرشاة | `pathLength 0 → 1` خلال 600ms |
| الصورة | `scale 0.96 → 1` + opacity |
| السكشنات | `whileInView` مرة واحدة، `y: 24`، 400ms |
| كروت الأنظمة | stagger 70ms |
| السلايدر | `scroll-snap` + `behavior: smooth` |
| الهوفر على الكارت | رفع `-2px` + حد أقوى — بدون Scale مبالغ |
| تبديل الثيم | 200ms ألوان فقط |
| الفوتر | Fade عند الظهور |

**قواعد:**
- مدة أي حركة ≤ 450ms.
- ممنوع Parallax ثقيل أو Bounce.
- `prefers-reduced-motion`: كل شيء Fade فقط، وإيقاف الـ Marquee.

---

## 13) نموذج البيانات (TypeScript)

```ts
// src/content/site.ts

export type ThemeMode = "light" | "dark";

export interface ToolItem { name: string; icon: string; }

export interface SystemPillar {
  number: string;
  category: string;
  title: string;
  description: string;
  techLine: string;
  illustration: "crm" | "saas" | "dashboard" | "bilingual";
}

export interface ProjectCard {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  image: string;
  liveUrl?: string;
  repoUrl?: string;
  tags: string[];
}

export interface CompanyLogo { name: string; logo: string; }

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
    SAR: string;
    EGP: string;
    USD: string;
  };
}

export interface SiteContent {
  brand: { name: string; role: string; logo: string; cvUrl: string; email: string; phone: string; whatsapp: string };
  hero: { greeting: string; name: string; role: string; bio: string; cta: string; stats: { value: string; label: string }[]; portrait: string };
  tools: ToolItem[][];
  systems: SystemPillar[];
  projects: ProjectCard[];
  about: { heading: string; body: string; photo: string; cvUrl: string };
  companies: CompanyLogo[];
  packages: PricingPackage[];
  footer: { ctaLine: string; ctaHighlight: string; links: { label: string; href: string }[]; socials: { label: string; href: string; icon: string }[] };
}
```

### 13.1 بيانات يوسف الأساسية

```ts
brand: {
  name: "يوسف عاطف معروف",
  role: "مطور واجهات أمامية • UI/UX • متاجر إلكترونية",
  logo: "/images/logo/logo-youssef.png",
  cvUrl: "/images/Youssef/Youssef Atef Maarouf  CV (1).pdf",
  email: "youssefmarouf289@gmail.com",
  phone: "+201505991425",
  whatsapp: "https://wa.me/201505991425",
}
```

---

## 14) الاستجابة (Responsive)

| Breakpoint | القواعد |
|---|---|
| 360–639 | عمود واحد، حشو 20px، H1 38–44px، السلايدر `86vw`، الباقات عمود واحد، الفوتر عمود واحد |
| 640–767 | عمودان للكروت، H1 62px، سلايدر 540px |
| 768–1023 | الشبكات 2×2، الباقات عمودان، الحشو 72px |
| 1024–1279 | الهيرو عمودان، السلايدر 620px، حشو 80px |
| 1280+ | `max-w-[1440px]`، H1 80px، السلايدر 660px، حشو 96px |

**ممنوع:** Scroll أفقي على 360px، أو نص مقطوع، أو كارت أعرض من الشاشة.

---

## 15) الوصول والأداء

- `lang="ar" dir="rtl"` على `<html>`.
- تباين AA: النص الأساسي على الكريمي ≥ 12:1، والرمادي ≥ 4.5:1.
- كل زرار/رابط له `aria-label` واضح.
- السلايدر: `role="region" aria-roledescription="carousel"` + `aria-live="polite"` للعدّاد.
- الفورم: `label` مربوط بـ `htmlFor`، ورسائل خطأ `aria-describedby`.
- الصور: WebP/AVIF، `next/image`، `sizes` صحيحة، `priority` للهيرو فقط.
- خطوط: `next/font` لـ Cairo + DM Mono + DotGothic16 — بدون `@import` خارجي.
- Lighthouse ≥ 90 على الموبايل.
- الوضع الداكن لا يسبب CLS عند التبديل.

---

## 16) خريطة الأصول

| الأصل | من | إلى |
|---|---|---|
| صورة الهيرو | `img/Youssef/hero-1.jpeg` | `public/images/Youssef/hero-1.jpeg` |
| صورة الهيرو شفافة | — | `public/images/Youssef/hero-1-cutout.webp` |
| صورةAbout | `img/Youssef/WeOrex.jpg` أو صورة شخصية | `public/images/Youssef/about.webp` |
| اللوجو | `public/images/logo/logo-youssef.png` | كما هو |
| الـ CV | `public/images/Youssef/Youssef Atef Maarouf  CV (1).pdf` | كما هو |
| شعارات الشركات | `public/images/brands/*` | كما هي |
| صور المشاريع | `public/images/projects/*` | كما هي |

**خطوة مطلوبة:** إزالة خلفية `hero-1` الكريمي (Cutout) قبل الاستخدام في الوضع الداكن.

---

## 17) معايير القبول

- [ ] النافبار اتمسح بالكامل — اللوجو + مفتاح الثيم + واتساب فقط.
- [ ] الوضع الداكن والفاتح يعملان بسلاسة، بدون وميض، وكل الألوان تتغير.
- [ ] الهيرو يستخدم `hero-1` بشكل صحيح في الوضعين.
- [ ] سكشن الأدوات: 3 صفوف Marquee بأيقونات أصلية، يتوقف عند الهوفر.
- [ ] سكشن ما أقدمه: 4 كروت برسومات HTML/CSS وليس صور.
- [ ] سكشن المشاريع: سلايدر أفقي منظم، عدّاد، أسهم، Dots، سحب، كيبورد.
- [ ] الضغط على صورة المشروع يفتح مودال دراسة الحالة.
- [ ] مين يوسف: صورة + ملصق + زرار CV يعمل.
- [ ] شريط الشركات يعرض شعارات عملاء يوسف الفعلية.
- [ ] الباقات: 4 باقات بنفس الأسعار والكوبي، ومحوّل SAR/EGP/USD يعمل.
- [ ] الفورم يفتح واتساب `201505991425` برسالة منسقة فيها كل الحقول.
- [ ] الفوتر مطابق للمرجع بالروابط والأيقونات الأصلية.
- [ ] لا يوجد Scroll أفقي على 360px.
- [ ] Radius = 0 في كل العناصر، ومفيش ظلال ناعمة.
- [ ] خط الفرشاة الأحمر تحت كلمة واحدة في كل عنوان.
- [ ] Lighthouse ≥ 90، وكل الصور محسّنة.

---

## 18) نسخة مختصرة (للأدوات محدودة التوكنز)

```
أعد بناء بورتفوليو يوسف عاطف على طريقة gomaatech-alpha.vercel.app:

الهوية: خلفية فاتحة #FAF4E6، داكنة #000، أكسنت #F05246، كروت #F2E9D6/#121217،
Radius 0، خط Cairo + DM Mono + DotGothic16، خط فرشاة أحمر تحت كلمة في كل عنوان،
حشو 20/40/72/80/96، max-w 1440.

الهيدر: امسح النافبار — لوجو + مفتاح ثيم + واتساب فقط.
الثيم: next-themes (class)، متغيرات CSS، بدون FOUC.

السكشنات:
1) هيرو 100dvh: «أهلاً، أنا يوسف.» + دور + وصف + CTA + 3 أرقام + صورة hero-1
   داخل Blob أحمر + شرطات سوداء + شبكة خلفية.
2) الأدوات: 3 صفوف Marquee بأيقونات أصلية (React/Next/TS/Tailwind/Node/Figma…).
3) ما أقدمه والأنظمة: 4 كروت (CRM/ERP، SaaS، Dashboards، RTL/LTR) برسومات HTML.
4) المشاريع: سكشن داكن 100dvh، سلايدر أفقي snap، كروت 620–660px، عدّاد 01/09،
   أسهم + Dots + سحب + كيبورد، والضغط يفتح مودال دراسة الحالة.
5) مين يوسف: صورة Blob + ملصق MAKE TECH SIMPLE + نص + زرار CV
   (public/images/Youssef/Youssef Atef Maarouf  CV (1).pdf) + شريط شعارات العملاء.
6) لنتحدث معاً: انسخ الباقات الأربعة والأسعار حرفيًا:
   550/1,350/2,850+ SAR — 7,500/17,500/37,500+ EGP — $150/$350/$750+
   مع محوّل عملة، كارت مميز، ولوحة «الباقة المختارة حالياً».
   الفورم: اسم/بريد/هاتف/شركة/توقيت/نبذة → يفتح واتساب 201505991425
   برسالة منسقة عبر wa.me.
7) الفوتر: CTA «لنحوّلها إلى واقع رقمي ↗» + YA + الاسم + روابط + أيقونات
   GitHub/LinkedIn/Facebook/WhatsApp/Email الأصلية + حقوق 2026 + للأعلى.

ممنوع: نافبار، أيقونات عامة للبراند، ظلال ناعمة، Radius، أرقام مخترعة.
```

---

## 19) ملاحظات تنفيذ حرجة

1. **اللوجو مش نافبار:** خليه `absolute` فوق الهيرو، مش `fixed` — عشان ميبقاش شريط تنقل.
2. **hero-1 خلفيتها كريمي:** لو مش هتعمل Cutout، حطها في إطار بحدود وظل صلب — متسيبها خام في الداكن.
3. **الأسعار:** نفس أرقام المرجع بالحرف. لو هتغيرها، غيّرها في مكان واحد (`pricing` object).
4. **واتساب:** الرقم دولي `201505991425` — من غير `+` أو `0` في الرابط.
5. **الأيقونات:** استخدم `react-icons/si` أو SVG رسمي — مش Lucide للبراندات.
6. **الشركات:** شعارات عملاء يوسف الحقيقية، مش شعارات عبدالله.
7. **السلايدر:** استخدم `scroll-snap` — مش محتاج GSAP. لو عايز Pin زي المرجع استخدم GSAP ScrollTrigger بس هيزود التعقيد.
8. **المودال:** حافظ على `PROMPT-PROJECT-MODAL.md` — الضغط على صورة المشروع يفتحه.
9. **RTL:** اختبر كل الأيقونات والأسهم — بعضها محتاج `-scale-x-100`.
10. **اختبر:** 360 / 768 / 1440 / وضع داكن / فورم / CV / كل روابط السوشيال.

---

**ابدأ التنفيذ الآن:** ثبّت الثيم والـ Tokens → امسح النافبار → ابنِ الهيرو → الأدوات → الأنظمة → السلايدر → مين يوسف + الشركات → الباقات + واتساب → الفوتر → راجع قائمة القبول.
