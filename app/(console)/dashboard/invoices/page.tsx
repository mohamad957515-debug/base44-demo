"use client";

import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate, money } from "@/lib/format";

export default function InvoicesPage() {
  const { state } = useStore();

  return (
    <>
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>فاکتورها</h2>
            <p>وضعیت پرداخت و سررسید فاکتورهای پروژه</p>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">شماره</th>
                <th scope="col">پروژه</th>
                <th scope="col">مبلغ</th>
                <th scope="col">تاریخ صدور</th>
                <th scope="col">سررسید</th>
                <th scope="col">وضعیت</th>
                <th scope="col" />
              </tr>
            </thead>
            <tbody>
              {state.invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="cell-strong latin">{inv.number}</td>
                  <td>{inv.project}</td>
                  <td className="num">{money(inv.amount)}</td>
                  <td className="cell-muted">{faDate(inv.issuedAt)}</td>
                  <td className="cell-muted">{faDate(inv.dueAt)}</td>
                  <td>
                    <span
                      className={
                        inv.status === "پرداخت‌شده"
                          ? "badge badge--ok"
                          : inv.status === "در انتظار پرداخت"
                            ? "badge badge--warn"
                            : "badge"
                      }
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td>
                    <div className="cell-actions">
                      <button
                        type="button"
                        className="icon-btn"
                        title="فایل PDF فاکتور پس از اتصال به سیستم حسابداری فعال می‌شود"
                        aria-label="دانلود فاکتور"
                      >
                        <Icon name="download" size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="notice notice--info">
        <Icon name="bell" size={16} />
        <span>
          درگاه پرداخت آنلاین فعال نیست؛ برای تسویه فاکتور با تیم پروژه در بخش گفتگو هماهنگ کنید.
          فایل PDF هر فاکتور پس از اتصال به سیستم حسابداری در همین صفحه قابل دانلود می‌شود.
        </span>
      </div>
    </>
  );
}
