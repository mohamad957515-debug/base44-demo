import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "قوانین و مقررات",
  description: "قوانین و مقررات استفاده از خدمات و وب‌سایت وبینو.",
  alternates: { canonical: "/legal/terms" },
};

export default function TermsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <span aria-current="page">قوانین و مقررات</span>
          </nav>
          <h1 className="h1">قوانین و مقررات</h1>
          <p className="lead">
            استفاده از خدمات وبینو به معنای پذیرش این قوانین است. این متن چارچوب همکاری، تحویل و
            پشتیبانی را مشخص می‌کند.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container article">
          <div className="article__body">
            <h2>۱. دامنه خدمات</h2>
            <p>
              دامنه هر پروژه در پیشنهاد رسمی مشخص می‌شود. کارهایی که در پیشنهاد ذکر نشده باشند،
              خارج از دامنه پروژه محسوب می‌شوند و در صورت نیاز، پیشنهاد جداگانه دریافت می‌کنند.
            </p>
            <h2>۲. زمان‌بندی و تحویل</h2>
            <p>
              زمان‌بندی بر اساس همکاری به‌موقع کارفرما در ارائه محتوا و بازخورد تنظیم می‌شود.
              تأخیر در تأیید مراحل، زمان تحویل نهایی را جابه‌جا می‌کند.
            </p>
            <h2>۳. پرداخت</h2>
            <p>
              مبلغ و مراحل پرداخت در پیش‌فاکتور مشخص می‌شود. برای پروژه‌های بزرگ‌تر، پرداخت
              مرحله‌ای بر اساس تحویل‌های تعیین‌شده انجام می‌گیرد.
            </p>
            <h2>۴. مالکیت و حقوق</h2>
            <p>
              پس از تسویه کامل، حق استفاده از خروجی‌های نهایی پروژه به کارفرما منتقل می‌شود. وبینو
              می‌تواند پروژه را به‌صورت نمونه‌کار (با هماهنگی) منتشر کند.
            </p>
            <h2>۵. پشتیبانی</h2>
            <p>
              دوره پشتیبانی هر پروژه در پیشنهاد مشخص می‌شود. تغییرات جدید پس از پایان دوره
              پشتیبانی، در قالب درخواست جدید بررسی می‌شود.
            </p>
            <div className="notice notice--info">
              <Icon name="bell" size={16} />
              <span>
                این متن نسخه عمومی است. متن حقوقی نهایی باید توسط مشاور حقوقی وبینو تأیید و در
                پنل مدیریت به‌روزرسانی شود.
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
