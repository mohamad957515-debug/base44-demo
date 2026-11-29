import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import ShopGrid from "@/components/ShopGrid";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "فروشگاه خدمات",
  description:
    "خرید خدمات دیجیتال وبینو: مشاوره تخصصی، ممیزی سئو، تحلیل سایت، استراتژی شبکه‌های اجتماعی و پکیج نگهداری.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <span aria-current="page">فروشگاه خدمات</span>
          </nav>
          <span className="eyebrow">فروشگاه خدمات</span>
          <h1 className="h1" style={{ marginTop: "1rem" }}>
            خدمت موردنیازتان را انتخاب کنید
          </h1>
          <p className="lead">
            خدمات مستقل وبینو برای زمانی که فقط به یک بخش مشخص نیاز دارید؛ از مشاوره تخصصی تا
            ممیزی سئو و پکیج نگهداری ماهانه.
          </p>
          <div className="notice notice--info" style={{ marginTop: "1.5rem", maxWidth: "62ch" }}>
            <Icon name="bell" size={16} />
            <span>
              قیمت‌ها نمونه و قابل ویرایش در پنل مدیریت هستند. درگاه پرداخت آنلاین در این نسخه
              فعال نیست و سفارش پس از ثبت، توسط تیم هماهنگ می‌شود.
            </span>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-label="خدمات فروشگاه">
        <div className="container">
          <ShopGrid />
        </div>
      </section>

      <CtaBand
        title="مطمئن نیستید کدام خدمت را انتخاب کنید؟"
        desc="در جلسه مشاوره رایگان، نیاز واقعی کسب‌وکار شما مشخص می‌شود."
        secondary={{ label: "مشاهده تعرفه‌ها", href: "/pricing" }}
      />
    </>
  );
}
