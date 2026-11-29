"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import CoverArt from "@/components/CoverArt";
import CtaBand from "@/components/CtaBand";
import { projects } from "@/lib/projects";
import { useStore } from "@/lib/store";

export default function CaseStudy({ slug }: { slug: string }) {
  const { state } = useStore();
  const list = state.caseStudies.length > 0 ? state.caseStudies : projects;
  const project = list.find((p) => p.slug === slug) || projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="section" style={{ paddingTop: "9rem" }}>
        <div className="container">
          <div className="empty">
            <span className="empty__icon">
              <Icon name="grid" size={18} />
            </span>
            <h1 className="h3">این پروژه پیدا نشد</h1>
            <Link href="/portfolio" className="btn btn--ghost btn--sm">
              بازگشت به نمونه‌کارها
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const index = list.findIndex((p) => p.slug === slug);
  const next = list[(index + 1) % list.length];

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: "2rem" }}>
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <Link href="/portfolio">نمونه‌کارها</Link>
            <span className="sep">/</span>
            <span aria-current="page">{project.title}</span>
          </nav>

          <div className="between" style={{ alignItems: "flex-start" }}>
            <div className="stack" style={{ gap: ".9rem", maxWidth: "46rem" }}>
              <div className="row">
                <span className="badge badge--warn">نمونه — جایگزین با پروژه واقعی</span>
                <span className="badge">{project.category}</span>
                <span className="badge">{project.industry}</span>
              </div>
              <h1 className="h1">{project.title}</h1>
              <p className="lead">
                ساختار این صفحه برای ارائه حرفه‌ای پروژه آماده شده است: چالش، راهکار، نتایج و
                گالری تصاویر.
              </p>
            </div>
            <div className="stack" style={{ gap: ".6rem", minWidth: "12rem" }}>
              <span className="tiny muted">خدمات این پروژه</span>
              <div className="row">
                {project.services.map((s) => (
                  <span className="chip chip--soft" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-label="تصویر پروژه">
        <div className="container">
          <div
            className="work-card__cover"
            style={{ aspectRatio: "16 / 9", borderRadius: "var(--r-xl)" }}
          >
            <div className="work-card__cover-inner">
              <CoverArt project={project} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container split-2">
          <div className="card" style={{ display: "grid", gap: ".7rem" }}>
            <span className="badge">چالش</span>
            <h2 className="h3">وضعیت اولیه پروژه</h2>
            <p className="muted small">{project.challenge}</p>
          </div>
          <div className="card" style={{ display: "grid", gap: ".7rem" }}>
            <span className="badge badge--cyan">راهکار</span>
            <h2 className="h3">آنچه اجرا شد</h2>
            <p className="muted small">{project.solution}</p>
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <div className="between" style={{ marginBottom: "1.5rem" }}>
            <div>
              <h2 className="h2">نتایج پروژه</h2>
              <p className="muted small" style={{ marginTop: ".4rem" }}>
                فقط اعداد تأییدشده و قابل استناد در این بخش منتشر می‌شوند.
              </p>
            </div>
            <span className="badge badge--warn">
              <Icon name="lock" size={12} />
              در انتظار داده تأییدشده
            </span>
          </div>

          <div className="grid grid-2">
            {project.results.map((r) => (
              <div className="card" key={r.label} style={{ display: "grid", gap: ".4rem" }}>
                <span className="tiny muted">{r.label}</span>
                <span style={{ fontSize: "1.15rem", fontWeight: 700 }}>{r.value}</span>
                <span className="progress" aria-hidden="true">
                  <i style={{ width: "0%" }} />
                </span>
              </div>
            ))}
          </div>

          <div className="gallery" style={{ marginTop: "1.5rem" }}>
            {Array.from({ length: project.gallery }).map((_, i) => (
              <div key={i}>
                <span className="ph">تصویر پروژه {i + 1} — جایگزین شود</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Link
            href={`/portfolio/${next.slug}`}
            className="card card--hover"
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}
          >
            <span>
              <span className="tiny muted">پروژه بعدی</span>
              <span className="h3" style={{ display: "block" }}>
                {next.title}
              </span>
            </span>
            <Icon name="arrow" size={22} />
          </Link>
        </div>
      </section>

      <CtaBand
        title="برای پروژه خودتان برنامه می‌خواهید؟"
        desc="یک جلسه کوتاه کافی است تا مسیر پیشنهادی و برآورد اولیه را دریافت کنید."
      />
    </>
  );
}
