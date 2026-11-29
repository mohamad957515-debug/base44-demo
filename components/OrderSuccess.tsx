"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate, money } from "@/lib/format";

export default function OrderSuccess({ orderId }: { orderId: string }) {
  const { state, hydrated } = useStore();
  const order = state.orders.find((o) => o.id === orderId);

  if (!hydrated) {
    return <p className="muted small">در حال بارگذاری سفارش…</p>;
  }

  if (!order) {
    return (
      <div className="empty">
        <span className="empty__icon">
          <Icon name="file" size={20} />
        </span>
        <h2 className="h3">سفارش پیدا نشد</h2>
        <p className="muted small">
          اگر سفارش را ثبت کرده‌اید اما این پیام را می‌بینید، با پشتیبانی تماس بگیرید.
        </p>
        <Link href="/shop" className="btn btn--lime btn--sm">
          بازگشت به فروشگاه
        </Link>
      </div>
    );
  }

  const paid = order.total - order.discount;

  return (
    <div className="consult__success" style={{ justifyItems: "stretch", textAlign: "start" }}>
      <div className="row" style={{ gap: ".75rem" }}>
        <span className="success-mark">
          <Icon name="check" size={24} />
        </span>
        <div>
          <h2 className="h3">سفارش شما ثبت شد</h2>
          <p className="tiny muted">شماره سفارش: {order.id.slice(-6).toUpperCase()}</p>
        </div>
        <span className="badge badge--warn" style={{ marginInlineStart: "auto" }}>
          {order.status}
        </span>
      </div>

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        {order.items.map((item) => (
          <div className="cart-line" key={item.slug} style={{ paddingInline: "1.15rem" }}>
            <span>{item.title}</span>
            <span className="tiny muted">× {item.qty}</span>
            <b className="num small">{money(item.price * item.qty)}</b>
          </div>
        ))}
        <div style={{ padding: "1rem 1.15rem", display: "grid", gap: ".5rem" }}>
          <div className="summary__row">
            <span>تاریخ ثبت</span>
            <span>{faDate(order.createdAt)}</span>
          </div>
          <div className="summary__row">
            <span>تخفیف</span>
            <span className="num">{order.discount > 0 ? `− ${money(order.discount)}` : "—"}</span>
          </div>
          <div className="summary__row summary__row--total">
            <span>مبلغ نهایی</span>
            <span className="num">{money(paid)}</span>
          </div>
        </div>
      </div>

      <p className="tiny muted">
        پرداخت آنلاین در این نسخه فعال نیست؛ کارشناس وبینو برای هماهنگی پرداخت و شروع خدمات با
        شماره {order.customer.phone} تماس می‌گیرد.
      </p>

      <div className="row">
        <Link href="/dashboard" className="btn btn--ink btn--sm">
          پیگیری در داشبورد
        </Link>
        <Link href="/shop" className="btn btn--ghost btn--sm">
          خرید خدمت دیگر
        </Link>
      </div>
    </div>
  );
}
