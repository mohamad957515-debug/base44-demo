"use client";

import { Fragment, useMemo, useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import { faDate, toCsv } from "@/lib/format";
import { leadStatuses } from "@/lib/content";

export default function AdminLeadsPage() {
  const { state, updateLead, removeLead } = useStore();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("همه");
  const [open, setOpen] = useState<string | null>(null);
  const [draft, setDraft] = useState({ notes: "", assignee: "", followUp: "" });

  const leads = useMemo(
    () =>
      state.leads.filter((l) => {
        const matchStatus = status === "همه" || l.status === status;
        const q = query.trim();
        const matchQuery =
          !q ||
          [l.name, l.phone, l.business, l.service, l.source].some((v) => v.includes(q));
        return matchStatus && matchQuery;
      }),
    [state.leads, query, status]
  );

  const exportCsv = () => {
    const csv = toCsv(
      leads.map((l) => ({
        name: l.name,
        phone: l.phone,
        business: l.business,
        service: l.service,
        budget: l.budget,
        city: l.city,
        source: l.source,
        status: l.status,
        createdAt: l.createdAt,
        message: l.message,
      })),
      ["name", "phone", "business", "service", "budget", "city", "source", "status", "createdAt", "message"]
    );
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "webino-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="panel">
      <div className="toolbar">
        <div className="toolbar__search">
          <input
            className="input"
            placeholder="جست‌وجوی نام، شماره یا کسب‌وکار…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="جست‌وجو در درخواست‌ها"
          />
        </div>
        <select
          className="select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="فیلتر وضعیت"
          style={{ maxWidth: "11rem" }}
        >
          <option value="همه">همه وضعیت‌ها</option>
          {leadStatuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button type="button" className="btn btn--ghost btn--sm" onClick={exportCsv}>
          <Icon name="download" size={15} />
          خروجی CSV
        </button>
        <span className="badge">{leads.length} درخواست</span>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">نام / تماس</th>
              <th scope="col">کسب‌وکار</th>
              <th scope="col">خدمت</th>
              <th scope="col">منبع</th>
              <th scope="col">تاریخ</th>
              <th scope="col">وضعیت</th>
              <th scope="col" />
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: "2rem" }}>
                  <span className="muted small">درخواستی با این فیلتر پیدا نشد.</span>
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <Fragment key={lead.id}>
                  <tr>
                    <td>
                      <span className="cell-strong">
                        {lead.name}
                        {lead.demo ? <span className="badge" style={{ marginInlineStart: ".4rem" }}>نمونه</span> : null}
                      </span>
                      <div className="cell-muted latin">{lead.phone}</div>
                    </td>
                    <td>
                      {lead.business || "—"}
                      <div className="cell-muted">{lead.city || "شهر ثبت نشده"}</div>
                    </td>
                    <td>{lead.service}</td>
                    <td className="cell-muted">{lead.source}</td>
                    <td className="cell-muted">{faDate(lead.createdAt)}</td>
                    <td>
                      <select
                        value={lead.status}
                        onChange={(e) => updateLead(lead.id, { status: e.target.value })}
                        aria-label={`وضعیت ${lead.name}`}
                      >
                        {leadStatuses.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <div className="cell-actions">
                        <button
                          type="button"
                          className="icon-btn"
                          aria-label="جزئیات درخواست"
                          onClick={() => {
                            if (open === lead.id) {
                              setOpen(null);
                            } else {
                              setOpen(lead.id);
                              setDraft({
                                notes: lead.notes,
                                assignee: lead.assignee,
                                followUp: lead.followUp,
                              });
                            }
                          }}
                        >
                          <Icon name={open === lead.id ? "close" : "eye"} size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          aria-label="حذف درخواست"
                          onClick={() => removeLead(lead.id)}
                        >
                          <Icon name="trash" size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                  {open === lead.id ? (
                    <tr>
                      <td colSpan={7} style={{ background: "#fafbfa" }}>
                        <div className="sheet" style={{ border: 0, background: "transparent", padding: 0 }}>
                          <div className="form-row">
                            <div className="field">
                              <span className="label">پیام درخواست</span>
                              <p className="small muted" style={{ lineHeight: 1.9 }}>
                                {lead.message || "پیامی ثبت نشده است."}
                              </p>
                              <span className="tiny muted">
                                بودجه: {lead.budget || "نامشخص"} · UTM: {lead.utm || "—"}
                              </span>
                            </div>
                            <div className="stack" style={{ gap: ".75rem" }}>
                              <div className="field">
                                <label className="label" htmlFor={`assignee-${lead.id}`}>
                                  کارشناس مسئول
                                </label>
                                <input
                                  id={`assignee-${lead.id}`}
                                  className="input"
                                  value={draft.assignee}
                                  onChange={(e) =>
                                    setDraft((d) => ({ ...d, assignee: e.target.value }))
                                  }
                                  placeholder="نام کارشناس"
                                />
                              </div>
                              <div className="field">
                                <label className="label" htmlFor={`follow-${lead.id}`}>
                                  تاریخ پیگیری بعدی
                                </label>
                                <input
                                  id={`follow-${lead.id}`}
                                  className="input"
                                  type="date"
                                  value={draft.followUp}
                                  onChange={(e) =>
                                    setDraft((d) => ({ ...d, followUp: e.target.value }))
                                  }
                                  dir="ltr"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="field">
                            <label className="label" htmlFor={`notes-${lead.id}`}>
                              یادداشت داخلی
                            </label>
                            <textarea
                              id={`notes-${lead.id}`}
                              className="textarea"
                              style={{ minHeight: "4.5rem" }}
                              value={draft.notes}
                              onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))}
                              placeholder="نتیجه تماس، نیاز مشتری، گام بعدی…"
                            />
                          </div>
                          <div className="row">
                            <button
                              type="button"
                              className="btn btn--ink btn--sm"
                              onClick={() => {
                                updateLead(lead.id, draft);
                                setOpen(null);
                              }}
                            >
                              ذخیره یادداشت
                              <Icon name="check" size={15} />
                            </button>
                            <span className="tiny muted">
                              آخرین به‌روزرسانی: {faDate(lead.createdAt)}
                            </span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
