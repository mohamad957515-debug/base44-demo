"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { metrics, serviceOptions } from "@/lib/content";
import { faDigits } from "@/lib/format";

export default function AdminContentPage() {
  const { state, addTestimonial, removeTestimonial, addStat, removeStat } = useStore();
  const [t, setT] = useState({
    name: "",
    company: "",
    industry: "",
    service: serviceOptions[0],
    text: "",
    verified: true,
  });
  const [s, setS] = useState({ key: metrics[0].key, value: "", note: "", verified: true });

  return (
    <div className="two-col">
      <div className="stack" style={{ gap: "1.25rem" }}>
        <div className="panel">
          <div className="panel__head">
            <div>
              <h2>نظرات مشتریان</h2>
              <p>فقط نظرات تأییدشده در سایت نمایش داده می‌شوند</p>
            </div>
            <div className="panel__head-actions">
              <span className="badge">{faDigits(state.testimonials.length)} نظر</span>
            </div>
          </div>

          <form
            className="panel__body"
            onSubmit={(e) => {
              e.preventDefault();
              if (!t.name.trim() || !t.text.trim()) return;
              addTestimonial({ ...t, name: t.name.trim(), text: t.text.trim() });
              setT({ ...t, name: "", company: "", industry: "", text: "" });
            }}
          >
            <div className="form-row">
              <div className="field">
                <label className="label" htmlFor="ts-name">
                  نام مشتری
                </label>
                <input
                  id="ts-name"
                  className="input"
                  value={t.name}
                  onChange={(e) => setT((v) => ({ ...v, name: e.target.value }))}
                />
              </div>
              <div className="field">
                <label className="label" htmlFor="ts-company">
                  نام کسب‌وکار
                </label>
                <input
                  id="ts-company"
                  className="input"
                  value={t.company}
                  onChange={(e) => setT((v) => ({ ...v, company: e.target.value }))}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label className="label" htmlFor="ts-industry">
                  صنعت
                </label>
                <input
                  id="ts-industry"
                  className="input"
                  value={t.industry}
                  onChange={(e) => setT((v) => ({ ...v, industry: e.target.value }))}
                />
              </div>
              <div className="field">
                <label className="label" htmlFor="ts-service">
                  خدمت دریافت‌شده
                </label>
                <select
                  id="ts-service"
                  className="select"
                  value={t.service}
                  onChange={(e) => setT((v) => ({ ...v, service: e.target.value }))}
                >
                  {serviceOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="ts-text">
                متن نظر
              </label>
              <textarea
                id="ts-text"
                className="textarea"
                style={{ minHeight: "4.5rem" }}
                value={t.text}
                onChange={(e) => setT((v) => ({ ...v, text: e.target.value }))}
              />
            </div>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={t.verified}
                onChange={(e) => setT((v) => ({ ...v, verified: e.target.checked }))}
              />
              <span>این نظر با رضایت مشتری تأیید شده است.</span>
            </label>
            <button type="submit" className="btn btn--ink btn--sm">
              افزودن نظر
              <Icon name="plus" size={15} />
            </button>
          </form>

          {state.testimonials.length > 0 ? (
            <div>
              {state.testimonials.map((item) => (
                <div className="file-row" key={item.id}>
                  <span className="file-row__icon">
                    <Icon name="quote" size={15} />
                  </span>
                  <div>
                    <div style={{ fontSize: ".85rem", fontWeight: 600 }}>{item.name}</div>
                    <div className="tiny muted">
                      {item.company} · {item.service}
                    </div>
                  </div>
                  <div className="row" style={{ gap: ".4rem" }}>
                    <span className={item.verified ? "badge badge--ok" : "badge badge--warn"}>
                      {item.verified ? "تأییدشده" : "در انتظار"}
                    </span>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => removeTestimonial(item.id)}
                      aria-label="حذف نظر"
                    >
                      <Icon name="trash" size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="stack" style={{ gap: "1.25rem" }}>
        <div className="panel">
          <div className="panel__head">
            <div>
              <h2>آمار تأییدشده</h2>
              <p>فقط اعداد دارای سند</p>
            </div>
          </div>
          <form
            className="panel__body"
            onSubmit={(e) => {
              e.preventDefault();
              if (!s.value.trim()) return;
              addStat({ ...s, value: s.value.trim(), note: s.note.trim() });
              setS({ ...s, value: "", note: "" });
            }}
          >
            <div className="field">
              <label className="label" htmlFor="st-key">
                شاخص
              </label>
              <select
                id="st-key"
                className="select"
                value={s.key}
                onChange={(e) => setS((v) => ({ ...v, key: e.target.value }))}
              >
                {metrics.map((m) => (
                  <option key={m.key} value={m.key}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-row">
              <div className="field">
                <label className="label" htmlFor="st-value">
                  مقدار
                </label>
                <input
                  id="st-value"
                  className="input"
                  value={s.value}
                  onChange={(e) => setS((v) => ({ ...v, value: e.target.value }))}
                  placeholder="مثلاً ۴۲"
                  dir="ltr"
                  style={{ textAlign: "right" }}
                />
              </div>
              <div className="field">
                <label className="label" htmlFor="st-note">
                  منبع / توضیح
                </label>
                <input
                  id="st-note"
                  className="input"
                  value={s.note}
                  onChange={(e) => setS((v) => ({ ...v, note: e.target.value }))}
                  placeholder="مثلاً گزارش سرچ کنسول"
                />
              </div>
            </div>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={s.verified}
                onChange={(e) => setS((v) => ({ ...v, verified: e.target.checked }))}
              />
              <span>این عدد با سند تأیید شده و قابل انتشار است.</span>
            </label>
            <button type="submit" className="btn btn--ink btn--sm">
              ثبت شاخص
              <Icon name="plus" size={15} />
            </button>
          </form>

          <div>
            {state.stats.length === 0 ? (
              <p className="tiny muted" style={{ padding: "0 1.15rem 1.15rem" }}>
                هنوز شاخصی ثبت نشده است. بخش «سنجش نتیجه» در سایت تا آن زمان خالی می‌ماند.
              </p>
            ) : (
              state.stats.map((stat) => (
                <div className="file-row" key={stat.key}>
                  <span className="file-row__icon">
                    <Icon name="chart" size={15} />
                  </span>
                  <div>
                    <div style={{ fontSize: ".85rem", fontWeight: 600 }}>
                      {metrics.find((m) => m.key === stat.key)?.label || stat.key}: {stat.value}
                    </div>
                    <div className="tiny muted">{stat.note || "بدون توضیح"}</div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => removeStat(stat.key)}
                    aria-label="حذف شاخص"
                  >
                    <Icon name="trash" size={15} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="notice notice--warn">
          <Icon name="shield" size={16} />
          <span>
            اعداد بدون سند منتشر نمی‌شوند. تنها شاخص‌هایی که تیک تأیید دارند در سایت نمایش داده
            می‌شوند.
          </span>
        </div>
      </div>
    </div>
  );
}
