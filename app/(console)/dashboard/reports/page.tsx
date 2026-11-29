"use client";

import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDigits } from "@/lib/format";

export default function ReportsPage() {
  const { state } = useStore();
  const project = state.projects[0];

  return (
    <>
      <div className="tiles">
        {[
          { label: "پیشرفت کلی پروژه", value: project ? `${faDigits(project.progress)}٪` : "—" },
          { label: "بازدید ماه (نیازمند اتصال تحلیل)", value: "—" },
          { label: "نرخ تبدیل (نیازمند اتصال تحلیل)", value: "—" },
          { label: "درخواست‌های ثبت‌شده", value: faDigits(state.leads.length) },
        ].map((tile) => (
          <div className="tile" key={tile.label}>
            <span className="tile__label">{tile.label}</span>
            <span className="tile__value">{tile.value}</span>
          </div>
        ))}
      </div>

      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>روند پیشرفت</h2>
            <p>نمودار نمایشی؛ پس از اتصال ابزار تحلیل با داده واقعی پر می‌شود</p>
          </div>
          <div className="panel__head-actions">
            <span className="badge badge--warn">
              <Icon name="lock" size={12} />
              در انتظار داده
            </span>
          </div>
        </div>
        <div className="panel__body">
          <div className="mini-chart" aria-hidden="true">
            {[32, 46, 38, 58, 52, 70, 64, 82, 74, 90].map((h, i) => (
              <i key={i}>
                <b style={{ height: `${h}%`, opacity: 0.25 + i * 0.06 }} />
              </i>
            ))}
          </div>
          <p className="tiny muted">
            نمودار بالا ساختار گزارش را نشان می‌دهد و عدد واقعی ندارد. گزارش‌های تأییدشده توسط
            تیم وبینو در همین بخش منتشر می‌شود.
          </p>
        </div>
      </div>

      <div className="panel">
        <div className="panel__head">
          <h2>گزارش‌های منتشرشده</h2>
        </div>
        <div className="panel__body">
          <div className="empty">
            <span className="empty__icon">
              <Icon name="chart" size={18} />
            </span>
            <p className="small muted">
              هنوز گزارشی برای این حساب منتشر نشده است. پس از شروع پروژه، گزارش‌ها به‌صورت دوره‌ای
              در این بخش قرار می‌گیرد.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
