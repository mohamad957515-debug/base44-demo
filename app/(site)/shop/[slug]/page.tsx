import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import AddToCart from "@/components/AddToCart";
import CtaBand from "@/components/CtaBand";
import { products } from "@/lib/products";
import { money } from "@/lib/format";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "خدمت یافت نشد" };
  return {
    title: product.title,
    description: product.desc,
    alternates: { canonical: `/shop/${product.slug}` },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: "1.5rem" }}>
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <Link href="/shop">فروشگاه خدمات</Link>
            <span className="sep">/</span>
            <span aria-current="page">{product.title}</span>
          </nav>

          <div className="split-2" style={{ alignItems: "start" }}>
            <div className="stack" style={{ gap: "1rem" }}>
              <span className="badge badge--cyan">{product.category}</span>
              <h1 className="h1">{product.title}</h1>
              <p className="lead">{product.desc}</p>
              <ul className="stack" style={{ gap: ".6rem" }}>
                {product.features.map((f) => (
                  <li key={f} className="row" style={{ gap: ".5rem" }}>
                    <Icon name="check" size={15} style={{ color: "var(--cyan-deep)" }} />
                    <span className="small">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="summary" style={{ position: "static" }}>
              <span className="product-card__icon">
                <Icon name={product.icon} size={20} />
              </span>
              <span className="product-card__price" style={{ fontSize: "1.35rem" }}>
                {money(product.price)}
                <small>/ {product.unit}</small>
              </span>
              <p className="tiny muted">
                قیمت نمونه است و در پنل مدیریت قابل به‌روزرسانی می‌باشد. مالیات و شرایط پرداخت در
                پیش‌فاکتور نهایی مشخص می‌شود.
              </p>
              <AddToCart slug={product.slug} />
              <div className="divider" />
              <p className="tiny muted">
                نیاز به راهنمایی دارید؟{" "}
                <Link href="/contact#consult" style={{ textDecoration: "underline" }}>
                  مشاوره رایگان بگیرید
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="between" style={{ marginBottom: "1.5rem" }}>
            <h2 className="h2">خدمات مرتبط</h2>
            <Link href="/shop" className="link-arrow">
              همه خدمات
              <Icon name="arrow" size={16} className="i-arrow" />
            </Link>
          </div>
          <div className="shop-grid">
            {related.map((p) => (
              <Link key={p.slug} href={`/shop/${p.slug}`} className="product-card">
                <div className="product-card__top">
                  <span className="product-card__icon">
                    <Icon name={p.icon} size={18} />
                  </span>
                  <span className="badge">{p.category}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="product-card__price">
                  {money(p.price)} <small>/ {p.unit}</small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
