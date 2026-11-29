"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { isValidIranMobile, money } from "@/lib/format";

type Errors = Partial<Record<"name" | "phone" | "email", string>>;

export default function CheckoutForm() {
  const router = useRouter();
  const { state, placeOrder } = useStore();
  const [values, setValues] = useState({ name: "", phone: "", email: "", note: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);

  const lines = state.cart
    .map((c) => {
      const product = state.products.find((p) => p.slug === c.slug);
      return product ? { ...c, product } : null;
    })
    .filter(Boolean) as { slug: string; qty: number; product: (typeof state.products)[number] }[];

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const rate = state.coupon === "WEBINO10" ? 10 : state.coupon === "GROWTH15" ? 15 : 0;
  const discount = Math.round((subtotal * rate) / 100);
  const total = subtotal - discount;

  if (lines.length === 0) {
    return (
      <div className="empty">
        <span className="empty__icon">
          <Icon name="cart" size={20} />
        </span>
        <h2 className="h3">برای تکمیل سفارش، ابتدا خدمتی انتخاب کنید</h2>
        <Link href="/shop" className="btn btn--lime btn--sm">
          رفتن به فروشگاه
        </Link>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (values.name.trim().length < 3) next.name = "نام و نام خانوادگی را وارد کنید.";
    if (!isValidIranMobile(values.phone)) next.phone = "شماره موبایل معتبر نیست.";
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
      next.email = "ایمیل معتبر نیست.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSending(true);
    const order = placeOrder({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      note: values.note.trim(),
    });
    router.push(`/checkout/success?order=${order.id}`);
  };

  return (
    <form onSubmit={submit} className="cart-layout" noValidate>
      <div className="card" style={{ display: "grid", gap: "1rem" }}>
        <h2 className="h3">اطلاعات سفارش‌دهنده</h2>
        <div className="form-row">
          <div className="field">
            <label className="label" htmlFor="co-name">
              نام و نام خانوادگی <span className="req">*</span>
            </label>
            <input
              id="co-name"
              className="input"
              value={values.name}
              onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
              aria-invalid={Boolean(errors.name)}
              autoComplete="name"
            />
            {errors.name ? <span className="error-text">{errors.name}</span> : null}
          </div>
          <div className="field">
            <label className="label" htmlFor="co-phone">
              شماره موبایل <span className="req">*</span>
            </label>
            <input
              id="co-phone"
              className="input"
              value={values.phone}
              onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
              aria-invalid={Boolean(errors.phone)}
              inputMode="tel"
              autoComplete="tel"
              placeholder="۰۹۱۲۳۴۵۶۷۸۹"
              dir="ltr"
              style={{ textAlign: "right" }}
            />
            {errors.phone ? <span className="error-text">{errors.phone}</span> : null}
          </div>
        </div>
        <div className="field">
          <label className="label" htmlFor="co-email">
            ایمیل (اختیاری)
          </label>
          <input
            id="co-email"
            className="input"
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            aria-invalid={Boolean(errors.email)}
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            style={{ textAlign: "right" }}
          />
          {errors.email ? <span className="error-text">{errors.email}</span> : null}
        </div>
        <div className="field">
          <label className="label" htmlFor="co-note">
            توضیحات سفارش
          </label>
          <textarea
            id="co-note"
            className="textarea"
            value={values.note}
            onChange={(e) => setValues((v) => ({ ...v, note: e.target.value }))}
            placeholder="اگر توضیح یا زمان‌بندی خاصی دارید بنویسید"
          />
        </div>

        <div className="notice notice--warn">
          <Icon name="lock" size={16} />
          <span>
            پرداخت آنلاین در این نسخه فعال نیست. با ثبت سفارش، کارشناس وبینو برای هماهنگی پرداخت
            و شروع خدمات با شما تماس می‌گیرد.
          </span>
        </div>
      </div>

      <div className="summary">
        <h2 className="h4">خلاصه سفارش</h2>
        {lines.map((l) => (
          <div className="summary__row" key={l.slug}>
            <span>
              {l.product.title} × {l.qty}
            </span>
            <span className="num">{money(l.product.price * l.qty)}</span>
          </div>
        ))}
        <div className="summary__row">
          <span>تخفیف</span>
          <span className="num">{discount > 0 ? `− ${money(discount)}` : "—"}</span>
        </div>
        <div className="summary__row summary__row--total">
          <span>مبلغ نهایی</span>
          <span className="num">{money(total)}</span>
        </div>
        <button type="submit" className="btn btn--lime btn--block" disabled={sending}>
          {sending ? "در حال ثبت سفارش…" : "ثبت سفارش"}
          {sending ? null : <Icon name="check" size={16} />}
        </button>
        <Link href="/cart" className="btn btn--ghost btn--block">
          بازگشت به سبد خرید
        </Link>
      </div>
    </form>
  );
}
