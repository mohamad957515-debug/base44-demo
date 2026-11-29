"use client";

import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate } from "@/lib/format";

const demoFiles = [
  { name: "طرح صفحه اصلی — نسخه ۲", type: "طراحی", date: "2026-11-02" },
  { name: "راهنمای برند و رنگ‌ها", type: "سند", date: "2026-11-02" },
  { name: "گزارش پیشرفت هفته", type: "گزارش", date: "2026-11-02" },
];

export default function FilesPage() {
  const { state } = useStore();
  const count = state.projects.reduce((s, p) => s + p.files, 0);

  return (
    <>
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>فایل‌های پروژه</h2>
            <p>{count} فایل در حساب شما ثبت شده است</p>
          </div>
          <div className="panel__head-actions">
            <span className="badge">نمونه</span>
          </div>
        </div>
        {demoFiles.map((file) => (
          <div className="file-row" key={file.name}>
            <span className="file-row__icon">
              <Icon name="file" size={16} />
            </span>
            <div>
              <div style={{ fontSize: ".85rem", fontWeight: 600 }}>{file.name}</div>
              <div className="tiny muted">
                {file.type} · {faDate(file.date)}
              </div>
            </div>
            <button
              type="button"
              className="icon-btn"
              aria-label={`دانلود ${file.name}`}
              title="فایل پس از بارگذاری واقعی در پنل مدیریت قابل دانلود می‌شود"
            >
              <Icon name="download" size={15} />
            </button>
          </div>
        ))}
      </div>

      <div className="notice notice--info">
        <Icon name="bell" size={16} />
        <span>
          این فهرست نمونه است. فایل‌های واقعی تحویل، پس از بارگذاری توسط تیم پروژه در پنل مدیریت،
          در همین بخش قابل دانلود می‌شوند.
        </span>
      </div>
    </>
  );
}
