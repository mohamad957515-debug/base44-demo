"use client";

import Link from "next/link";
import Icon from "./Icon";
import { useStore } from "@/lib/store";
import { normalizePhone } from "@/lib/format";

export default function MobileStickyCTA() {
  const { state } = useStore();
  const phone = state.settings.mobile || state.settings.phone;
  const whatsapp = state.settings.whatsapp;

  return (
    <div className="sticky-cta" role="navigation" aria-label="اقدام‌های سریع">
      {phone ? (
        <a className="sticky-cta__item" href={`tel:${normalizePhone(phone)}`}>
          <Icon name="phone" size={16} />
          تماس
        </a>
      ) : (
        <span
          className="sticky-cta__item"
          aria-disabled="true"
          title="شماره تماس پس از تنظیم در پنل مدیریت فعال می‌شود"
        >
          <Icon name="phone" size={16} />
          تماس
        </span>
      )}

      {whatsapp ? (
        <a
          className="sticky-cta__item"
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="whatsapp" size={16} />
          واتساپ
        </a>
      ) : (
        <span
          className="sticky-cta__item"
          aria-disabled="true"
          title="لینک واتساپ پس از تنظیم در پنل مدیریت فعال می‌شود"
        >
          <Icon name="whatsapp" size={16} />
          واتساپ
        </span>
      )}

      <Link href="/contact#consult" className="sticky-cta__item sticky-cta__item--primary">
        <Icon name="chat" size={16} />
        مشاوره رایگان
      </Link>
    </div>
  );
}
