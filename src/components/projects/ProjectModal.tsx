"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, ExternalLink, X, ZoomIn } from "lucide-react";
import type { Project } from "@/content/projects";
import { getImgPath } from "@/utils/image";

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

function ReadingProgress({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const max = el.scrollHeight - el.clientHeight;
      const value = max > 0 ? Math.min(Math.max(el.scrollTop / max, 0), 1) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${value})`;
      }
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, [containerRef]);

  return (
    <div
      ref={barRef}
      className="h-[3px] origin-right bg-[#FACC14]"
      aria-hidden="true"
    />
  );
}

export function ProjectModal({ project, onClose }: Props) {
  const [active, setActive] = useState<string>("overview");
  const [image, setImage] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  /* Reset active tab, image, lightbox, and scroll position when project changes */
  useEffect(() => {
    if (!project) return;
    setActive("overview");
    setImage(0);
    setLightbox(null);
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [project]);

  /* Lock page scroll with scrollbar width compensation + restore focus */
  useEffect(() => {
    if (!project) return;
    lastFocused.current = document.activeElement as HTMLElement;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) {
      document.body.style.paddingRight = `${scrollbar}px`;
    }
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      lastFocused.current?.focus();
    };
  }, [project]);

  /* Esc + Arrow navigation */
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightbox !== null) {
          setLightbox(null);
        } else {
          onClose();
        }
      }
      if (lightbox !== null && project.gallery.length > 1) {
        if (e.key === "ArrowRight") {
          setLightbox((i) => ((i ?? 0) + 1) % project.gallery.length);
        }
        if (e.key === "ArrowLeft") {
          setLightbox(
            (i) => ((i ?? 0) - 1 + project.gallery.length) % project.gallery.length
          );
        }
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

  /* Scroll-spy inside bodyRef */
  useEffect(() => {
    if (!project || !bodyRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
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
    setActive(id);
    const el = document.getElementById(`project-${id}`);
    el?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const panelVariants = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      }
    : {
        hidden: { opacity: 0, y: 32, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            type: "spring" as const,
            stiffness: 260,
            damping: 26,
            mass: 0.9,
          },
        },
        exit: {
          opacity: 0,
          y: 16,
          scale: 0.99,
          transition: { duration: 0.18 },
        },
      };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-0 sm:p-4"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.2 } },
            exit: { opacity: 0, transition: { duration: 0.15 } },
          }}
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
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative flex h-[100dvh] w-full flex-col overflow-hidden border-t-[3px] border-black bg-[#FAF4E6] outline-none sm:h-auto sm:max-h-[92dvh] sm:w-[min(1120px,calc(100vw-2rem))] sm:border-[3px] sm:shadow-[12px_12px_0_0_#000]"
          >
            {/* ===== Header (outside scroll area) ===== */}
            <header className="relative z-30 shrink-0 border-b-2 border-black bg-[#FAF4E6] px-5 py-4 sm:px-8 sm:py-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block border-2 border-black bg-[#FACC14] px-2.5 py-1 text-[11px] font-black text-black shadow-[2px_2px_0_0_#000]">
                      {project.category}
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border-2 border-black bg-white px-2.5 py-1 text-[11px] font-black text-black shadow-[2px_2px_0_0_#000] transition hover:bg-[#FACC14]"
                      >
                        معاينة حية
                        <ExternalLink className="size-3" />
                      </a>
                    )}
                  </div>
                  <h2
                    id="project-title"
                    className="mt-2 text-2xl font-black leading-tight tracking-tight text-[#0D0D0D] sm:text-[34px]"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-1 text-[13px] font-medium text-black/60">
                    {project.client} · {project.year} ·{" "}
                    {project.services.slice(0, 2).join(" · ")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="إغلاق"
                  className="flex size-11 shrink-0 cursor-pointer items-center justify-center border-2 border-black bg-[#FACC14] text-black shadow-[3px_2px_0_0_#000] transition duration-150 hover:rotate-90 hover:shadow-[6px_4px_0_0_#000] active:translate-x-px active:translate-y-px active:shadow-none"
                >
                  <X className="size-5" />
                </button>
              </div>
            </header>

            {/* ===== Tabs + Reading Progress (outside scroll area) ===== */}
            <nav
              aria-label="أقسام دراسة الحالة"
              className="relative z-20 shrink-0 border-b-2 border-black bg-[#FAF4E6]"
            >
              <div className="flex gap-1 overflow-x-auto px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => scrollTo(tab.id)}
                    className={`shrink-0 cursor-pointer border-2 px-3 py-2 text-[13px] font-black transition-colors sm:px-4 sm:text-sm ${
                      active === tab.id
                        ? "border-b-[3px] border-black border-b-[#FACC14] bg-black text-white"
                        : "border-transparent text-black hover:border-black hover:bg-[#E8E8E8]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <ReadingProgress containerRef={bodyRef} />
            </nav>

            {/* ===== Scrollable Body ===== */}
            <div
              ref={bodyRef}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-8 [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-[#FACC14] [&::-webkit-scrollbar-thumb]:bg-black [&::-webkit-scrollbar-track]:bg-[#E8E8E8]"
            >
              {/* Cover + Thumbnails + Meta + Overview */}
              <section id="project-overview" className="scroll-mt-8">
                <div className="relative overflow-hidden border-[3px] border-black bg-[#E8E8E8] shadow-[6px_4px_0_0_#000]">
                  <div className="relative aspect-[16/9]">
                    <Image
                      key={project.gallery[image] ?? project.cover}
                      src={getImgPath(project.gallery[image] ?? project.cover)}
                      alt={`${project.title} — صورة ${image + 1}`}
                      fill
                      priority
                      sizes="(min-width: 1024px) 1000px, 100vw"
                      className="object-cover transition-opacity duration-200"
                    />
                  </div>
                  {project.status && (
                    <span className="absolute start-3 top-3 border-2 border-black bg-[#FACC14] px-2.5 py-1 text-[11px] font-black text-black shadow-[2px_2px_0_0_#000]">
                      {project.status === "live"
                        ? "مباشر على الويب"
                        : project.status === "delivered"
                        ? "تم التسليم"
                        : "قيد التنفيذ"}
                    </span>
                  )}
                </div>

                {/* Thumbnails strip (hidden if only 1 image) */}
                {project.gallery.length > 1 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {project.gallery.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setImage(i)}
                        aria-label={`عرض صورة ${i + 1}`}
                        className={`relative h-16 w-24 shrink-0 cursor-pointer overflow-hidden border-2 transition ${
                          i === image
                            ? "border-[3px] border-[#FACC14] opacity-100"
                            : "border-black opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={getImgPath(src)}
                          alt=""
                          fill
                          loading="lazy"
                          sizes="96px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                {/* Meta Grid */}
                <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    ["العميل", project.client],
                    ["المجال", project.category],
                    ["السنة", project.year],
                    ["الخدمات", project.services.join(" + ")],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="border-2 border-black bg-[#FAF8F5] p-4"
                    >
                      <dt className="text-[11px] font-bold text-black/55">
                        {k}
                      </dt>
                      <dd className="mt-1 text-sm font-black leading-snug text-[#0D0D0D]">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Overview */}
                <div className="mt-10">
                  <SectionTitle>نظرة عامة</SectionTitle>
                  <p className="mt-3 max-w-[70ch] text-base leading-[1.9] text-[#0D0D0D] sm:text-lg">
                    {project.summary}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-[15px] font-medium text-[#0D0D0D]"
                      >
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center border-2 border-black bg-[#FACC14] text-black">
                          <Check className="size-3 stroke-[3]" />
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Challenge & Solution */}
              <section id="project-challenge" className="mt-12 scroll-mt-8">
                <SectionTitle>التحدي والحل</SectionTitle>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="border-2 border-black bg-[#FAF8F5] p-5 shadow-[3px_2px_0_0_#000]">
                    <NumberChip>01</NumberChip>
                    <h3 className="mt-3 text-lg font-black text-[#0D0D0D]">
                      التحدي
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.8] text-[#0D0D0D]/85">
                      {project.challenge}
                    </p>
                  </div>
                  <div className="border-[3px] border-black border-s-[6px] border-s-[#FACC14] bg-[#FAF8F5] p-5 shadow-[3px_2px_0_0_#000]">
                    <NumberChip>02</NumberChip>
                    <h3 className="mt-3 text-lg font-black text-[#0D0D0D]">
                      الحل
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.8] text-[#0D0D0D]/85">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </section>

              {/* Timeline Steps */}
              <section id="project-steps" className="mt-12 scroll-mt-8">
                <SectionTitle>خطوات التنفيذ</SectionTitle>
                <ol className="relative mt-6 space-y-6 border-s-2 border-black ps-8 sm:ps-10">
                  {project.steps.map((step, i) => {
                    const isLast = i === project.steps.length - 1;
                    return (
                      <motion.li
                        key={step.title}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 16 }
                        }
                        whileInView={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 1, y: 0 }
                        }
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.35, delay: i * 0.06 }}
                        className="relative"
                      >
                        <span
                          style={{ borderRadius: "9999px" }}
                          className={`absolute -start-[3.5rem] top-0 flex size-12 items-center justify-center border-2 border-black font-display text-lg font-black shadow-[3px_2px_0_0_#000] sm:-start-[4rem] ${
                            isLast
                              ? "bg-black text-white"
                              : "bg-[#FACC14] text-black"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-lg font-black text-[#0D0D0D]">
                            {step.title}
                          </h3>
                          {step.duration && (
                            <span className="border-2 border-black bg-[#E8E8E8] px-2 py-0.5 text-[11px] font-black text-black">
                              {step.duration}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-[15px] leading-[1.8] text-black/75">
                          {step.description}
                        </p>
                      </motion.li>
                    );
                  })}
                </ol>
              </section>

              {/* Results */}
              <section id="project-results" className="mt-12 scroll-mt-8">
                <SectionTitle>النتائج</SectionTitle>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {project.results.map((r) => (
                    <div
                      key={r.label}
                      className="border-2 border-black bg-[#FACC14] p-5 shadow-[3px_2px_0_0_#000]"
                    >
                      <p
                        dir="ltr"
                        className="inline-block font-display text-[40px] font-black leading-none text-black"
                      >
                        {r.value}
                      </p>
                      <p className="mt-2 text-[13px] font-bold text-black">
                        {r.label}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Gallery Grid */}
              <section id="project-gallery" className="mt-12 scroll-mt-8">
                <SectionTitle>معرض الصور</SectionTitle>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {project.gallery.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setLightbox(i)}
                      aria-label={`تكبير صورة ${i + 1} من مشروع ${project.title}`}
                      className="group relative aspect-video cursor-zoom-in overflow-hidden border-2 border-black bg-[#E8E8E8] shadow-[3px_2px_0_0_#000] transition hover:-translate-y-0.5 hover:shadow-[6px_4px_0_0_#000]"
                    >
                      <Image
                        src={getImgPath(src)}
                        alt={`${project.title} — ${i + 1}`}
                        fill
                        loading="lazy"
                        sizes="(min-width: 640px) 33vw, 50vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute end-2 top-2 flex size-8 items-center justify-center border-2 border-black bg-[#FACC14] text-black opacity-0 shadow-[2px_2px_0_0_#000] transition-opacity group-hover:opacity-100">
                        <ZoomIn className="size-4" />
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Bottom CTA */}
              <section className="mt-12 border-2 border-black bg-black p-6 text-white">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="text-xl font-black">عايز مشروع بنفس الفكرة؟</p>
                  <a
                    href="https://wa.me/201505991425"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 border-[3px] border-black bg-[#FACC14] px-6 py-3 text-base font-black text-black shadow-[6px_4px_0_0_#000] transition hover:-translate-y-0.5 hover:shadow-[8px_6px_0_0_#000] active:translate-x-px active:translate-y-px active:shadow-none sm:w-auto"
                  >
                    تواصل معي
                    <ArrowLeft className="size-4" />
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
                  <span
                    dir="ltr"
                    className="absolute end-4 top-4 border-2 border-white px-3 py-1 font-display text-sm font-black text-white"
                  >
                    {lightbox + 1} / {project.gallery.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label="إغلاق المعرض"
                    className="absolute start-4 top-4 flex size-11 cursor-pointer items-center justify-center border-2 border-black bg-[#FACC14] text-black shadow-[3px_2px_0_0_#000]"
                  >
                    <X className="size-5" />
                  </button>

                  <div
                    className="relative h-[75vh] w-full max-w-5xl border-2 border-white bg-black"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Image
                      src={getImgPath(project.gallery[lightbox])}
                      alt={`${project.title} — صورة مكبرة ${lightbox + 1}`}
                      fill
                      sizes="100vw"
                      className="object-contain"
                    />
                  </div>

                  {project.gallery.length > 1 && (
                    <div
                      className="mt-4 flex items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        aria-label="السابق"
                        onClick={() =>
                          setLightbox(
                            (i) =>
                              ((i ?? 0) - 1 + project.gallery.length) %
                              project.gallery.length
                          )
                        }
                        className="flex size-12 cursor-pointer items-center justify-center border-2 border-black bg-[#FACC14] text-black shadow-[3px_2px_0_0_#000]"
                      >
                        <ArrowRight className="size-5" />
                      </button>
                      <button
                        type="button"
                        aria-label="التالي"
                        onClick={() =>
                          setLightbox(
                            (i) => ((i ?? 0) + 1) % project.gallery.length
                          )
                        }
                        className="flex size-12 cursor-pointer items-center justify-center border-2 border-black bg-[#FACC14] text-black shadow-[3px_2px_0_0_#000]"
                      >
                        <ArrowLeft className="size-5" />
                      </button>
                    </div>
                  )}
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
      <h2 className="text-xl font-black tracking-tight text-[#0D0D0D] sm:text-2xl">
        {children}
      </h2>
    </div>
  );
}

function NumberChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex size-8 items-center justify-center border-2 border-black bg-[#FACC14] font-display text-sm font-black text-black shadow-[3px_2px_0_0_#000]">
      {children}
    </span>
  );
}
