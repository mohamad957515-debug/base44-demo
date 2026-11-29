"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";
import { comparisonRows, plans } from "@/lib/content";
import { cx } from "@/lib/format";

export default function PricingSection({ showTable = false }: { showTable?: boolean }) {
  const [mode, setMode] = useState<"project" | "monthly">("project");

  return (
    <>
      <div className="between" style={{ marginBottom: "1.5rem" }}>
        <p className="muted small" style={{ maxWidth: "40ch" }}>
          همه بسته‌ها بر اساس نیاز کسب‌وکار شما قابل تنظیم هستند. قیمت نهایی پس از جلسه شناخت
          اعلام می‌شود.
        </p>
        <div className="segmented" role="group" aria-label="حالت نمایش تعرفه">
          <button
            type="button"
            aria-pressed={mode === "project"}
            onClick={() => setMode("project")}
          >
            پروژه‌ای
          </button>
          <button
            type="button"
            aria-pressed={mode === "monthly"}
            onClick={() => setMode("monthly")}
          >
            ماهانه
          </button>
        </div>
      </div>

      <div className="plans">
        {plans.map((plan) => (
          <div
            key={plan.slug}
            className={cx("plan", plan.featured && "plan--featured")}
          >
            {plan.featured ? <span className="plan__badge">پیشنهاد وبینو</span> : null}
            <div>
              <h3 className="plan__name">{plan.name}</h3>
              <p className="plan__desc">{plan.desc}</p>
            </div>

            <div className="plan__price">
              <b>استعلام قیمت</b>
              <small>
                {mode === "project" ? "بر اساس دامنه پروژه" : "قابل تبدیل به قرارداد ماهانه"}
              </small>
            </div>

            <ul className="plan__features">
              {plan.features.map((f) => (
                <li key={f} className="plan__feature">
                  <Icon name="check" size={15} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <Link
              href={`/contact?plan=${plan.slug}#consult`}
              className={cx(
                "btn",
                plan.featured ? "btn--lime" : "btn--ghost",
                "btn--block"
              )}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>

      {showTable ? (
        <>
          <div className="compare">
            <div className="compare-wrap">
              <table>
                <caption className="sr-only">مقایسه بسته‌های خدمات وبینو</caption>
                <thead>
                  <tr>
                    <th scope="col">امکانات</th>
                    {plans.map((p) => (
                      <th scope="col" key={p.slug}>
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.label}>
                      <td>{row.label}</td>
                      {row.values.map((value, i) => (
                        <td key={i}>
                          {typeof value === "boolean" ? (
                            value ? (
                              <Icon
                                name="check"
                                size={17}
                                className="yes"
                                style={{ display: "inline" }}
                              />
                            ) : (
                              <span className="no">—</span>
                            )
                          ) : (
                            <span className="small">{value}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1.5rem", display: "grid", gap: ".75rem", gridTemplateColumns: "1fr auto", alignItems: "center" }}>
            <div>
              <h3 className="h3">بسته اختصاصی می‌خواهید؟</h3>
              <p className="muted small" style={{ marginTop: ".25rem" }}>
                ترکیب خدمات را بر اساس هدف، بودجه و مرحله رشد کسب‌وکار خود تعریف کنید.
              </p>
            </div>
            <Link href="/contact#consult" className="btn btn--ink">
              طراحی بسته اختصاصی
              <Icon name="arrow" size={17} className="i-arrow" />
            </Link>
          </div>
        </>
      ) : null}
    </>
  );
}
