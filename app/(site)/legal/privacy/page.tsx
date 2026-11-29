import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "حریم خصوصی",
  description: "سیاست حریم خصوصی وبینو و نحوه استفاده از اطلاعات کاربران.",
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <span aria-current="page">حریم خصوصی</span>
          </nav>
          <h1 className="h1">حریم خصوصی</h1>
          <p className="lead">
            اطلاعاتی که در فرم‌های وبینو ثبت می‌کنید، فقط برای پاسخ‌گویی و ارائه خدمات استفاده
            می‌شود.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container article">
          <div className="article__body">
            <h2>چه اطلاعاتی جمع‌آوری می‌شود</h2>
            <ul>
              <li>نام، شماره تماس و نام کسب‌وکار در فرم درخواست مشاوره</li>
              <li>ایمیل در صورت عضویت در خبرنامه</li>
              <li>اطلاعات سفارش در فروشگاه خدمات</li>
              <li>اطلاعات فنی مانند نوع مرورگر و منبع ورود (در صورت فعال بودن ابزار تحلیل)</li>
            </ul>
            <h2>نحوه استفاده</h2>
            <p>
              اطلاعات تماس برای پیگیری درخواست، ارائه پیشنهاد و اطلاع‌رسانی درباره سفارش استفاده
              می‌شود. اطلاعات شما برای اهداف تبلیغاتی به اشخاص ثالث فروخته نمی‌شود.
            </p>
            <h2>نگهداری و حذف</h2>
            <p>
              برای درخواست حذف اطلاعات خود، از طریق صفحه تماس با ما پیام دهید. درخواست حذف پس از
              بررسی و در کوتاه‌ترین زمان ممکن اعمال می‌شود.
            </p>
            <h2>ابزارهای تحلیلی</h2>
            <p>
              در صورت فعال‌سازی ابزارهای تحلیلی، این ابزارها ممکن است کوکی تنظیم کنند. پیش از
              فعال‌سازی هر ابزار ردیابی، رضایت کاربران به‌صورت شفاف دریافت می‌شود.
            </p>
            <div className="notice notice--info">
              <Icon name="lock" size={16} />
              <span>
                این متن نسخه عمومی است و باید پیش از انتشار نهایی با سیاست واقعی سازمان هماهنگ
                شود.
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
