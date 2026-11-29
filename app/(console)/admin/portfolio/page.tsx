"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import type { Project } from "@/lib/projects";

export default function AdminPortfolioPage() {
  const { state, updateCaseStudy } = useStore();
  const [open, setOpen] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<Project>>({});

  return (
    <>
      <div className="panel">
        <div className="panel__head">
          <div>
            <h2>محتوای نمونه‌کارها</h2>
            <p>
              عنوان، صنعت و متن چالش/راهکار هر پروژه را ویرایش کنید. تغییرات در صفحه نمونه‌کارها
              نمایش داده می‌شود.
            </p>
          </div>
          <div className="panel__head-actions">
            <Link href="/portfolio" className="btn btn--ghost btn--sm">
              <Icon name="external" size={15} />
              مشاهده صفحه
            </Link>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">پروژه</th>
                <th scope="col">دسته</th>
                <th scope="col">صنعت</th>
                <th scope="col">خدمات</th>
                <th scope="col" />
              </tr>
            </thead>
            <tbody>
              {state.caseStudies.map((project) => (
                <Fragment key={project.slug}>
                  <tr>
                    <td className="cell-strong">{project.title}</td>
                    <td className="cell-muted">{project.category}</td>
                    <td className="cell-muted">{project.industry}</td>
                    <td className="cell-muted">{project.services.join(" · ")}</td>
                    <td>
                      <div className="cell-actions">
                        <button
                          type="button"
                          className="icon-btn"
                          aria-label="ویرایش پروژه"
                          onClick={() => {
                            if (open === project.slug) {
                              setOpen(null);
                            } else {
                              setOpen(project.slug);
                              setDraft({
                                title: project.title,
                                category: project.category,
                                industry: project.industry,
                                challenge: project.challenge,
                                solution: project.solution,
                                services: project.services,
                              });
                            }
                          }}
                        >
                          <Icon name={open === project.slug ? "close" : "edit"} size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                  {open === project.slug ? (
                    <tr>
                      <td colSpan={5} style={{ background: "#fafbfa" }}>
                        <div className="stack" style={{ gap: ".85rem" }}>
                          <div className="form-row">
                            <div className="field">
                              <label className="label" htmlFor={`cs-title-${project.slug}`}>
                                عنوان پروژه
                              </label>
                              <input
                                id={`cs-title-${project.slug}`}
                                className="input"
                                value={draft.title ?? ""}
                                onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                              />
                            </div>
                            <div className="field">
                              <label className="label" htmlFor={`cs-industry-${project.slug}`}>
                                صنعت
                              </label>
                              <input
                                id={`cs-industry-${project.slug}`}
                                className="input"
                                value={draft.industry ?? ""}
                                onChange={(e) =>
                                  setDraft((d) => ({ ...d, industry: e.target.value }))
                                }
                              />
                            </div>
                          </div>
                          <div className="form-row">
                            <div className="field">
                              <label className="label" htmlFor={`cs-cat-${project.slug}`}>
                                دسته‌بندی
                              </label>
                              <input
                                id={`cs-cat-${project.slug}`}
                                className="input"
                                value={draft.category ?? ""}
                                onChange={(e) =>
                                  setDraft((d) => ({ ...d, category: e.target.value }))
                                }
                              />
                            </div>
                            <div className="field">
                              <label className="label" htmlFor={`cs-services-${project.slug}`}>
                                خدمات (با ویرگول جدا کنید)
                              </label>
                              <input
                                id={`cs-services-${project.slug}`}
                                className="input"
                                value={(draft.services ?? []).join("، ")}
                                onChange={(e) =>
                                  setDraft((d) => ({
                                    ...d,
                                    services: e.target.value
                                      .split(/[،,]/)
                                      .map((s) => s.trim())
                                      .filter(Boolean),
                                  }))
                                }
                              />
                            </div>
                          </div>
                          <div className="field">
                            <label className="label" htmlFor={`cs-challenge-${project.slug}`}>
                              چالش پروژه
                            </label>
                            <textarea
                              id={`cs-challenge-${project.slug}`}
                              className="textarea"
                              style={{ minHeight: "4rem" }}
                              value={draft.challenge ?? ""}
                              onChange={(e) =>
                                setDraft((d) => ({ ...d, challenge: e.target.value }))
                              }
                            />
                          </div>
                          <div className="field">
                            <label className="label" htmlFor={`cs-solution-${project.slug}`}>
                              راهکار اجراشده
                            </label>
                            <textarea
                              id={`cs-solution-${project.slug}`}
                              className="textarea"
                              style={{ minHeight: "4rem" }}
                              value={draft.solution ?? ""}
                              onChange={(e) =>
                                setDraft((d) => ({ ...d, solution: e.target.value }))
                              }
                            />
                          </div>
                          <div className="row">
                            <button
                              type="button"
                              className="btn btn--ink btn--sm"
                              onClick={() => {
                                updateCaseStudy(project.slug, draft);
                                setOpen(null);
                              }}
                            >
                              ذخیره تغییرات
                              <Icon name="check" size={15} />
                            </button>
                            <span className="tiny muted">
                              تغییرات فقط پس از تأیید محتوا منتشر می‌شود.
                            </span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="notice notice--warn">
        <Icon name="bell" size={16} />
        <span>
          نام مشتری، اعداد نتیجه و تصاویر واقعی پروژه هنوز ثبت نشده‌اند. تا زمان تکمیل، برچسب
          «نمونه» روی پروژه‌ها نمایش داده می‌شود.
        </span>
      </div>
    </>
  );
}
