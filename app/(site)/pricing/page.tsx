import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PricingSection from "@/components/PricingSection";
import Accordion from "@/components/Accordion";
import CtaBand from "@/components/CtaBand";
import { faqs } from "@/lib/content";
import { products } from "@/lib/products";
import { money } from "@/lib/format";

export const metadata: Metadata = {
  title: "تعرفه خدمات و بسته‌ها",
  description:
    "تعرفه خدمات دیجیتال مارکتینگ وبینو: بسته‌های شروع دیجیتال، رشد هدفمند و مدیریت کامل برند، همراه با خدمات مستقل.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <span aria-current="page">تعرفه‌ها</span>
          </nav>
          <span className="eyebrow">تعرفه‌ها</span>
          <h1 className="h1" style={{ marginTop: "1rem" }}>
            شفاف، مرحله‌ای، متناسب با هدف
          </h1>
          <p className="lead">
            هیچ پروژه‌ای شبیه دیگری نیست. به‌جای قیمت‌های کلی، دامنه کار را مشخص می‌کنیم و
            پیشنهاد دقیق می‌دهیم تا بدانید برای چه چیزی هزینه می‌کنید.
          </p>
        </div>
      </section>

      <section className="section section--tight" aria-label="بسته‌های خدمات">
        <div className="container">
          <PricingSection showTable />
        </div>
      </section>

      <section className="section section--gray" aria-labelledby="addons-title">
        <div className="container">
          <div className="between" style={{ marginBottom: "1.75rem" }}>
            <div>
              <h2 className="h2" id="addons-title">
                خدمات مستقل
              </h2>
              <p className="muted small" style={{ marginTop: ".4rem" }}>
                اگر فقط به یک خدمت مشخص نیاز دارید، می‌توانید آن را جداگانه سفارش دهید.
              </p>
            </div>
            <Link href="/shop" className="link-arrow">
              فروشگاه خدمات
              <Icon name="arrow" size={16} className="i-arrow" />
            </Link>
          </div>

          <div className="grid grid-3">
            {products.slice(0, 3).map((p) => (
              <Link key={p.slug} href={`/shop/${p.slug}`} className="card card--hover">
                <div className="stack" style={{ gap: ".65rem" }}>
                  <span className="product-card__icon">
                    <Icon name={p.icon} size={19} />
                  </span>
                  <span className="h4">{p.title}</span>
                  <span className="tiny muted">{p.desc}</span>
                  <span className="product-card__price">
                    {money(p.price)} <small>/ {p.unit}</small>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="tiny muted" style={{ marginTop: "1rem" }}>
            قیمت‌های نمایش‌داده‌شده نمونه هستند و در پنل مدیریت قابل به‌روزرسانی‌اند.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="pricing-faq-title">
        <div className="container faq-layout">
          <div className="faq-layout__aside">
            <span className="eyebrow">پرسش‌های تعرفه</span>
            <h2 className="h2" id="pricing-faq-title">
              درباره قیمت و پرداخت
            </h2>
            <p className="lead" style={{ fontSize: ".9rem" }}>
              اگر پاسخ خود را پیدا نکردید، در فرم مشاوره بپرسید.
            </p>
            <Link href="/contact#consult" className="btn btn--lime">
              دریافت مشاوره رایگان
            </Link>
          </div>
          <Accordion items={faqs.slice(0, 6)} />
        </div>
      </section>

      <CtaBand
        title="پیشنهاد اختصاصی می‌خواهید؟"
        desc="دامنه کار، زمان‌بندی و هزینه را در یک سند شفاف دریافت می‌کنید."
      />
    </>
  );
}
