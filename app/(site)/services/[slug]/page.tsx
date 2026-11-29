import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Accordion from "@/components/Accordion";
import Process from "@/components/Process";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/content";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "خدمت یافت نشد" };
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const related = projects.slice(0, 2);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    areaServed: "IR",
    provider: { "@type": "Organization", name: "وبینو" },
  };

  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <Link href="/services">خدمات</Link>
            <span className="sep">/</span>
            <span aria-current="page">{service.title}</span>
          </nav>

          <div className="split-2" style={{ alignItems: "center" }}>
            <div className="stack" style={{ gap: "1.1rem" }}>
              <span className="eyebrow">{service.tagline}</span>
              <h1 className="h1">{service.title}</h1>
              <p className="lead">{service.intro}</p>
              <div className="hero__cta">
                <Link href="/contact#consult" className="btn btn--lime btn--lg">
                  دریافت مشاوره رایگان
                  <Icon name="arrow" size={18} className="i-arrow" />
                </Link>
                <Link href="/pricing" className="btn btn--ghost btn--lg">
                  مشاهده تعرفه‌ها
                </Link>
              </div>
            </div>

            <div className="card" style={{ display: "grid", gap: "1rem" }}>
              <div className="row" style={{ justifyContent: "space-between" }}>
                <span className="service-card__icon">
                  <Icon name={service.icon} size={24} />
                </span>
                <span className="badge badge--cyan">خروجی مشخص</span>
              </div>
              <h2 className="h4">در این خدمت تحویل می‌گیرید</h2>
              <div className="deliverables">
                {service.deliverables.map((d) => (
                  <div className="deliverable" key={d} style={{ padding: ".7rem .85rem" }}>
                    <Icon name="check" size={15} />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="features-title">
        <div className="container split-2">
          <div className="stack" style={{ gap: "1.1rem" }}>
            <h2 className="h2" id="features-title">
              این خدمت شامل چه مواردی است؟
            </h2>
            <ul className="stack" style={{ gap: ".65rem" }}>
              {service.features.map((f, i) => (
                <Reveal key={f} delay={i * 40} className="deliverable">
                  <Icon name="check" size={16} />
                  <span>{f}</span>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="stack" style={{ gap: "1.25rem" }}>
            <div className="before-after" aria-label="نمونه پیش و پس از اجرا">
              <div className="before">
                <span className="before-after__label">قبل</span>
                <div className="mock-lines" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <span className="tiny muted">ساختار نمونه — جایگزین با تصویر واقعی</span>
              </div>
              <div className="after">
                <span className="before-after__label">بعد</span>
                <div className="mock-lines" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <span className="tiny muted">ساختار نمونه — جایگزین با تصویر واقعی</span>
              </div>
            </div>

            <div className="card" style={{ display: "grid", gap: ".9rem" }}>
              <h3 className="h4">مناسب برای</h3>
              <div className="row">
                {["فروشگاه اینترنتی", "شرکت خدماتی", "استارتاپ", "برند شخصی"].map((t) => (
                  <span className="badge" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <p className="tiny muted">
                در جلسه شناخت مشخص می‌کنیم این خدمت برای کدام مرحله از رشد کسب‌وکار شما مناسب‌تر
                است.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <div className="between" style={{ marginBottom: "2rem" }}>
            <h2 className="h2">فرایند اجرا</h2>
            <Link href="/about" className="link-arrow">
              درباره روش کار وبینو
              <Icon name="arrow" size={16} className="i-arrow" />
            </Link>
          </div>
          <Process />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container split-2">
          <div className="stack" style={{ gap: "1.1rem" }}>
            <h2 className="h2">نمونه‌کارهای مرتبط</h2>
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/portfolio/${p.slug}`}
                className="card card--hover"
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}
              >
                <span>
                  <span className="h4" style={{ display: "block" }}>
                    {p.title}
                  </span>
                  <span className="tiny muted">
                    {p.industry} · {p.services.join(" · ")}
                  </span>
                </span>
                <Icon name="arrow" size={18} />
              </Link>
            ))}
            <p className="tiny muted">
              نمونه‌کارها پس از تکمیل با اطلاعات واقعی پروژه در پنل مدیریت به‌روزرسانی می‌شوند.
            </p>
          </div>

          <div className="stack" style={{ gap: "1.1rem" }}>
            <h2 className="h2">سؤالات این خدمت</h2>
            <Accordion items={service.faq} />
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <h2 className="h2" style={{ marginBottom: "1.5rem" }}>
            خدمات مرتبط
          </h2>
          <div className="grid grid-3">
            {others.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="card card--hover">
                <div className="row" style={{ gap: ".75rem", alignItems: "flex-start" }}>
                  <span className="service-card__icon" style={{ width: "2.4rem", height: "2.4rem" }}>
                    <Icon name={s.icon} size={18} />
                  </span>
                  <div>
                    <span className="h4" style={{ display: "block" }}>
                      {s.title}
                    </span>
                    <span className="tiny muted">{s.tagline}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`${service.title} را از کجا شروع کنیم؟`}
        desc="در یک جلسه کوتاه، وضعیت فعلی کسب‌وکار شما را بررسی می‌کنیم و مسیر پیشنهادی را توضیح می‌دهیم."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
