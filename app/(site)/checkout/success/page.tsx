import type { Metadata } from "next";
import Link from "next/link";
import OrderSuccess from "@/components/OrderSuccess";

export const metadata: Metadata = {
  title: "سفارش ثبت شد",
  robots: { index: false, follow: false },
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <section className="section" style={{ paddingTop: "9rem" }}>
      <div className="container" style={{ maxWidth: "46rem" }}>
        <nav className="crumbs" aria-label="مسیر صفحه">
          <Link href="/">صفحه اصلی</Link>
          <span className="sep">/</span>
          <Link href="/shop">فروشگاه خدمات</Link>
          <span className="sep">/</span>
          <span aria-current="page">ثبت سفارش</span>
        </nav>
        <OrderSuccess orderId={order || ""} />
      </div>
    </section>
  );
}
