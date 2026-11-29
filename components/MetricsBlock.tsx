"use client";

import Link from "next/link";
import Icon from "./Icon";
import { metrics } from "@/lib/content";
import { useStore } from "@/lib/store";
import { faDigits } from "@/lib/format";

export default function MetricsBlock() {
  const { state, hydrated } = useStore();
  const verified = state.stats.filter((s) => s.verified && s.value.trim().length > 0);

  return (
    <>
      <div className="metrics">
        {metrics.map((metric) => {
          const stat = verified.find((s) => s.key === metric.key);
          return (
            <div className="metric" key={metric.key}>
              <span className="metric__label">{metric.label}</span>
              {stat ? (
                <>
                  <span className="metric__value">
                    {faDigits(stat.value)}
                    <small>{metric.unit}</small>
                  </span>
                  <span className="tiny" style={{ color: "rgba(250,250,246,.45)" }}>
                    {stat.note || "داده تأییدشده"}
                  </span>
                  <span className="metric__bar">
                    <i style={{ width: "100%" }} />
                  </span>
                </>
              ) : (
                <>
                  <span className="metric__pending">در انتظار داده تأییدشده</span>
                  <span className="tiny" style={{ color: "rgba(250,250,246,.35)" }}>
                    آمار تنها پس از ثبت و تأیید در پنل مدیریت نمایش داده می‌شود.
                  </span>
                  <span className="metric__bar" aria-hidden="true">
                    <i style={{ width: "0%" }} />
                  </span>
                </>
              )}
            </div>
          );
        })}
      </div>

      <div
        className="row"
        style={{
          justifyContent: "space-between",
          marginTop: "1.5rem",
          paddingTop: "1.25rem",
          borderTop: "1px solid var(--line-dark)",
          gap: "1rem",
        }}
      >
        <p className="tiny" style={{ color: "rgba(250,250,246,.45)", maxWidth: "60ch" }}>
          {hydrated && verified.length === 0
            ? "هنوز داده تأییدشده‌ای ثبت نشده است. وبینو اعداد بدون سند را منتشر نمی‌کند."
            : "همه شاخص‌ها از گزارش پروژه‌های واقعی استخراج و در پنل مدیریت ثبت می‌شوند."}
        </p>
        <Link href="/contact#consult" className="link-arrow link-arrow--light">
          بررسی وضعیت کسب‌وکار من
          <Icon name="arrow" size={16} className="i-arrow" />
        </Link>
      </div>
    </>
  );
}
