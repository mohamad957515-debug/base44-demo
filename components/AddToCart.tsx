"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";

export default function AddToCart({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { addToCart } = useStore();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div className="row" style={{ gap: ".6rem" }}>
      <div className="qty" aria-label="تعداد">
        <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="کاهش">
          −
        </button>
        <span aria-live="polite">{qty}</span>
        <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="افزایش">
          +
        </button>
      </div>
      <button
        type="button"
        className={compact ? "btn btn--lime btn--sm" : "btn btn--lime"}
        onClick={() => {
          addToCart(slug, qty);
          setAdded(true);
          window.setTimeout(() => setAdded(false), 2000);
        }}
      >
        {added ? "به سبد اضافه شد" : "افزودن به سبد خرید"}
        <Icon name={added ? "check" : "cart"} size={16} />
      </button>
      <Link href="/cart" className="btn btn--ghost">
        مشاهده سبد
      </Link>
    </div>
  );
}
