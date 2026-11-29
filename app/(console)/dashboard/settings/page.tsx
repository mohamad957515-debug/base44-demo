"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";

export default function AccountSettingsPage() {
  const { state, saveProfile } = useStore();
  const [form, setForm] = useState(state.profile);
  const [saved, setSaved] = useState(false);

  return (
    <div className="two-col">
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>اطلاعات حساب</h2>
            <p>این اطلاعات برای هماهنگی پروژه استفاده می‌شود</p>
          </div>
        </div>
        <form
          className="panel__body"
          onSubmit={(e) => {
            e.preventDefault();
            saveProfile(form);
            setSaved(true);
            window.setTimeout(() => setSaved(false), 2500);
          }}
        >
          <div className="form-row">
            <div className="field">
              <label className="label" htmlFor="st-name">
                نام و نام خانوادگی
              </label>
              <input
                id="st-name"
                className="input"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </div>
            <div className="field">
              <label className="label" htmlFor="st-phone">
                شماره موبایل
              </label>
              <input
                id="st-phone"
                className="input"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                dir="ltr"
                style={{ textAlign: "right" }}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label className="label" htmlFor="st-email">
                ایمیل
              </label>
              <input
                id="st-email"
                className="input"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                dir="ltr"
                style={{ textAlign: "right" }}
              />
            </div>
            <div className="field">
              <label className="label" htmlFor="st-company">
                نام کسب‌وکار
              </label>
              <input
                id="st-company"
                className="input"
                value={form.company}
                onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
              />
            </div>
          </div>
          <div className="field">
            <label className="label" htmlFor="st-city">
              شهر
            </label>
            <input
              id="st-city"
              className="input"
              value={form.city}
              onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
            />
          </div>
          <button type="submit" className="btn btn--lime">
            {saved ? "ذخیره شد" : "ذخیره تغییرات"}
            <Icon name={saved ? "check" : "edit"} size={16} />
          </button>
        </form>
      </div>

      <div className="stack" style={{ gap: "1.25rem" }}>
        <div className="panel">
          <div className="panel__head">
            <h2>امنیت حساب</h2>
          </div>
          <div className="panel__body">
            <div className="notice notice--warn">
              <Icon name="lock" size={16} />
              <span>
                ورود به داشبورد در این نسخه نمایشی است. برای فعال‌سازی امنیت واقعی، ورود با کد
                یک‌بارمصرف پیامکی باید به سرویس پیامک متصل شود.
              </span>
            </div>
            <button type="button" className="btn btn--ghost btn--block" disabled>
              تغییر رمز عبور (پس از اتصال سرویس احراز هویت)
            </button>
          </div>
        </div>

        <div className="panel">
          <div className="panel__head">
            <h2>وضعیت حساب</h2>
          </div>
          <div className="panel__body" style={{ gap: ".5rem" }}>
            <div className="summary__row">
              <span>نوع حساب</span>
              <span className="badge">مشتری</span>
            </div>
            <div className="summary__row">
              <span>شماره تماس ثبت‌شده</span>
              <span className="latin">{state.session?.phone || "—"}</span>
            </div>
            <div className="summary__row">
              <span>پروژه‌های فعال</span>
              <span>{state.projects.filter((p) => p.status !== "تکمیل‌شده").length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
