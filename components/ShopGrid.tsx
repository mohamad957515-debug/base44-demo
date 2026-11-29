"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { money } from "@/lib/format";
import { productCategories } from "@/lib/products";

export default function ShopGrid() {
  const { state, addToCart } = useStore();
  const [category, setCategory] = useState("همه");
  const [added, setAdded] = useState<string | null>(null);

  const items = state.products.filter(
    (p) => p.active && (category === "همه" || p.category === category)
  );

  return (
    <>
      <div className="filters" role="group" aria-label="دسته‌بندی خدمات">
        {productCategories.map((c) => (
          <button
            key={c}
            type="button"
            className="chip"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="shop-grid">
        {items.map((p) => (
          <article className="product-card" key={p.slug}>
            <div className="product-card__top">
              <span className="product-card__icon">
                <Icon name={p.icon} size={19} />
              </span>
              <span className="badge">{p.category}</span>
            </div>
            <h3>
              <Link href={`/shop/${p.slug}`}>{p.title}</Link>
            </h3>
            <p>{p.desc}</p>
            <span className="product-card__price">
              {money(p.price)} <small>/ {p.unit}</small>
            </span>
            <div className="product-card__foot">
              <button
                type="button"
                className="btn btn--lime btn--sm"
                style={{ flex: 1 }}
                onClick={() => {
                  addToCart(p.slug);
                  setAdded(p.slug);
                  window.setTimeout(() => setAdded(null), 1800);
                }}
              >
                {added === p.slug ? "به سبد اضافه شد" : "افزودن به سبد"}
                <Icon name={added === p.slug ? "check" : "cart"} size={15} />
              </button>
              <Link href={`/shop/${p.slug}`} className="btn btn--ghost btn--sm">
                جزئیات
              </Link>
            </div>
          </article>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="empty">
          <span className="empty__icon">
            <Icon name="cart" size={20} />
          </span>
          <h3 className="h3">خدمتی در این دسته فعال نیست</h3>
          <p className="muted small">دسته دیگری را انتخاب کنید یا با ما تماس بگیرید.</p>
        </div>
      ) : null}
    </>
  );
}
