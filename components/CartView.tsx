"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { money } from "@/lib/format";

export default function CartView() {
  const { state, setQty, removeFromCart, applyCoupon } = useStore();
  const [code, setCode] = useState(state.coupon);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);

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
        <h2 className="h3">سبد خرید شما خالی است</h2>
        <p className="muted small">
          از فروشگاه خدمات، خدمت موردنیاز خود را انتخاب و به سبد اضافه کنید.
        </p>
        <Link href="/shop" className="btn btn--lime btn--sm">
          رفتن به فروشگاه خدمات
          <Icon name="arrow" size={15} className="i-arrow" />
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div className="panel__head">
          <h2>خدمات انتخابی</h2>
          <span className="badge">{lines.length} مورد</span>
        </div>
        <div style={{ padding: "0 1.15rem" }}>
          {lines.map((line) => (
            <div className="cart-line" key={line.slug}>
              <div>
                <Link href={`/shop/${line.slug}`} className="cell-strong" style={{ fontWeight: 600 }}>
                  {line.product.title}
                </Link>
                <div className="tiny muted">
                  {money(line.product.price)} / {line.product.unit}
                </div>
              </div>
              <div className="qty">
                <button
                  type="button"
                  onClick={() => setQty(line.slug, line.qty - 1)}
                  aria-label={`کاهش ${line.product.title}`}
                >
                  −
                </button>
                <span>{line.qty}</span>
                <button
                  type="button"
                  onClick={() => setQty(line.slug, line.qty + 1)}
                  aria-label={`افزایش ${line.product.title}`}
                >
                  +
                </button>
              </div>
              <div className="row" style={{ gap: ".5rem" }}>
                <b className="num" style={{ fontSize: ".85rem" }}>
                  {money(line.product.price * line.qty)}
                </b>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => removeFromCart(line.slug)}
                  aria-label={`حذف ${line.product.title}`}
                >
                  <Icon name="trash" size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: "1rem 1.15rem" }}>
          <Link href="/shop" className="link-arrow">
            افزودن خدمت دیگر
            <Icon name="arrow" size={15} className="i-arrow" />
          </Link>
        </div>
      </div>

      <div className="summary">
        <h2 className="h4">خلاصه سفارش</h2>
        <div className="summary__row">
          <span>جمع خدمات</span>
          <span className="num">{money(subtotal)}</span>
        </div>
        <div className="summary__row">
          <span>تخفیف</span>
          <span className="num">{discount > 0 ? `− ${money(discount)}` : "—"}</span>
        </div>
        <div className="summary__row summary__row--total">
          <span>مبلغ قابل پرداخت</span>
          <span className="num">{money(total)}</span>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const ok = applyCoupon(code);
            setMessage(
              ok
                ? { type: "ok", text: "کد تخفیف اعمال شد." }
                : { type: "error", text: "کد تخفیف معتبر نیست." }
            );
          }}
          style={{ display: "flex", gap: ".4rem" }}
        >
          <input
            className="input"
            placeholder="کد تخفیف"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            aria-label="کد تخفیف"
            dir="ltr"
            style={{ textAlign: "right", minHeight: "2.6rem" }}
          />
          <button type="submit" className="btn btn--ghost btn--sm">
            اعمال
          </button>
        </form>
        {message ? (
          <span className={message.type === "ok" ? "badge badge--ok" : "badge badge--danger"}>
            {message.text}
          </span>
        ) : null}

        <Link href="/checkout" className="btn btn--lime btn--block">
          ادامه فرایند سفارش
          <Icon name="arrow" size={16} className="i-arrow" />
        </Link>
        <p className="tiny muted">
          درگاه پرداخت آنلاین در این نسخه فعال نیست؛ سفارش ثبت می‌شود و کارشناس برای هماهنگی
          پرداخت و زمان‌بندی تماس می‌گیرد.
        </p>
      </div>
    </div>
  );
}
