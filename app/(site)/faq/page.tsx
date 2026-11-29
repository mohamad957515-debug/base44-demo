import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import Accordion from "@/components/Accordion";
import CtaBand from "@/components/CtaBand";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "سؤالات متداول",
  description:
    "پاسخ پرسش‌های رایج درباره طراحی سایت، سئو، تولید محتوا، تعرفه‌ها و فرایند همکاری با وبینو.",
  alternates: { canonical: "/faq" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <span aria-current="page">سؤالات متداول</span>
          </nav>
          <span className="eyebrow">پاسخ‌های روشن</span>
          <h1 className="h1" style={{ marginTop: "1rem" }}>
            سؤالات متداول
          </h1>
          <p className="lead">
            هر چیزی که پیش از شروع همکاری لازم است بدانید. اگر پاسخ سؤال شما اینجا نبود، در فرم
            مشاوره بپرسید.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container faq-layout">
          <div className="faq-layout__aside">
            <span className="eyebrow">موضوعات</span>
            <h2 className="h2">از کجا شروع کنم؟</h2>
            <p className="lead" style={{ fontSize: ".9rem" }}>
              اگر مطمئن نیستید کدام خدمت برای شما مناسب است، جلسه شناخت رایگان بهترین نقطه شروع
              است.
            </p>
            <Link href="/contact#consult" className="btn btn--lime">
              دریافت مشاوره رایگان
              <Icon name="arrow" size={17} className="i-arrow" />
            </Link>
            <div className="card" style={{ display: "grid", gap: ".5rem" }}>
              <span className="tiny muted">همچنین ببینید</span>
              <Link href="/pricing" className="link-arrow">
                تعرفه‌ها
                <Icon name="arrow" size={15} className="i-arrow" />
              </Link>
              <Link href="/services" className="link-arrow">
                خدمات
                <Icon name="arrow" size={15} className="i-arrow" />
              </Link>
            </div>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>

      <CtaBand
        title="پاسخ سؤال شما اینجا نبود؟"
        desc="در فرم مشاوره بنویسید؛ کارشناس وبینو پاسخ می‌دهد."
        primary={{ label: "پرسیدن سؤال", href: "/contact#consult" }}
        secondary={{ label: "مشاهده خدمات", href: "/services" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
