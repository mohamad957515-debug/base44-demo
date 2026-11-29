"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";

export default function AdminSettingsPage() {
  const { state, saveSettings } = useStore();
  const [form, setForm] = useState(state.settings);
  const [saved, setSaved] = useState(false);

  const checks = [
    { label: "شماره تماس", ok: Boolean(form.mobile || form.phone) },
    { label: "ایمیل", ok: Boolean(form.email) },
    { label: "آدرس دفتر", ok: Boolean(form.address) },
    { label: "لینک واتساپ", ok: Boolean(form.whatsapp) },
    { label: "اینستاگرام", ok: Boolean(form.instagram) },
  ];

  return (
    <div className="two-col">
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>اطلاعات تماس و برند</h2>
            <p>این اطلاعات در فوتر، صفحه تماس و دکمه‌های تماس سایت نمایش داده می‌شود</p>
          </div>
        </div>
        <form
          className="panel__body"
          onSubmit={(e) => {
            e.preventDefault();
            saveSettings(form);
            setSaved(true);
            window.setTimeout(() => setSaved(false), 2500);
          }}
        >
          <div className="field">
            <label className="label" htmlFor="se-brand">
              نام برند
            </label>
            <input
              id="se-brand"
              className="input"
              value={form.brandName}
              onChange={(e) => setForm((f) => ({ ...f, brandName: e.target.value }))}
            />
          </div>
          <div className="form-row">
            <div className="field">
              <label className="label" htmlFor="se-phone">
                تلفن ثابت
              </label>
              <input
                id="se-phone"
                className="input"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                dir="ltr"
                style={{ textAlign: "right" }}
                placeholder="۰۲۱-۰۰۰۰۰۰۰۰"
              />
            </div>
            <div className="field">
              <label className="label" htmlFor="se-mobile">
                موبایل / واتساپ
              </label>
              <input
                id="se-mobile"
                className="input"
                value={form.mobile}
                onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value }))}
                dir="ltr"
                style={{ textAlign: "right" }}
                placeholder="۰۹۱۲۰۰۰۰۰۰۰"
              />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label className="label" htmlFor="se-email">
                ایمیل
              </label>
              <input
                id="se-email"
                className="input"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                dir="ltr"
                style={{ textAlign: "right" }}
                placeholder="info@example.com"
              />
            </div>
            <div className="field">
              <label className="label" htmlFor="se-hours">
                ساعات پاسخ‌گویی
              </label>
              <input
                id="se-hours"
                className="input"
                value={form.hours}
                onChange={(e) => setForm((f) => ({ ...f, hours: e.target.value }))}
              />
            </div>
          </div>
          <div className="field">
            <label className="label" htmlFor="se-address">
              آدرس دفتر
            </label>
            <textarea
              id="se-address"
              className="textarea"
              style={{ minHeight: "4rem" }}
              value={form.address}
              onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
              placeholder="آدرس کامل دفتر"
            />
          </div>

          <div className="form-row">
            <div className="field">
              <label className="label" htmlFor="se-ig">
                اینستاگرام (آدرس کامل)
              </label>
              <input
                id="se-ig"
                className="input"
                value={form.instagram}
                onChange={(e) => setForm((f) => ({ ...f, instagram: e.target.value }))}
                dir="ltr"
                style={{ textAlign: "right" }}
                placeholder="https://instagram.com/…"
              />
            </div>
            <div className="field">
              <label className="label" htmlFor="se-li">
                لینکدین
              </label>
              <input
                id="se-li"
                className="input"
                value={form.linkedin}
                onChange={(e) => setForm((f) => ({ ...f, linkedin: e.target.value }))}
                dir="ltr"
                style={{ textAlign: "right" }}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label className="label" htmlFor="se-tg">
                تلگرام
              </label>
              <input
                id="se-tg"
                className="input"
                value={form.telegram}
                onChange={(e) => setForm((f) => ({ ...f, telegram: e.target.value }))}
                dir="ltr"
                style={{ textAlign: "right" }}
              />
            </div>
            <div className="field">
              <label className="label" htmlFor="se-wa">
                لینک واتساپ
              </label>
              <input
                id="se-wa"
                className="input"
                value={form.whatsapp}
                onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))}
                dir="ltr"
                style={{ textAlign: "right" }}
                placeholder="https://wa.me/98912…"
              />
            </div>
          </div>

          <button type="submit" className="btn btn--lime">
            {saved ? "ذخیره شد" : "ذخیره تنظیمات"}
            <Icon name={saved ? "check" : "edit"} size={16} />
          </button>
        </form>
      </div>

      <div className="stack" style={{ gap: "1.25rem" }}>
        <div className="panel">
          <div className="panel__head">
            <h2>وضعیت آماده‌سازی</h2>
          </div>
          <div className="panel__body" style={{ gap: ".5rem" }}>
            {checks.map((c) => (
              <div className="summary__row" key={c.label}>
                <span>{c.label}</span>
                <span className={c.ok ? "badge badge--ok" : "badge badge--warn"}>
                  {c.ok ? "ثبت شده" : "تکمیل نشده"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="notice notice--warn">
          <Icon name="phone" size={16} />
          <span>
            دکمه‌های تماس و واتساپ در سایت فقط پس از ثبت شماره و لینک واقعی فعال می‌شوند. تا آن
            زمان، این دکمه‌ها غیرفعال نمایش داده می‌شوند.
          </span>
        </div>
      </div>
    </div>
  );
}
