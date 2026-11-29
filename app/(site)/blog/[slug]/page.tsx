import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import PostCard from "@/components/PostCard";
import CtaBand from "@/components/CtaBand";
import { posts } from "@/lib/blog";
import { faDate, readingTime } from "@/lib/format";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "مقاله یافت نشد" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const text = post.body.map((b) => ("text" in b ? b.text : b.items.join(" "))).join(" ");
  const headings = post.body.filter((b) => b.type === "h2") as { type: "h2"; text: string }[];
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: "وبینو" },
  };

  let headingIndex = 0;

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: "2rem" }}>
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <Link href="/blog">وبلاگ</Link>
            <span className="sep">/</span>
            <span aria-current="page">{post.category}</span>
          </nav>
          <span className="badge badge--cyan">{post.category}</span>
          <h1 className="h1" style={{ marginTop: ".9rem", maxWidth: "28ch" }}>
            {post.title}
          </h1>
          <div className="row" style={{ marginTop: "1rem", gap: ".75rem" }}>
            <span className="tiny muted">{post.author}</span>
            <span className="tiny muted">·</span>
            <span className="tiny muted">{faDate(post.date)}</span>
            <span className="tiny muted">·</span>
            <span className="tiny muted">{readingTime(text)}</span>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container article">
          <article className="article__body">
            <div
              className="post-card__cover"
              style={{ borderRadius: "var(--r-lg)", marginBottom: "1.75rem", aspectRatio: "16/7" }}
              aria-hidden="true"
            >
              <div className="post-cover-art">
                <span>webino.ir / blog</span>
              </div>
            </div>

            <p className="lead" style={{ fontSize: "1rem" }}>
              {post.excerpt}
            </p>

            {post.body.map((block, i) => {
              if (block.type === "p") return <p key={i}>{block.text}</p>;
              if (block.type === "quote")
                return (
                  <blockquote key={i}>
                    <p>{block.text}</p>
                  </blockquote>
                );
              if (block.type === "ul")
                return (
                  <ul key={i}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              headingIndex += 1;
              return (
                <h2 key={i} id={`section-${headingIndex}`}>
                  {block.text}
                </h2>
              );
            })}

            <div className="notice notice--info" style={{ marginTop: "2rem" }}>
              <Icon name="sparkle" size={16} />
              <span>
                این مقاله بخشی از دانش عمومی وبینو است. برای اجرای آن در کسب‌وکار خود، مشاوره
                تخصصی بگیرید.
              </span>
            </div>
          </article>

          <aside className="article__aside">
            <div className="toc">
              <span className="tiny muted">در این مقاله</span>
              {headings.map((h, i) => (
                <a key={h.text} href={`#section-${i + 1}`}>
                  {h.text}
                </a>
              ))}
            </div>
            <div className="card" style={{ display: "grid", gap: ".65rem" }}>
              <span className="h4">به مشاوره نیاز دارید؟</span>
              <p className="tiny muted">
                کارشناس وبینو وضعیت کسب‌وکار شما را بررسی می‌کند و مسیر پیشنهادی را توضیح می‌دهد.
              </p>
              <Link href="/contact#consult" className="btn btn--lime btn--sm">
                دریافت مشاوره
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--gray section--tight">
        <div className="container">
          <div className="between" style={{ marginBottom: "1.5rem" }}>
            <h2 className="h2">مقالات مرتبط</h2>
            <Link href="/blog" className="link-arrow">
              همه مقالات
              <Icon name="arrow" size={16} className="i-arrow" />
            </Link>
          </div>
          <div className="posts">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </>
  );
}
