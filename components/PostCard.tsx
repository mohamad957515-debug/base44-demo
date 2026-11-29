import Link from "next/link";
import Icon from "./Icon";
import type { Post } from "@/lib/blog";
import { faDate, readingTime } from "@/lib/format";

export default function PostCard({ post }: { post: Post }) {
  const text = post.body
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ");
  return (
    <article className="post-card">
      <Link href={`/blog/${post.slug}`} className="post-card__cover" aria-hidden="true" tabIndex={-1}>
        <div className="post-cover-art">
          <span>webino.ir / blog</span>
        </div>
        <span className="post-card__cat">{post.category}</span>
      </Link>
      <div className="post-card__body">
        <div className="post-card__meta">
          <span>{faDate(post.date)}</span>
          <span>·</span>
          <span>{readingTime(text)}</span>
        </div>
        <h3>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="link-arrow" style={{ marginTop: ".25rem" }}>
          خواندن مقاله
          <Icon name="arrow" size={15} className="i-arrow" />
        </Link>
      </div>
    </article>
  );
}
