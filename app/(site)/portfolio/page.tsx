import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PortfolioGrid from "@/components/PortfolioGrid";
import CtaBand from "@/components/CtaBand";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "نمونه‌کارها",
  description:
    "نمونه‌کارهای وبینو در طراحی سایت، سئو، تولید محتوا، شبکه‌های اجتماعی و برندینگ.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <span aria-current="page">نمونه‌کارها</span>
          </nav>
          <span className="eyebrow">نمونه‌کارها</span>
          <h1 className="h1" style={{ marginTop: "1rem" }}>
            پروژه‌هایی با ساختار حرفه‌ای
          </h1>
          <p className="lead">
            این گالری برای نمایش ساختار، دسته‌بندی و کیفیت ارائه پروژه‌ها آماده شده است. هر پروژه
            پس از تکمیل، با اطلاعات واقعی مشتری، نتایج تأییدشده و تصاویر نهایی در پنل مدیریت
            جایگزین می‌شود.
          </p>
          <div className="notice notice--warn" style={{ marginTop: "1.5rem", maxWidth: "62ch" }}>
            <Icon name="bell" size={16} />
            <span>
              {projects.length} پروژه نمایشی ثبت شده است. نام مشتری، اعداد نتیجه و نظرات فقط پس از
              تأیید واقعی نمایش داده می‌شوند.
            </span>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-label="گالری پروژه‌ها">
        <div className="container">
          <PortfolioGrid />
        </div>
      </section>

      <CtaBand
        title="پروژه بعدی، کسب‌وکار شماست"
        desc="اگر می‌خواهید نمونه‌کاری شبیه صنعت خودتان ببینید، در جلسه مشاوره درخواست کنید."
        primary={{ label: "دریافت مشاوره رایگان", href: "/contact#consult" }}
        secondary={{ label: "مشاهده خدمات", href: "/services" }}
      />
    </>
  );
}
