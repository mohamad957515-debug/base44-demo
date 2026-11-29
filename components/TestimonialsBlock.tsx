"use client";

import Icon from "./Icon";
import { useStore } from "@/lib/store";

export default function TestimonialsBlock() {
  const { state, hydrated } = useStore();
  const items = state.testimonials.filter((t) => t.verified);

  if (!hydrated || items.length === 0) {
    return (
      <div className="testimonial-empty">
        <span className="quote-mark">
          <Icon name="quote" size={18} />
        </span>
        <h3 className="h3">هنوز نظر تأییدشده‌ای ثبت نشده است</h3>
        <p className="muted small" style={{ maxWidth: "48ch" }}>
          وبینو فقط نظرات واقعی و تأییدشده مشتریان را منتشر می‌کند. به‌محض ثبت نظر توسط
          مشتری و تأیید در پنل مدیریت، این بخش با نام، صنعت و خدمت دریافت‌شده تکمیل می‌شود.
        </p>
        <span className="badge">در انتظار نخستین نظر تأییدشده</span>
      </div>
    );
  }

  return (
    <div className="grid grid-3">
      {items.map((t) => (
        <figure className="card card--hover" key={t.id} style={{ display: "grid", gap: ".9rem" }}>
          <span className="quote-mark">
            <Icon name="quote" size={16} />
          </span>
          <blockquote style={{ fontSize: ".9rem", lineHeight: 2 }}>«{t.text}»</blockquote>
          <figcaption style={{ display: "flex", alignItems: "center", gap: ".6rem" }}>
            <span className="avatar" style={{ width: "2.4rem", height: "2.4rem" }}>
              {t.name.trim().charAt(0) || "و"}
            </span>
            <span>
              <span style={{ display: "block", fontSize: ".85rem", fontWeight: 700 }}>
                {t.name}
              </span>
              <span className="tiny muted">
                {t.company} · {t.industry} · {t.service}
              </span>
            </span>
            <span className="badge badge--ok" style={{ marginInlineStart: "auto" }}>
              <Icon name="check" size={12} />
              تأییدشده
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
