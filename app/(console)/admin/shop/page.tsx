"use client";

import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate, faDigits, money } from "@/lib/format";

export default function AdminShopPage() {
  const { state, updateProduct } = useStore();

  return (
    <>
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>خدمات فروشگاه</h2>
            <p>قیمت و وضعیت نمایش هر خدمت را مدیریت کنید</p>
          </div>
          <div className="panel__head-actions">
            <span className="badge">{faDigits(state.products.length)} خدمت</span>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">خدمت</th>
                <th scope="col">دسته</th>
                <th scope="col">قیمت (تومان)</th>
                <th scope="col">واحد</th>
                <th scope="col">نمایش در سایت</th>
              </tr>
            </thead>
            <tbody>
              {state.products.map((p) => (
                <tr key={p.slug}>
                  <td className="cell-strong">{p.title}</td>
                  <td className="cell-muted">{p.category}</td>
                  <td>
                    <input
                      className="input"
                      type="number"
                      value={p.price}
                      onChange={(e) => updateProduct(p.slug, { price: Number(e.target.value) })}
                      aria-label={`قیمت ${p.title}`}
                      style={{ minHeight: "2.3rem", maxWidth: "9rem", fontSize: ".8rem" }}
                      dir="ltr"
                    />
                  </td>
                  <td>
                    <input
                      className="input"
                      value={p.unit || ""}
                      onChange={(e) => updateProduct(p.slug, { unit: e.target.value })}
                      aria-label={`واحد ${p.title}`}
                      style={{ minHeight: "2.3rem", maxWidth: "6rem", fontSize: ".8rem" }}
                    />
                  </td>
                  <td>
                    <label className="checkbox" style={{ margin: 0 }}>
                      <input
                        type="checkbox"
                        checked={p.active}
                        onChange={(e) => updateProduct(p.slug, { active: e.target.checked })}
                      />
                      <span className="tiny">{p.active ? "فعال" : "غیرفعال"}</span>
                    </label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>سفارش‌های ثبت‌شده</h2>
            <p>سفارش‌های فروشگاه خدمات</p>
          </div>
          <div className="panel__head-actions">
            <span className="badge">{faDigits(state.orders.length)} سفارش</span>
          </div>
        </div>
        {state.orders.length === 0 ? (
          <div className="panel__body">
            <div className="empty">
              <span className="empty__icon">
                <Icon name="cart" size={18} />
              </span>
              <p className="small muted">
                هنوز سفارشی ثبت نشده است. سفارش‌های جدید از صفحه تکمیل سفارش در همین جدول نمایش
                داده می‌شوند.
              </p>
            </div>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">شماره</th>
                  <th scope="col">مشتری</th>
                  <th scope="col">خدمات</th>
                  <th scope="col">مبلغ</th>
                  <th scope="col">تاریخ</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {state.orders.map((o) => (
                  <tr key={o.id}>
                    <td className="cell-strong latin">{o.id.slice(-6).toUpperCase()}</td>
                    <td>
                      {o.customer.name}
                      <div className="cell-muted latin">{o.customer.phone}</div>
                    </td>
                    <td className="cell-muted">
                      {o.items.map((i) => `${i.title} × ${i.qty}`).join(" · ")}
                    </td>
                    <td className="num">{money(o.total - o.discount)}</td>
                    <td className="cell-muted">{faDate(o.createdAt)}</td>
                    <td>
                      <span className="badge badge--warn">{o.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="notice notice--info">
        <Icon name="lock" size={16} />
        <span>
          درگاه پرداخت متصل نیست؛ سفارش‌ها با وضعیت «در انتظار پرداخت» ثبت می‌شوند و تسویه به‌صورت
          دستی هماهنگ می‌شود.
        </span>
      </div>
    </>
  );
}
