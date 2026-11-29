"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate } from "@/lib/format";

export default function MessagesPage() {
  const { state, sendMessage } = useStore();
  const [text, setText] = useState("");

  return (
    <div className="panel" style={{ maxWidth: "52rem" }}>
      <div className="panel__head">
        <div>
          <h2>گفتگو با تیم پروژه</h2>
          <p>پیام‌ها در ساعات کاری بررسی می‌شوند</p>
        </div>
        <div className="panel__head-actions">
          <span className="badge badge--ok">پاسخ‌گویی فعال</span>
        </div>
      </div>

      <div className="thread" style={{ minHeight: "18rem", alignContent: "end" }}>
        {state.messages.length === 0 ? (
          <p className="tiny muted">هنوز پیامی ارسال نشده است. اولین پیام را بنویسید.</p>
        ) : (
          state.messages.map((m) => (
            <div
              key={m.id}
              className={m.from === "customer" ? "bubble bubble--me" : "bubble"}
            >
              {m.text}
              <span className="bubble__meta">
                {m.from === "customer" ? "شما" : "تیم وبینو"} · {faDate(m.at)}
              </span>
            </div>
          ))
        )}
      </div>

      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          sendMessage(text.trim());
          setText("");
        }}
      >
        <input
          className="input"
          placeholder="پیام خود را بنویسید…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="متن پیام"
        />
        <button type="submit" className="btn btn--lime btn--sm">
          ارسال
          <Icon name="arrow" size={15} className="i-arrow" />
        </button>
      </form>
    </div>
  );
}
