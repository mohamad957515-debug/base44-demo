import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import PostCard from "@/components/PostCard";
import CtaBand from "@/components/CtaBand";
import { posts, postCategories } from "@/lib/blog";

export function generateStaticParams() {
  return postCategories.map((c) => ({ category: encodeURIComponent(c) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const name = decodeURIComponent(category);
  return {
    title: `مقالات ${name}`,
    description: `مقالات وبینو در دسته ${name}`,
    alternates: { canonical: `/blog/category/${category}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const name = decodeURIComponent(category);
  const filtered = posts.filter((p) => p.category === name);
  if (!postCategories.includes(name)) notFound();

  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <Link href="/blog">وبلاگ</Link>
            <span className="sep">/</span>
            <span aria-current="page">{name}</span>
          </nav>
          <span className="eyebrow">دسته‌بندی</span>
          <h1 className="h1" style={{ marginTop: "1rem" }}>
            مقالات {name}
          </h1>
          <div className="filters" style={{ marginTop: "1.5rem", marginBottom: 0 }}>
            <Link href="/blog" className="chip">
              همه مقالات
            </Link>
            {postCategories.map((c) => (
              <Link
                key={c}
                href={`/blog/category/${encodeURIComponent(c)}`}
                className={c === name ? "chip is-active" : "chip"}
              >
                {c}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="empty">
              <span className="empty__icon">
                <Icon name="file" size={20} />
              </span>
              <h2 className="h3">در این دسته هنوز مقاله‌ای منتشر نشده است</h2>
              <Link href="/blog" className="btn btn--ghost btn--sm">
                بازگشت به وبلاگ
              </Link>
            </div>
          ) : (
            <div className="posts">
              {filtered.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
