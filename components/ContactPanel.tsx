"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { normalizePhone } from "@/lib/format";

export default function ContactPanel() {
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
    <div className="stack" style={{ gap: "1rem" }}>
      <div className="info-card">
        <span className="info-card__label">
          <Icon name="phone" size={13} /> تلفن تماس
        </span>
        {phone ? (
          <a
            className="info-card__value latin"
            href={`tel:${normalizePhone(phone)}`}
            style={{ direction: "ltr" }}
          >
            {phone}
          </a>
        ) : (
          <span className="info-card__value info-card__value--placeholder">
            پس از تنظیم در پنل مدیریت نمایش داده می‌شود
          </span>
        )}
      </div>

      <div className="info-card">
        <span className="info-card__label">
          <Icon name="mail" size={13} /> ایمیل
        </span>
        {s.email ? (
          <a className="info-card__value" href={`mailto:${s.email}`} dir="ltr">
            {s.email}
          </a>
        ) : (
          <span className="info-card__value info-card__value--placeholder">
            پس از تنظیم در پنل مدیریت نمایش داده می‌شود
          </span>
        )}
      </div>

      <div className="info-card">
        <span className="info-card__label">
          <Icon name="pin" size={13} /> آدرس دفتر
        </span>
        <span
          className={
            s.address ? "info-card__value" : "info-card__value info-card__value--placeholder"
          }
        >
          {s.address || "آدرس دقیق پس از ثبت در پنل مدیریت نمایش داده می‌شود"}
        </span>
      </div>

      <div className="info-card">
        <span className="info-card__label">
          <Icon name="clock" size={13} /> ساعات پاسخ‌گویی
        </span>
        <span className="info-card__value">{s.hours}</span>
      </div>

      <div className="card" style={{ display: "grid", gap: ".75rem" }}>
        <h3 className="h4">گفتگوی سریع</h3>
        {socials.length > 0 ? (
          <div className="row">
            {socials.map((item) => (
              <a
                key={item.key}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="btn btn--ghost btn--sm"
              >
                <Icon name={item.key as "instagram"} size={16} />
                {item.label}
              </a>
            ))}
          </div>
        ) : (
          <p className="tiny muted">
            لینک واتساپ، تلگرام و شبکه‌های اجتماعی فقط پس از ثبت آدرس واقعی در پنل مدیریت نمایش
            داده می‌شود.
          </p>
        )}
        <Link href="/faq" className="link-arrow" style={{ marginTop: ".25rem" }}>
          مشاهده سؤالات متداول
          <Icon name="arrow" size={15} className="i-arrow" />
        </Link>
      </div>

      <div
        className="card"
        style={{ display: "grid", gap: ".5rem", minHeight: "10rem", alignContent: "center" }}
        aria-label="موقعیت دفتر"
      >
        <span className="badge" style={{ justifySelf: "start" }}>
          <Icon name="pin" size={12} /> نقشه
        </span>
        <p className="tiny muted">
          موقعیت دقیق روی نقشه پس از ثبت آدرس دفتر در پنل مدیریت فعال می‌شود.
        </p>
      </div>
    </div>
  );
}
