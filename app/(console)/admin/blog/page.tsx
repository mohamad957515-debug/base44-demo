"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { posts } from "@/lib/blog";
import { faDate, faDigits, readingTime } from "@/lib/format";

export default function AdminBlogPage() {
  return (
    <>
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>مقالات وبلاگ</h2>
            <p>فهرست مقالات منتشرشده در سایت</p>
          </div>
          <div className="panel__head-actions">
            <span className="badge">{faDigits(posts.length)} مقاله</span>
            <Link href="/blog" className="btn btn--ghost btn--sm">
              <Icon name="external" size={15} />
              مشاهده وبلاگ
            </Link>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">عنوان</th>
                <th scope="col">دسته</th>
                <th scope="col">تاریخ انتشار</th>
                <th scope="col">زمان مطالعه</th>
                <th scope="col" />
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => {
                const text = post.body
                  .map((b) => ("text" in b ? b.text : b.items.join(" ")))
                  .join(" ");
                return (
                  <tr key={post.slug}>
                    <td className="cell-strong">{post.title}</td>
                    <td className="cell-muted">{post.category}</td>
                    <td className="cell-muted">{faDate(post.date)}</td>
                    <td className="cell-muted">{readingTime(text)}</td>
                    <td>
                      <div className="cell-actions">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="icon-btn"
                          aria-label={`مشاهده ${post.title}`}
                        >
                          <Icon name="eye" size={15} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="notice notice--info">
        <Icon name="bell" size={16} />
        <span>
          متن کامل مقالات در فایل محتوای سایت نگهداری می‌شود. برای ویرایشگر متن داخل پنل، اتصال به
          یک سیستم مدیریت محتوا (CMS) یا پایگاه داده لازم است؛ ساختار صفحه آماده و بدون تغییر
          باقی می‌ماند.
        </span>
      </div>
    </>
  );
}
