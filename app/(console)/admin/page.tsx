"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate, faDigits, money } from "@/lib/format";
import { leadStatuses } from "@/lib/content";

export default function AdminOverview() {
  const { state } = useStore();
  const newLeads = state.leads.filter((l) => l.status === "جدید").length;
  const converted = state.leads.filter((l) => l.status === "تبدیل به مشتری").length;
  const revenue = state.orders.reduce((s, o) => s + (o.total - o.discount), 0);

  return (
    <>
      <div className="demo-ribbon">
        <Icon name="bell" size={14} />
        داده‌های این پنل نمونه هستند و برای نمایش ساختار مدیریت ثبت شده‌اند. درخواست‌های واقعی
        فرم مشاوره به‌صورت خودکار در همین جدول ثبت می‌شوند.
      </div>

      <div className="tiles">
        <div className="tile tile--accent">
          <span className="tile__label">
            <Icon name="users" size={14} /> کل درخواست‌ها
          </span>
          <span className="tile__value">{faDigits(state.leads.length)}</span>
          <span className="tile__foot">{faDigits(newLeads)} درخواست جدید</span>
        </div>
        <div className="tile">
          <span className="tile__label">
            <Icon name="target" size={14} /> تبدیل به مشتری
          </span>
          <span className="tile__value">{faDigits(converted)}</span>
          <span className="tile__foot">
            {state.leads.length
              ? `${faDigits(Math.round((converted / state.leads.length) * 100))}٪ نرخ تبدیل`
              : "بدون داده"}
          </span>
        </div>
        <div className="tile">
          <span className="tile__label">
            <Icon name="mail" size={14} /> اعضای خبرنامه
          </span>
          <span className="tile__value">{faDigits(state.subscribers.length)}</span>
          <span className="tile__foot">از فرم فوتر سایت</span>
        </div>
        <div className="tile">
          <span className="tile__label">
            <Icon name="cart" size={14} /> سفارش‌های فروشگاه
          </span>
          <span className="tile__value">{faDigits(state.orders.length)}</span>
          <span className="tile__foot">{revenue ? money(revenue) : "بدون سفارش"}</span>
        </div>
      </div>

      <div className="two-col">
        <div className="panel">
          <div className="panel__head">
            <div>
              <h2>آخرین درخواست‌ها</h2>
              <p>ثبت‌شده از فرم‌های سایت</p>
            </div>
            <div className="panel__head-actions">
              <Link href="/admin/leads" className="btn btn--ghost btn--sm">
                مدیریت درخواست‌ها
              </Link>
            </div>
          </div>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">نام</th>
                  <th scope="col">خدمت</th>
                  <th scope="col">منبع</th>
                  <th scope="col">تاریخ</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {state.leads.slice(0, 5).map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <span className="cell-strong">{lead.name}</span>
                      <div className="cell-muted latin">{lead.phone}</div>
                    </td>
                    <td>{lead.service}</td>
                    <td className="cell-muted">{lead.source}</td>
                    <td className="cell-muted">{faDate(lead.createdAt)}</td>
                    <td>
                      <span
                        className={
                          lead.status === "جدید"
                            ? "badge badge--warn"
                            : lead.status === "تبدیل به مشتری"
                              ? "badge badge--ok"
                              : "badge"
                        }
                      >
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="stack" style={{ gap: "1.25rem" }}>
          <div className="panel">
            <div className="panel__head">
              <h2>وضعیت قیف درخواست</h2>
            </div>
            <div className="panel__body" style={{ gap: ".65rem" }}>
              {leadStatuses.slice(0, 6).map((status) => {
                const count = state.leads.filter((l) => l.status === status).length;
                const percent = state.leads.length
                  ? Math.round((count / state.leads.length) * 100)
                  : 0;
                return (
                  <div key={status} className="stack" style={{ gap: ".25rem" }}>
                    <div className="row" style={{ justifyContent: "space-between" }}>
                      <span className="tiny">{status}</span>
                      <span className="tiny num muted">{faDigits(count)}</span>
                    </div>
                    <span className="progress">
                      <i style={{ width: `${percent}%` }} />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel">
            <div className="panel__head">
              <h2>اقدام سریع</h2>
            </div>
            <div className="panel__body" style={{ gap: ".5rem" }}>
              <Link href="/admin/leads" className="btn btn--ink btn--block">
                <Icon name="users" size={16} />
                بررسی درخواست جدید
              </Link>
              <Link href="/admin/content" className="btn btn--ghost btn--block">
                <Icon name="star" size={16} />
                افزودن نظر تأییدشده
              </Link>
              <Link href="/admin/settings" className="btn btn--ghost btn--block">
                <Icon name="phone" size={16} />
                تکمیل اطلاعات تماس
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
