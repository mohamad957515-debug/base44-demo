import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PostCard from "@/components/PostCard";
import CtaBand from "@/components/CtaBand";
import { posts, postCategories } from "@/lib/blog";

export const metadata: Metadata = {
  title: "وبلاگ وبینو",
  description:
    "مقالات کاربردی درباره طراحی سایت، سئو، تولید محتوا، شبکه‌های اجتماعی و رشد فروش آنلاین.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <span aria-current="page">وبلاگ</span>
          </nav>
          <span className="eyebrow">وبلاگ وبینو</span>
          <h1 className="h1" style={{ marginTop: "1rem" }}>
            دانش کاربردی رشد دیجیتال
          </h1>
          <p className="lead">
            مقالات کوتاه و عملی درباره طراحی، سئو، محتوا و فروش آنلاین؛ نوشته‌شده برای
            کسب‌وکارهایی که می‌خواهند تصمیم‌های بهتری بگیرند.
          </p>
          <div className="filters" style={{ marginTop: "1.75rem", marginBottom: 0 }}>
            <Link href="/blog" className="chip is-active">
              همه مقالات
            </Link>
            {postCategories.map((c) => (
              <Link key={c} href={`/blog/category/${encodeURIComponent(c)}`} className="chip">
                {c}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-label="فهرست مقالات">
        <div className="container">
          <div className="posts">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>

          <div className="card" style={{ marginTop: "2rem", display: "grid", gap: ".75rem", justifyItems: "start" }}>
            <span className="badge badge--cyan">
              <Icon name="sparkle" size={12} /> خبرنامه رشد
            </span>
            <h2 className="h3">نکته‌های رشد دیجیتال، ماهی یک ایمیل</h2>
            <p className="muted small" style={{ maxWidth: "52ch" }}>
              برای عضویت در خبرنامه، از فرم انتهای صفحه استفاده کنید. ایمیل شما فقط برای ارسال
              خبرنامه استفاده می‌شود.
            </p>
            <Link href="#footer-newsletter" className="btn btn--ink btn--sm">
              رفتن به فرم عضویت
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="به‌جای خواندن، یک برنامه اختصاصی بگیرید"
        desc="در جلسه مشاوره، مسیر رشد کسب‌وکار شما را مشخص می‌کنیم."
      />
    </>
  );
}
