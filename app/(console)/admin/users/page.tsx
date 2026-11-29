"use client";

import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate, faDigits } from "@/lib/format";

export default function AdminUsersPage() {
  const { state } = useStore();

  return (
    <>
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>کاربران پنل</h2>
            <p>دسترسی‌های نمونه برای بررسی رابط کاربری</p>
          </div>
          <div className="panel__head-actions">
            <span className="badge">{faDigits(2)} کاربر</span>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">کاربر</th>
                <th scope="col">نقش</th>
                <th scope="col">دسترسی</th>
                <th scope="col">وضعیت</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span className="cell-strong">مدیر وبینو</span>
                  <div className="cell-muted latin">admin@webino.ir</div>
                </td>
                <td>
                  <span className="badge badge--ink">مدیر</span>
                </td>
                <td className="cell-muted">درخواست‌ها، محتوا، فروش، تنظیمات</td>
                <td>
                  <span className="badge badge--ok">فعال</span>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="cell-strong">مشتری نمونه</span>
                  <div className="cell-muted latin">09120000000</div>
                </td>
                <td>
                  <span className="badge">مشتری</span>
                </td>
                <td className="cell-muted">پروژه‌ها، فایل‌ها، فاکتورها، تیکت‌ها</td>
                <td>
                  <span className="badge badge--ok">فعال</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>اعضای خبرنامه</h2>
            <p>ایمیل‌های ثبت‌شده از فرم فوتر</p>
          </div>
          <div className="panel__head-actions">
            <span className="badge">{faDigits(state.subscribers.length)} عضو</span>
          </div>
        </div>
        {state.subscribers.length === 0 ? (
          <div className="panel__body">
            <div className="empty">
              <span className="empty__icon">
                <Icon name="mail" size={18} />
              </span>
              <p className="small muted">هنوز ایمیلی ثبت نشده است.</p>
            </div>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">ایمیل</th>
                  <th scope="col">تاریخ عضویت</th>
                </tr>
              </thead>
              <tbody>
                {state.subscribers.map((s) => (
                  <tr key={s.email}>
                    <td className="latin">{s.email}</td>
                    <td className="cell-muted">{faDate(s.at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="notice notice--warn">
        <Icon name="lock" size={16} />
        <span>
          احراز هویت واقعی (کد یک‌بارمصرف یا رمز عبور امن) هنوز به سرویس پیامک متصل نشده است.
          نقش‌ها در این نسخه برای نمایش ساختار پنل تعریف شده‌اند.
        </span>
      </div>
    </>
  );
}
