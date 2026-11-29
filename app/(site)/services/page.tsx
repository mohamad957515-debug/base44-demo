import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import Process from "@/components/Process";
import CtaBand from "@/components/CtaBand";
import Accordion from "@/components/Accordion";
import { faqs, industries, services } from "@/lib/content";
import { faDigits } from "@/lib/format";

export const metadata: Metadata = {
  title: "خدمات دیجیتال مارکتینگ",
  description:
    "خدمات وبینو: طراحی سایت، سئو تخصصی، تولید محتوا، مدیریت شبکه‌های اجتماعی، دیجیتال مارکتینگ و مشاوره رشد کسب‌وکار.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <span aria-current="page">خدمات</span>
          </nav>
          <span className="eyebrow">خدمات وبینو</span>
          <h1 className="h1" style={{ marginTop: "1rem" }}>
            یک تیم، شش مسیر تخصصی برای رشد دیجیتال
          </h1>
          <p className="lead">
            هر خدمت به‌تنهایی ارزشمند است، اما نتیجه واقعی زمانی شکل می‌گیرد که طراحی، محتوا،
            سئو و کمپین در یک استراتژی هماهنگ اجرا شوند. خدمات وبینو همین‌طور چیده شده‌اند.
          </p>
          <div className="hero__cta" style={{ marginTop: "1.75rem" }}>
            <Link href="/contact#consult" className="btn btn--lime btn--lg">
              دریافت مشاوره رایگان
              <Icon name="arrow" size={18} className="i-arrow" />
            </Link>
            <Link href="/pricing" className="btn btn--ghost btn--lg">
              مشاهده تعرفه‌ها
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-label="فهرست خدمات">
        <div className="container">
          <div className="grid grid-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 50} className="card card--hover">
                <div className="stack" style={{ gap: "1rem" }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="service-card__icon">
                      <Icon name={service.icon} size={22} />
                    </span>
                    <span className="badge">{faDigits(String(index + 1).padStart(2, "0"))}</span>
                  </div>
                  <div>
                    <h2 className="h3">{service.title}</h2>
                    <p className="muted small" style={{ marginTop: ".35rem" }}>
                      {service.short}
                    </p>
                  </div>
                  <ul className="stack" style={{ gap: ".5rem" }}>
                    {service.features.slice(0, 3).map((f) => (
                      <li key={f} className="row" style={{ gap: ".5rem", alignItems: "flex-start" }}>
                        <Icon
                          name="check"
                          size={15}
                          style={{ color: "var(--cyan-deep)", marginTop: ".35rem", flex: "none" }}
                        />
                        <span className="small muted">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${service.slug}`} className="link-arrow">
                    جزئیات و خروجی‌ها
                    <Icon name="arrow" size={16} className="i-arrow" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--gray" aria-labelledby="process-title">
        <div className="container">
          <SectionHead
            id="process-title"
            eyebrow="فرایند همکاری"
            title="چطور کار را پیش می‌بریم"
            desc="هر پروژه، مستقل از خدمت انتخابی، از همین پنج گام عبور می‌کند."
            center
          />
          <Process />
        </div>
      </section>

      <section className="section" aria-labelledby="industries-title">
        <div className="container">
          <SectionHead
            id="industries-title"
            eyebrow="صنایع"
            title="برای هر صنعت، یک مسیر مشخص"
            split
            action={{ label: "تماس با ما", href: "/contact" }}
          />
          <div className="industries">
            {industries.map((industry) => (
              <Link key={industry.slug} href={`/services/${industry.service}`} className="industry">
                {industry.title}
                <Icon name="arrow" size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container faq-layout">
          <div className="faq-layout__aside">
            <span className="eyebrow">پرسش‌های رایج</span>
            <h2 className="h2">قبل از شروع بدانید</h2>
            <Link href="/faq" className="link-arrow">
              همه سؤالات
              <Icon name="arrow" size={16} className="i-arrow" />
            </Link>
          </div>
          <Accordion items={faqs.slice(0, 5)} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
