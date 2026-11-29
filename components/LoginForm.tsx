"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import { useStore } from "@/lib/store";
import { isValidIranMobile } from "@/lib/format";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next");
  const { login } = useStore();
  const [tab, setTab] = useState<"login" | "register">("login");
  const [values, setValues] = useState({ name: "", phone: "", password: "" });
  const [error, setError] = useState("");

  // Let the session update land in the store before the guarded routes render,
  // otherwise their auth guard can bounce the user straight back to /login.
  const go = (path: string) => {
    window.setTimeout(() => router.push(path), 60);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidIranMobile(values.phone)) {
      setError("شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.");
      return;
    }
    if (values.password.length < 4) {
      setError("رمز عبور را وارد کنید (حداقل ۴ نویسه).");
      return;
    }
    if (tab === "register" && values.name.trim().length < 3) {
      setError("نام و نام خانوادگی را وارد کنید.");
      return;
    }
    setError("");
    login({
      name: tab === "register" ? values.name.trim() : "مشتری وبینو",
      phone: values.phone,
      email: "",
      role: "customer",
    });
    go(next || "/dashboard");
  };

  return (
    <div className="auth">
      <aside className="auth__aside">
        <div className="grid-bg grid-bg--dark" aria-hidden="true" />
        <span className="glow hero__glow-cyan" style={{ opacity: 0.35 }} aria-hidden="true" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <Logo onDark />
        </div>
        <div className="stack" style={{ gap: "1.25rem", position: "relative", zIndex: 1 }}>
          <h2 className="h2" style={{ fontSize: "clamp(1.5rem, 2.4vw, 2.1rem)" }}>
            پروژه‌هایتان را یک‌جا مدیریت کنید
          </h2>
          <ul className="stack" style={{ gap: ".8rem" }}>
            {[
              "پیگیری پیشرفت پروژه‌ها",
              "دریافت فایل‌های تحویل",
              "مشاهده و مدیریت فاکتورها",
              "گفتگوی مستقیم با تیم پروژه",
              "رزرو جلسه و ثبت تیکت",
            ].map((item) => (
              <li key={item} className="row" style={{ gap: ".6rem" }}>
                <Icon name="check" size={15} style={{ color: "var(--lime)" }} />
                <span style={{ fontSize: ".88rem", color: "rgba(250,250,246,.75)" }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="tiny" style={{ color: "rgba(250,250,246,.4)", position: "relative", zIndex: 1 }}>
          داشبورد وبینو برای مشتریان فعال و پروژه‌های در حال اجرا است.
        </p>
      </aside>

      <div className="auth__main">
        <div className="auth__form">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <Link href="/" className="link-arrow">
              <Icon name="arrow" size={15} className="i-arrow" />
              بازگشت به سایت
            </Link>
            <span className="badge">نسخه نمایشی</span>
          </div>

          <div>
            <h1 className="h2" style={{ fontSize: "1.6rem" }}>
              ورود به داشبورد
            </h1>
            <p className="muted small" style={{ marginTop: ".35rem" }}>
              برای مشاهده پروژه‌ها، فاکتورها و گفتگوها وارد شوید.
            </p>
          </div>

          <div className="auth__tabs" role="tablist" aria-label="ورود یا ثبت‌نام">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "login"}
              onClick={() => setTab("login")}
            >
              ورود
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "register"}
              onClick={() => setTab("register")}
            >
              ثبت‌نام
            </button>
          </div>

          <form onSubmit={submit} className="stack" style={{ gap: ".9rem" }} noValidate>
            {tab === "register" ? (
              <div className="field">
                <label className="label" htmlFor="lg-name">
                  نام و نام خانوادگی
                </label>
                <input
                  id="lg-name"
                  className="input"
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                  autoComplete="name"
                />
              </div>
            ) : null}

            <div className="field">
              <label className="label" htmlFor="lg-phone">
                شماره موبایل
              </label>
              <input
                id="lg-phone"
                className="input"
                value={values.phone}
                onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
                inputMode="tel"
                autoComplete="tel"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                dir="ltr"
                style={{ textAlign: "right" }}
              />
            </div>

            <div className="field">
              <label className="label" htmlFor="lg-pass">
                رمز عبور
              </label>
              <input
                id="lg-pass"
                className="input"
                type="password"
                value={values.password}
                onChange={(e) => setValues((v) => ({ ...v, password: e.target.value }))}
                autoComplete="current-password"
                dir="ltr"
                style={{ textAlign: "right" }}
              />
            </div>

            {error ? (
              <span className="error-text">
                <Icon name="close" size={13} /> {error}
              </span>
            ) : null}

            <button type="submit" className="btn btn--lime btn--block">
              {tab === "login" ? "ورود به داشبورد" : "ایجاد حساب و ورود"}
              <Icon name="arrow" size={17} className="i-arrow" />
            </button>
          </form>

          <div className="divider" />

          <div className="stack" style={{ gap: ".5rem" }}>
            <span className="tiny muted">ورود سریع برای بررسی نسخه نمایشی:</span>
            <div className="row">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  login({
                    name: "مشتری نمونه",
                    phone: "09120000000",
                    email: "",
                    role: "customer",
                  });
                  go(next || "/dashboard");
                }}
              >
                <Icon name="user" size={15} />
                ورود مشتری نمونه
              </button>
              <button
                type="button"
                className="btn btn--ink btn--sm"
                onClick={() => {
                  login({
                    name: "مدیر وبینو",
                    phone: "09120000000",
                    email: "",
                    role: "admin",
                  });
                  go("/admin");
                }}
              >
                <Icon name="shield" size={15} />
                ورود مدیر (نمایشی)
              </button>
            </div>
            <p className="tiny muted">
              این ورود نمایشی برای بررسی رابط کاربری است و جایگزین احراز هویت واقعی (کد یک‌بارمصرف
              یا رمز عبور) نیست.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
