"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate } from "@/lib/format";

export default function TicketsPage() {
  const { state, addTicket, replyTicket, setTicketStatus } = useStore();
  const [selected, setSelected] = useState(state.tickets[0]?.id || "");
  const [subject, setSubject] = useState("");
  const [text, setText] = useState("");
  const [reply, setReply] = useState("");

  const ticket = state.tickets.find((t) => t.id === selected) || state.tickets[0];

  return (
    <div className="two-col">
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>{ticket ? ticket.subject : "تیکت‌ها"}</h2>
            <p>{ticket ? `${ticket.status} · ${ticket.priority}` : "پشتیبانی پروژه"}</p>
          </div>
          {ticket ? (
            <div className="panel__head-actions">
              <select
                className="select"
                value={ticket.status}
                onChange={(e) => setTicketStatus(ticket.id, e.target.value as "باز")}
                aria-label="وضعیت تیکت"
                style={{ minHeight: "2.4rem", fontSize: ".78rem" }}
              >
                {["باز", "در حال بررسی", "پاسخ داده شد", "بسته"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
        </div>

        {ticket ? (
          <>
            <div className="thread">
              {ticket.messages.map((m, i) => (
                <div
                  className={m.from === "customer" ? "bubble bubble--me" : "bubble"}
                  key={`${m.at}-${i}`}
                >
                  {m.text}
                  <span className="bubble__meta">
                    {m.from === "customer" ? "شما" : "تیم وبینو"} · {faDate(m.at)}
                  </span>
                </div>
              ))}
            </div>
            <form
              className="composer"
              onSubmit={(e) => {
                e.preventDefault();
                if (!reply.trim()) return;
                replyTicket(ticket.id, reply.trim());
                setReply("");
              }}
            >
              <input
                className="input"
                placeholder="پاسخ خود را بنویسید…"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                aria-label="متن پاسخ"
              />
              <button type="submit" className="btn btn--lime btn--sm">
                ارسال
                <Icon name="arrow" size={15} className="i-arrow" />
              </button>
            </form>
          </>
        ) : (
          <div className="panel__body">
            <div className="empty">
              <span className="empty__icon">
                <Icon name="ticket" size={18} />
              </span>
              <p className="small muted">تیکتی ثبت نشده است.</p>
            </div>
          </div>
        )}
      </div>

      <div className="stack" style={{ gap: "1.25rem" }}>
        <div className="panel">
          <div className="panel__head">
            <h2>تیکت جدید</h2>
          </div>
          <form
            className="panel__body"
            onSubmit={(e) => {
              e.preventDefault();
              if (subject.trim().length < 3 || text.trim().length < 3) return;
              addTicket(subject.trim(), text.trim());
              setSubject("");
              setText("");
            }}
          >
            <div className="field">
              <label className="label" htmlFor="tk-subject">
                موضوع
              </label>
              <input
                id="tk-subject"
                className="input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="مثلاً سؤال درباره فایل‌های تحویل"
              />
            </div>
            <div className="field">
              <label className="label" htmlFor="tk-text">
                توضیح
              </label>
              <textarea
                id="tk-text"
                className="textarea"
                style={{ minHeight: "5rem" }}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="جزئیات درخواست خود را بنویسید"
              />
            </div>
            <button type="submit" className="btn btn--ink btn--block">
              ثبت تیکت
            </button>
          </form>
        </div>

        <div className="panel">
          <div className="panel__head">
            <h2>فهرست تیکت‌ها</h2>
          </div>
          <div>
            {state.tickets.map((t) => (
              <button
                key={t.id}
                type="button"
                className="project-row"
                onClick={() => setSelected(t.id)}
                style={{
                  width: "100%",
                  textAlign: "start",
                  background: t.id === ticket?.id ? "#f7f9f8" : "transparent",
                  borderBottom: "1px solid #edf1ef",
                }}
              >
                <div>
                  <div className="project-row__title">{t.subject}</div>
                  <div className="project-row__meta">
                    {t.priority} · {faDate(t.updatedAt)}
                  </div>
                </div>
                <span
                  className={
                    t.status === "بسته"
                      ? "badge"
                      : t.status === "پاسخ داده شد"
                        ? "badge badge--ok"
                        : "badge badge--warn"
                  }
                >
                  {t.status}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
