"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate, faDigits, money } from "@/lib/format";

export default function DashboardOverview() {
  const { state } = useStore();
  const projects = state.projects;
  const active = projects.filter((p) => p.status !== "تکمیل‌شده");
  const avg = active.length
    ? Math.round(active.reduce((s, p) => s + p.progress, 0) / active.length)
    : 0;
  const unpaid = state.invoices.filter((i) => i.status === "در انتظار پرداخت");
  const openTickets = state.tickets.filter((t) => t.status !== "بسته");

  return (
    <>
      <div className="demo-ribbon">
        <Icon name="bell" size={14} />
        این داشبورد با داده‌های نمونه نمایش داده می‌شود؛ پس از اتصال به سیستم واقعی، اطلاعات
        پروژه‌های شما جایگزین می‌شود.
      </div>

      <div className="tiles">
        <div className="tile tile--accent">
          <span className="tile__label">
            <Icon name="layers" size={14} /> پروژه‌های فعال
          </span>
          <span className="tile__value">{faDigits(active.length)}</span>
          <span className="tile__foot">از {faDigits(projects.length)} پروژه ثبت‌شده</span>
        </div>
        <div className="tile">
          <span className="tile__label">
            <Icon name="trend" size={14} /> میانگین پیشرفت
          </span>
          <span className="tile__value">
            {faDigits(avg)}
            <small>٪</small>
          </span>
          <span className="progress">
            <i style={{ width: `${avg}%` }} />
          </span>
        </div>
        <div className="tile">
          <span className="tile__label">
            <Icon name="invoice" size={14} /> فاکتور در انتظار
          </span>
          <span className="tile__value">{faDigits(unpaid.length)}</span>
          <span className="tile__foot">
            {unpaid.length ? money(unpaid.reduce((s, i) => s + i.amount, 0)) : "همه تسویه شده"}
          </span>
        </div>
        <div className="tile">
          <span className="tile__label">
            <Icon name="ticket" size={14} /> تیکت‌های باز
          </span>
          <span className="tile__value">{faDigits(openTickets.length)}</span>
          <span className="tile__foot">
            <Link href="/dashboard/tickets" className="link-arrow" style={{ fontSize: ".72rem" }}>
              مشاهده تیکت‌ها
            </Link>
          </span>
        </div>
      </div>

      <div className="two-col">
        <div className="panel">
          <div className="panel__head">
            <div>
              <h2>پروژه‌های در جریان</h2>
              <p>وضعیت و پیشرفت هر پروژه</p>
            </div>
            <div className="panel__head-actions">
              <Link href="/dashboard/projects" className="btn btn--ghost btn--sm">
                همه پروژه‌ها
              </Link>
            </div>
          </div>
          <div>
            {projects.length === 0 ? (
              <div className="panel__body">
                <div className="empty">
                  <span className="empty__icon">
                    <Icon name="layers" size={18} />
                  </span>
                  <p className="small muted">هنوز پروژه‌ای به حساب شما اختصاص داده نشده است.</p>
                </div>
              </div>
            ) : (
              projects.map((p) => (
                <div className="project-row" key={p.id}>
                  <div>
                    <div className="project-row__title">{p.title}</div>
                    <div className="project-row__meta">
                      {p.services.join(" · ")} · مهلت: {faDate(p.dueDate)}
                    </div>
                  </div>
                  <span className="badge badge--cyan">{p.status}</span>
                  <div className="project-row__progress">
                    <span>پیشرفت</span>
                    <span className="progress">
                      <i style={{ width: `${p.progress}%` }} />
                    </span>
                    <span className="num">{faDigits(p.progress)}٪</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="stack" style={{ gap: "1.25rem" }}>
          <div className="panel">
            <div className="panel__head">
              <h2>اقدام‌های سریع</h2>
            </div>
            <div className="panel__body" style={{ gap: ".5rem" }}>
              <Link href="/dashboard/tickets" className="btn btn--ink btn--block">
                <Icon name="ticket" size={16} />
                ثبت تیکت جدید
              </Link>
              <Link href="/dashboard/meetings" className="btn btn--ghost btn--block">
                <Icon name="calendar" size={16} />
                رزرو جلسه
              </Link>
              <Link href="/dashboard/invoices" className="btn btn--ghost btn--block">
                <Icon name="invoice" size={16} />
                مشاهده فاکتورها
              </Link>
            </div>
          </div>

          <div className="panel">
            <div className="panel__head">
              <h2>آخرین رویدادها</h2>
            </div>
            <div className="panel__body">
              <div className="feed">
                {state.tickets.slice(0, 2).map((t) => (
                  <div className="feed__item" key={t.id}>
                    <span className="feed__dot feed__dot--active">
                      <Icon name="ticket" size={12} />
                    </span>
                    <div>
                      <div className="feed__title">{t.subject}</div>
                      <div className="feed__meta">
                        {t.status} · {faDate(t.updatedAt)}
                      </div>
                    </div>
                  </div>
                ))}
                {state.invoices.slice(0, 2).map((inv) => (
                  <div className="feed__item" key={inv.id}>
                    <span className="feed__dot">
                      <Icon name="invoice" size={12} />
                    </span>
                    <div>
                      <div className="feed__title">
                        فاکتور {inv.number} — {inv.status}
                      </div>
                      <div className="feed__meta">
                        {money(inv.amount)} · سررسید {faDate(inv.dueAt)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
