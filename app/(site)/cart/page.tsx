import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import CartView from "@/components/CartView";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "سبد خرید خدمات وبینو",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <>
      <section className="page-hero" style={{ paddingBottom: "1.5rem" }}>
        <div className="container">
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <Link href="/shop">فروشگاه خدمات</Link>
            <span className="sep">/</span>
            <span aria-current="page">سبد خرید</span>
          </nav>
          <h1 className="h1">سبد خرید</h1>
          <p className="lead">خدمات انتخابی خود را بررسی و سفارش را نهایی کنید.</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <CartView />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="notice notice--info">
            <Icon name="shield" size={16} />
            <span>
              اطلاعات سفارش شما فقط برای هماهنگی خدمات استفاده می‌شود. برای سؤالات مربوط به
              فاکتور، از بخش پشتیبانی داشبورد مشتری استفاده کنید.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
