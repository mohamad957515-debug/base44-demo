"use client";

import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { projectStatuses } from "@/lib/content";
import { faDate, faDigits } from "@/lib/format";

export default function AdminProjectsPage() {
  const { state, updateProjectStatus } = useStore();

  return (
    <>
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>مدیریت پروژه‌ها</h2>
            <p>وضعیت و درصد پیشرفت را به‌روزرسانی کنید؛ تغییرات بلافاصله در داشبورد مشتری دیده می‌شود.</p>
          </div>
          <div className="panel__head-actions">
            <span className="badge">{faDigits(state.projects.length)} پروژه</span>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">پروژه</th>
                <th scope="col">خدمات</th>
                <th scope="col">مهلت</th>
                <th scope="col">وضعیت</th>
                <th scope="col">پیشرفت</th>
                <th scope="col">آخرین به‌روزرسانی</th>
              </tr>
            </thead>
            <tbody>
              {state.projects.map((p) => (
                <tr key={p.id}>
                  <td>
                    <span className="cell-strong">{p.title}</span>
                    <div className="cell-muted">
                      {p.customer} {p.demo ? "· نمونه" : ""}
                    </div>
                  </td>
                  <td className="cell-muted">{p.services.join(" · ")}</td>
                  <td className="cell-muted">{faDate(p.dueDate)}</td>
                  <td>
                    <select
                      value={p.status}
                      onChange={(e) => updateProjectStatus(p.id, e.target.value)}
                      aria-label={`وضعیت ${p.title}`}
                    >
                      {projectStatuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div className="row" style={{ gap: ".5rem", flexWrap: "nowrap" }}>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={p.progress}
                        onChange={(e) =>
                          updateProjectStatus(p.id, p.status, Number(e.target.value))
                        }
                        aria-label={`درصد پیشرفت ${p.title}`}
                        style={{ width: "7rem" }}
                      />
                      <span className="tiny num">{faDigits(p.progress)}٪</span>
                    </div>
                  </td>
                  <td className="cell-muted">{faDate(p.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="notice notice--info">
        <Icon name="bell" size={16} />
        <span>
          برای ساخت پروژه واقعی، ابتدا مشتری در بخش کاربران ثبت می‌شود و سپس پروژه به حساب او
          متصل می‌گردد. داده‌های فعلی نمونه هستند.
        </span>
      </div>
    </>
  );
}
