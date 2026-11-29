"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";
import Logo from "./Logo";
import { useStore } from "@/lib/store";
import { blogCategories, services } from "@/lib/content";
import { isValidIranMobile, normalizePhone } from "@/lib/format";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const { subscribe } = useStore();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    subscribe(email.trim());
    setStatus("done");
    setEmail("");
  };

  if (status === "done") {
    return (
      <p className="footer-note" style={{ color: "var(--lime)" }}>
        <Icon name="check" size={14} />
        عضویت شما ثبت شد. ممنون که همراه وبینو هستید.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="footer-news" noValidate>
      <label htmlFor={compact ? "newsletter-inline" : "newsletter"} className="sr-only">
        ایمیل برای خبرنامه
      </label>
      <div className="newsletter">
        <input
          id={compact ? "newsletter-inline" : "newsletter"}
          type="email"
          inputMode="email"
          placeholder="ایمیل شما"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          dir="ltr"
          style={{ textAlign: "right" }}
        />
        <button type="submit">عضویت</button>
      </div>
      {status === "error" ? (
        <span className="footer-note" style={{ color: "#ffb4b4" }}>
          یک ایمیل معتبر وارد کنید.
        </span>
      ) : null}
    </form>
  );
}

export default function Footer() {
  const { state } = useStore();
  const s = state.settings;
  const phone = s.mobile || s.phone;

  const socials = [
    { key: "instagram", label: "اینستاگرام", url: s.instagram },
    { key: "linkedin", label: "لینکدین", url: s.linkedin },
    { key: "telegram", label: "تلگرام", url: s.telegram },
    { key: "whatsapp", label: "واتساپ", url: s.whatsapp },
  ].filter((x) => x.url.trim().length > 0);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo onDark />
            <p>
              وبینو؛ شریک رشد دیجیتال کسب‌وکارهای ایرانی. از استراتژی و طراحی تا سئو، محتوا و
              کمپین، یک تیم برای رشد یکپارچه برند شما.
            </p>
            <div className="footer-news" id="footer-newsletter">
              <span className="h4" style={{ fontSize: "0.85rem" }}>
                خبرنامه رشد
              </span>
              <p className="tiny" style={{ color: "rgba(250,250,246,.45)" }}>
                نکته‌های کاربردی رشد دیجیتال، ماهی یک ایمیل.
              </p>
              <NewsletterForm />
            </div>
          </div>

          <div className="footer-col">
            <h3>خدمات</h3>
            <ul>
              {services.map((s2) => (
                <li key={s2.slug}>
                  <Link href={`/services/${s2.slug}`}>{s2.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>دسترسی سریع</h3>
            <ul>
              <li>
                <Link href="/">صفحه اصلی</Link>
              </li>
              <li>
                <Link href="/services">خدمات</Link>
              </li>
              <li>
                <Link href="/portfolio">نمونه‌کارها</Link>
              </li>
              <li>
                <Link href="/pricing">تعرفه‌ها</Link>
              </li>
              <li>
                <Link href="/about">درباره ما</Link>
              </li>
              <li>
                <Link href="/blog">وبلاگ</Link>
              </li>
              <li>
                <Link href="/contact">تماس با ما</Link>
              </li>
              <li>
                <Link href="/faq">سؤالات متداول</Link>
              </li>
              <li>
                <Link href="/shop">فروشگاه خدمات</Link>
              </li>
              <li>
                <Link href="/login">ورود مشتریان</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>ارتباط با وبینو</h3>
            <ul>
              <li>
                {phone ? (
                  <a href={`tel:${normalizePhone(phone)}`} dir="ltr" style={{ display: "inline-block" }}>
                    {phone}
                  </a>
                ) : (
                  <span style={{ opacity: 0.6 }}>شماره تماس: در پنل مدیریت تنظیم شود</span>
                )}
              </li>
              <li>
                {s.email ? (
                  <a href={`mailto:${s.email}`} dir="ltr" style={{ display: "inline-block" }}>
                    {s.email}
                  </a>
                ) : (
                  <span style={{ opacity: 0.6 }}>ایمیل: در پنل مدیریت تنظیم شود</span>
                )}
              </li>
              <li style={{ opacity: 0.6 }}>{s.address || "آدرس دفتر: در پنل مدیریت تنظیم شود"}</li>
              <li style={{ display: "flex", gap: ".4rem", alignItems: "center", opacity: 0.6 }}>
                <Icon name="clock" size={14} />
                {s.hours}
              </li>
            </ul>

            {socials.length > 0 ? (
              <div className="socials" style={{ marginTop: "1rem" }}>
                {socials.map((item) => (
                  <a
                    key={item.key}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    aria-label={item.label}
                  >
                    <Icon name={item.key as "instagram"} size={17} />
                  </a>
                ))}
              </div>
            ) : (
              <p className="tiny" style={{ color: "rgba(250,250,246,.35)", marginTop: "1rem" }}>
                لینک شبکه‌های اجتماعی پس از ثبت در پنل مدیریت نمایش داده می‌شود.
              </p>
            )}

            <p className="tiny" style={{ color: "rgba(250,250,246,.35)", marginTop: "1rem" }}>
              دسته‌بندی‌های وبلاگ:{" "}
              {blogCategories.slice(0, 4).map((c, i) => (
                <span key={c}>
                  <Link href={`/blog/category/${encodeURIComponent(c)}`}>{c}</Link>
                  {i < 3 ? " · " : ""}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>تمامی حقوق این وب‌سایت متعلق به وبینو است.</span>
          <div className="footer-bottom__links">
            <Link href="/legal/terms">قوانین و مقررات</Link>
            <Link href="/legal/privacy">حریم خصوصی</Link>
            <Link href="/contact">تماس با ما</Link>
            <Link href="/login">ورود مشتریان</Link>
          </div>
          <span className="footer-note">
            <Icon name="sparkle" size={13} />
            ساخته‌شده برای کسب‌وکارهای سراسر ایران
          </span>
        </div>
      </div>
    </footer>
  );
}
