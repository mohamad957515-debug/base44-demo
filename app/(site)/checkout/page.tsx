import type { Metadata } from "next";
import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = {
  title: "تکمیل سفارش",
  description: "تکمیل سفارش خدمات وبینو",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <section className="page-hero" style={{ paddingBottom: "1.5rem" }}>
        <div className="container">
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <Link href="/cart">سبد خرید</Link>
            <span className="sep">/</span>
            <span aria-current="page">تکمیل سفارش</span>
          </nav>
          <h1 className="h1">تکمیل سفارش</h1>
          <p className="lead">اطلاعات تماس را وارد کنید تا کارشناس وبینو سفارش را نهایی کند.</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <CheckoutForm />
        </div>
      </section>
    </>
  );
}
