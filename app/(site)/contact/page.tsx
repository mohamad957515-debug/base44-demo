import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import ConsultationForm from "@/components/ConsultationForm";
import ContactPanel from "@/components/ContactPanel";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "برای دریافت مشاوره رایگان و بررسی وضعیت کسب‌وکار خود، فرم درخواست مشاوره وبینو را تکمیل کنید.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <span aria-current="page">تماس با ما</span>
          </nav>
          <span className="eyebrow">تماس با وبینو</span>
          <h1 className="h1" style={{ marginTop: "1rem" }}>
            گفتگو را شروع کنیم
          </h1>
          <p className="lead">
            فرم زیر را تکمیل کنید یا از راه‌های ارتباطی ثبت‌شده استفاده کنید. کارشناس وبینو در
            اولین فرصت کاری پاسخ می‌دهد.
          </p>
        </div>
      </section>

      <section className="section section--tight" id="consult">
        <div className="container">
          <div className="cart-layout">
            <div className="card" style={{ display: "grid", gap: "1.25rem" }}>
              <div>
                <h2 className="h3">فرم درخواست مشاوره</h2>
                <p className="muted small" style={{ marginTop: ".35rem" }}>
                  اطلاعات شما فقط برای بررسی درخواست استفاده می‌شود.
                </p>
              </div>
              <ConsultationForm source="/contact" />
            </div>
            <ContactPanel />
          </div>
        </div>
      </section>

      <section className="section section--gray section--tight">
        <div className="container">
          <div className="grid grid-3">
            {[
              {
                icon: "chat" as const,
                title: "جلسه شناخت",
                desc: "در یک گفتگوی کوتاه، هدف، مخاطب و وضعیت فعلی کسب‌وکار را بررسی می‌کنیم.",
              },
              {
                icon: "file" as const,
                title: "پیشنهاد مکتوب",
                desc: "دامنه کار، زمان‌بندی و هزینه در یک سند شفاف برای شما ارسال می‌شود.",
              },
              {
                icon: "shield" as const,
                title: "بدون تعهد اولیه",
                desc: "مشاوره اولیه رایگان است و هیچ الزامی برای شروع همکاری وجود ندارد.",
              },
            ].map((item) => (
              <div className="card" key={item.title}>
                <div className="stack" style={{ gap: ".7rem" }}>
                  <span className="product-card__icon">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <span className="h4">{item.title}</span>
                  <span className="tiny muted">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="ترجیح می‌دهید مستقیم صحبت کنیم؟"
        desc="در صفحه سؤالات متداول پاسخ بسیاری از پرسش‌های اولیه را می‌بینید."
        primary={{ label: "سؤالات متداول", href: "/faq" }}
        secondary={{ label: "مشاهده خدمات", href: "/services" }}
      />
    </>
  );
}
