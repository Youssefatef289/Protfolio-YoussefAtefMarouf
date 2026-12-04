"use client";

import React, { useState } from "react";
import { Check, Clock, Mail, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteContent } from "@/content/site";
import { Eyebrow } from "./Eyebrow";
import { Brush } from "./Brush";

type Currency = "EGP" | "SAR" | "USD";

const CURRENCIES: { key: Currency; label: string; suffix: string }[] = [
  { key: "EGP", label: "ج.م EGP", suffix: "ج.م" },
  { key: "SAR", label: "ر.س SAR", suffix: "ر.س" },
  { key: "USD", label: "USD $", suffix: "USD" },
];

const WHATSAPP_NUMBER = "201505991425";

const TIMINGS = [
  "عاجل (خلال أسبوع)",
  "قياسي حسب الباقة",
  "مرن (بدون استعجال)",
];

export function ContactPricing() {
  const { pricing, brand } = siteContent;
  const [currency, setCurrency] = useState<Currency>("EGP");
  const [selectedId, setSelectedId] = useState(pricing.packages[0].id);
  const [timing, setTiming] = useState(TIMINGS[1]);
  const [error, setError] = useState("");
  const [sentUrl, setSentUrl] = useState("");

  const selected =
    pricing.packages.find((pkg) => pkg.id === selectedId) ?? pricing.packages[0];

  const selectedPrice = selected.prices[currency];
  const selectedSuffix = selectedPrice.includes("حسب")
    ? ""
    : CURRENCIES.find((item) => item.key === currency)?.suffix ?? "";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSentUrl("");

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const company = String(form.get("company") ?? "").trim();
    const brief = String(form.get("brief") ?? "").trim();

    if (!name || !email || !phone || !brief) {
      setError("من فضلك كمّل الحقول المطلوبة: الاسم، البريد، الهاتف، وتفاصيل المشروع.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("من فضلك اكتب بريد إلكتروني صحيح.");
      return;
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) {
      setError("من فضلك اكتب رقم هاتف صحيح.");
      return;
    }

    const lines = [
      "أهلاً يوسف، عايز أطلب مشروع 👋",
      "",
      `📦 الباقة: ${selected.number} — ${selected.name}`,
      `💰 السعر التقديري: ${selectedPrice} ${selectedSuffix}`.trim(),
      `⏱️ المدة: ${selected.duration}`,
      "",
      `👤 الاسم: ${name}`,
      `📧 البريد: ${email}`,
      `📱 الهاتف: +20 ${phone}`,
      company ? `🏢 الشركة: ${company}` : "",
      `🚀 التوقيت المفضل: ${timing}`,
      "",
      "📝 تفاصيل المشروع:",
      brief,
      "",
      `🔗 المصدر: ${typeof window !== "undefined" ? window.location.href : ""}`,
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n"),
    )}`;

    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="packages"
      className="border-t-2 border-border bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Eyebrow text={pricing.eyebrow} />

        <h2 className="mb-4 text-[26.4px] font-black leading-[1.55] tracking-[-0.05em] text-foreground sm:text-[36px] md:text-[48px] md:leading-[1.45]">
          {pricing.headingPrefix}{" "}
          <Brush>{pricing.headingHighlight}</Brush>
        </h2>

        <p className="mb-8 max-w-3xl text-lg font-medium leading-[1.7] text-muted-foreground">
          {pricing.description}
        </p>

        {/* محوّل العملة */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="me-1 text-xs font-black text-muted-foreground">
            العملة:
          </span>
          {CURRENCIES.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setCurrency(item.key)}
              aria-pressed={currency === item.key}
              className={`border-2 border-border px-3 py-1.5 text-xs font-black transition-colors ${
                currency === item.key
                  ? "bg-brand-yellow text-black shadow-brutal-sm"
                  : "bg-card text-foreground hover:bg-muted"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          {/* الباقات */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {pricing.packages.map((pkg) => {
              const isSelected = pkg.id === selected.id;
              const price = pkg.prices[currency];
              const suffix = price.includes("حسب")
                ? ""
                : CURRENCIES.find((item) => item.key === currency)?.suffix ?? "";

              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedId(pkg.id)}
                  aria-pressed={isSelected}
                  className={`relative flex flex-col border-2 p-5 text-start transition-[transform,box-shadow,border-color] duration-150 ${
                    isSelected
                      ? "border-brand-blue bg-card shadow-brutal"
                      : "border-border bg-card shadow-brutal-sm hover:-translate-y-px hover:shadow-brutal"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-black text-brand-blue">
                      {pkg.number}
                    </span>
                    {isSelected ? (
                      <span className="border-2 border-border bg-brand-blue px-2 py-0.5 text-[10px] font-black text-white">
                        ✓ مختارة
                      </span>
                    ) : pkg.badge ? (
                      <span className="border-2 border-border bg-brand-yellow px-2 py-0.5 text-[10px] font-black text-black">
                        {pkg.badge}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mb-2 text-lg font-black leading-[1.35] tracking-[-0.025em] text-foreground">
                    {pkg.name}
                  </h3>

                  <div className="mb-2 flex flex-wrap items-baseline gap-2">
                    <span
                      dir={price.includes("حسب") ? undefined : "ltr"}
                      className="font-display text-3xl font-black leading-none text-foreground"
                    >
                      {price}
                    </span>
                    {suffix && (
                      <span className="text-xs font-black text-muted-foreground">
                        {suffix}
                      </span>
                    )}
                  </div>

                  <span className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-muted-foreground">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {pkg.duration}
                  </span>

                  <p className="mb-4 text-sm font-medium leading-[1.65] text-muted-foreground">
                    {pkg.description}
                  </p>

                  <ul className="mt-auto space-y-2 border-t border-border pt-4">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs font-medium leading-[1.5] text-foreground"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-border bg-brand-yellow text-black">
                          <Check className="size-3 stroke-[3]" aria-hidden="true" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          {/* الفورم + الباقة المختارة */}
          <div className="flex flex-col gap-4">
            <div className="border-2 border-brand-blue bg-card p-5 shadow-brutal">
              <p className="mb-1 text-[11px] font-black text-brand-blue">
                الباقة المختارة حالياً
              </p>
              <p className="text-lg font-black text-foreground">
                #{selected.number} — {selected.name}
              </p>
              <p className="mt-1 flex items-baseline gap-2">
                <span
                  dir={selectedPrice.includes("حسب") ? undefined : "ltr"}
                  className="font-display text-2xl font-black text-foreground"
                >
                  {selectedPrice}
                </span>
                {selectedSuffix && (
                  <span className="text-xs font-black text-muted-foreground">
                    {selectedSuffix}
                  </span>
                )}
                <span className="text-[11px] font-bold text-muted-foreground">
                  • {selected.duration}
                </span>
              </p>

              <div className="mt-3 grid gap-1.5 border-t border-border pt-3 text-xs font-bold">
                <a
                  href={brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground hover:text-brand-blue"
                >
                  <FaWhatsapp className="size-4 text-brand-blue" aria-hidden="true" />
                  <span dir="ltr">+20 150 599 1425</span>
                </a>
                <a
                  href={`mailto:${brand.email}`}
                  className="inline-flex items-center gap-2 text-foreground hover:text-brand-blue"
                >
                  <Mail className="size-4 text-brand-blue" aria-hidden="true" />
                  <span dir="ltr">{brand.email}</span>
                </a>
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-4 text-brand-blue" aria-hidden="true" />
                  القاهرة، مصر • متاح عن بُعد
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="yt-card p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-black text-foreground">
                    الاسم الكريم *
                  </span>
                  <input
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="اكتب اسمك"
                    className="h-12 w-full border-2 border-border bg-panel px-3 text-sm font-bold text-foreground placeholder:font-medium placeholder:text-muted-foreground focus:border-brand-blue focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-black text-foreground">
                    البريد الإلكتروني *
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="name@email.com"
                    dir="ltr"
                    className="h-12 w-full border-2 border-border bg-panel px-3 text-sm font-bold text-foreground placeholder:font-medium placeholder:text-muted-foreground focus:border-brand-blue focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-black text-foreground">
                    رقم الهاتف / الواتساب *
                  </span>
                  <span className="flex">
                    <span className="flex h-12 items-center border-2 border-e-0 border-border bg-muted px-3 font-display text-xs font-black text-foreground">
                      +20
                    </span>
                    <input
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="1xxxxxxxxx"
                      dir="ltr"
                      className="h-12 min-w-0 flex-1 border-2 border-border bg-panel px-3 text-sm font-bold text-foreground placeholder:font-medium placeholder:text-muted-foreground focus:border-brand-blue focus:outline-none"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-black text-foreground">
                    الشركة / العلامة التجارية
                  </span>
                  <input
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="اختياري"
                    className="h-12 w-full border-2 border-border bg-panel px-3 text-sm font-bold text-foreground placeholder:font-medium placeholder:text-muted-foreground focus:border-brand-blue focus:outline-none"
                  />
                </label>
              </div>

              <div className="mt-4">
                <span className="mb-1.5 block text-xs font-black text-foreground">
                  التوقيت المفضل للتسليم *
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {TIMINGS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTiming(item)}
                      aria-pressed={timing === item}
                      className={`border-2 border-border px-2 py-2 text-[11px] font-black leading-tight transition-colors ${
                        timing === item
                          ? "bg-brand-yellow text-black"
                          : "bg-panel text-foreground hover:bg-muted"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <label className="mt-4 block">
                <span className="mb-1.5 block text-xs font-black text-foreground">
                  نبذة عن المشروع *
                </span>
                <textarea
                  name="brief"
                  required
                  rows={4}
                  placeholder="احكيلي عن فكرتك، أهدافك، والمدة المتوقعة..."
                  className="w-full border-2 border-border bg-panel px-3 py-2.5 text-sm font-bold leading-[1.6] text-foreground placeholder:font-medium placeholder:text-muted-foreground focus:border-brand-blue focus:outline-none"
                />
              </label>

              {error && (
                <p
                  role="alert"
                  className="mt-3 border-2 border-promo-red bg-promo-red/10 px-3 py-2 text-xs font-bold text-promo-red"
                >
                  {error}
                </p>
              )}

              <div className="mt-4 flex items-center justify-between gap-3 border-2 border-border bg-muted px-3 py-2 text-[11px] font-black text-foreground">
                <span>
                  #{selected.number} {selected.name}
                </span>
                <span dir="ltr" className="font-display">
                  {selectedPrice} {selectedSuffix}
                </span>
              </div>

              <button
                type="submit"
                className="yt-btn-lg mt-4 flex w-full items-center justify-center gap-2 bg-brand-yellow px-6 py-3.5 text-base font-black text-black hover:bg-brand-blue hover:text-white"
              >
                <FaWhatsapp className="size-5" aria-hidden="true" />
                إرسال الطلب على واتساب
              </button>

              {sentUrl && (
                <p className="mt-3 text-center text-xs font-bold text-muted-foreground">
                  تم فتح واتساب —{" "}
                  <a
                    href={sentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue underline"
                  >
                    لو مفتحش اضغط هنا
                  </a>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
