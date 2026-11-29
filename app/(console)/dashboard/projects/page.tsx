"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate, faDigits } from "@/lib/format";

export default function ProjectsPage() {
  const { state } = useStore();

  return (
    <>
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>پروژه‌های شما</h2>
            <p>وضعیت، پیشرفت و مهلت هر پروژه</p>
          </div>
          <div className="panel__head-actions">
            <Link href="/dashboard/tickets" className="btn btn--ghost btn--sm">
              <Icon name="chat" size={15} />
              گفتگو با تیم
            </Link>
          </div>
        </div>

        {state.projects.length === 0 ? (
          <div className="panel__body">
            <div className="empty">
              <span className="empty__icon">
                <Icon name="layers" size={18} />
              </span>
              <p className="small muted">پروژه‌ای ثبت نشده است.</p>
            </div>
          </div>
        ) : (
          <div className="panel__body">
            <div className="grid grid-2">
              {state.projects.map((p) => (
                <div className="card" key={p.id} style={{ display: "grid", gap: ".85rem" }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="badge badge--cyan">{p.status}</span>
                    {p.demo ? <span className="badge">نمونه</span> : null}
                  </div>
                  <div>
                    <h3 className="h4">{p.title}</h3>
                    <p className="tiny muted" style={{ marginTop: ".2rem" }}>
                      {p.services.join(" · ")}
                    </p>
                  </div>
                  <div className="stack" style={{ gap: ".4rem" }}>
                    <div className="row" style={{ justifyContent: "space-between" }}>
                      <span className="tiny muted">پیشرفت</span>
                      <span className="tiny num">{faDigits(p.progress)}٪</span>
                    </div>
                    <span className="progress">
                      <i style={{ width: `${p.progress}%` }} />
                    </span>
                  </div>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="tiny muted">
                      <Icon name="calendar" size={13} /> مهلت: {faDate(p.dueDate)}
                    </span>
                    <span className="tiny muted">
                      <Icon name="file" size={13} /> {faDigits(p.files)} فایل
                    </span>
                  </div>
                  <div className="row" style={{ gap: ".4rem" }}>
                    <Link href="/dashboard/files" className="btn btn--ghost btn--sm">
                      فایل‌ها
                    </Link>
                    <Link href="/dashboard/reports" className="btn btn--ink btn--sm">
                      گزارش‌ها
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
