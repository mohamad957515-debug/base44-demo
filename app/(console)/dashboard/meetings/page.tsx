"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate } from "@/lib/format";

export default function MeetingsPage() {
  const { state, addMeeting } = useStore();
  const [form, setForm] = useState({ title: "", date: "", time: "", mode: "آنلاین" as const });
  const [done, setDone] = useState(false);

  return (
    <div className="two-col">
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>جلسات پیش‌رو</h2>
            <p>جلسات هماهنگ‌شده با تیم پروژه</p>
          </div>
        </div>
        <div>
          {state.meetings.length === 0 ? (
            <div className="panel__body">
              <div className="empty">
                <span className="empty__icon">
                  <Icon name="calendar" size={18} />
                </span>
                <p className="small muted">جلسه‌ای رزرو نشده است.</p>
              </div>
            </div>
          ) : (
            state.meetings.map((m) => (
              <div className="file-row" key={m.id}>
                <span className="file-row__icon">
                  <Icon name="calendar" size={16} />
                </span>
                <div>
                  <div style={{ fontSize: ".85rem", fontWeight: 600 }}>{m.title}</div>
                  <div className="tiny muted">
                    {faDate(m.date)} · ساعت {m.time} · {m.mode}
                  </div>
                </div>
                <span
                  className={
                    m.status === "رزرو شده" ? "badge badge--ok" : "badge"
                  }
                >
                  {m.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="panel">
        <div className="panel__head">
          <h2>رزرو جلسه</h2>
        </div>
        <form
          className="panel__body"
          onSubmit={(e) => {
            e.preventDefault();
            if (!form.title.trim() || !form.date || !form.time) return;
            addMeeting({
              title: form.title.trim(),
              date: form.date,
              time: form.time,
              mode: form.mode,
            });
            setForm({ title: "", date: "", time: "", mode: "آنلاین" });
            setDone(true);
            window.setTimeout(() => setDone(false), 2500);
          }}
        >
          <div className="field">
            <label className="label" htmlFor="mt-title">
              موضوع جلسه
            </label>
            <input
              id="mt-title"
              className="input"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="مثلاً بررسی نسخه اول طراحی"
            />
          </div>
          <div className="form-row">
            <div className="field">
              <label className="label" htmlFor="mt-date">
                تاریخ
              </label>
              <input
                id="mt-date"
                className="input"
                type="date"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                dir="ltr"
              />
            </div>
            <div className="field">
              <label className="label" htmlFor="mt-time">
                ساعت
              </label>
              <input
                id="mt-time"
                className="input"
                type="time"
                value={form.time}
                onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                dir="ltr"
              />
            </div>
          </div>
          <div className="field">
            <label className="label" htmlFor="mt-mode">
              نوع جلسه
            </label>
            <select
              id="mt-mode"
              className="select"
              value={form.mode}
              onChange={(e) =>
                setForm((f) => ({ ...f, mode: e.target.value as "آنلاین" }))
              }
            >
              {["آنلاین", "تلفنی", "حضوری"].map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn--lime btn--block">
            {done ? "جلسه ثبت شد" : "ثبت درخواست جلسه"}
            <Icon name={done ? "check" : "calendar"} size={16} />
          </button>
          <p className="tiny muted">
            درخواست جلسه ثبت می‌شود و تیم پروژه زمان دقیق را تأیید می‌کند.
          </p>
        </form>
      </div>
    </div>
  );
}
