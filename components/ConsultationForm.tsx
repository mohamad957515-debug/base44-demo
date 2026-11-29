"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import { useStore } from "@/lib/store";
import { budgetOptions, serviceOptions } from "@/lib/content";
import { isValidIranMobile } from "@/lib/format";

type Errors = Partial<Record<"name" | "phone" | "service" | "consent", string>>;

export default function ConsultationForm({
  compact = false,
  source,
}: {
  compact?: boolean;
  source?: string;
}) {
  const pathname = usePathname();
  const { addLead } = useStore();
  const [values, setValues] = useState({
    name: "",
    phone: "",
    business: "",
    service: "",
    budget: "",
    message: "",
    consent: false,
    trap: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [ref, setRef] = useState("");

  const set = (key: keyof typeof values, value: string | boolean) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key as keyof Errors]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (values.name.trim().length < 3) next.name = "نام و نام خانوادگی را کامل وارد کنید.";
    if (!isValidIranMobile(values.phone))
      next.phone = "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.";
    if (!values.service) next.service = "خدمت موردنیاز را انتخاب کنید.";
    if (!values.consent) next.consent = "برای ارسال درخواست، تأیید شرایط الزامی است.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // honeypot: bots fill hidden field — pretend success, store nothing
    if (values.trap) {
      setStatus("done");
      return;
    }
    setStatus("sending");
    const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const utm = params
      ? ["utm_source", "utm_medium", "utm_campaign"]
          .map((k) => (params.get(k) ? `${k}=${params.get(k)}` : ""))
          .filter(Boolean)
          .join("&")
      : "";

    const id = addLead({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: "",
      business: values.business.trim(),
      city: "",
      service: values.service,
      budget: values.budget,
      message: values.message.trim(),
      source: source || pathname,
      utm,
    });
    window.setTimeout(() => {
      setRef(id.slice(-6).toUpperCase());
      setStatus("done");
    }, 700);
  };

  if (status === "done") {
    return (
      <div className="consult__success" role="status" aria-live="polite">
        <span className="success-mark">
          <Icon name="check" size={26} />
        </span>
        <h3 className="h3">درخواست شما ثبت شد</h3>
        <p className="muted" style={{ fontSize: ".875rem", maxWidth: "40ch" }}>
          کارشناس وبینو در اولین فرصت کاری با شما تماس می‌گیرد. شماره پیگیری درخواست:{" "}
          <b className="latin">{ref || "—"}</b>
        </p>
        <div className="row" style={{ justifyContent: "center" }}>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => {
              setValues({
                name: "",
                phone: "",
                business: "",
                service: "",
                budget: "",
                message: "",
                consent: false,
                trap: "",
              });
              setStatus("idle");
            }}
          >
            ارسال درخواست جدید
          </button>
          <Link href="/services" className="btn btn--ink btn--sm">
            مشاهده خدمات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="form-grid" noValidate>
      <div className="field">
        <label className="label" htmlFor="cf-name">
          نام و نام خانوادگی <span className="req">*</span>
        </label>
        <input
          id="cf-name"
          className="input"
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "cf-name-error" : undefined}
          autoComplete="name"
          placeholder="مثلاً سارا رضایی"
        />
        {errors.name ? (
          <span className="error-text" id="cf-name-error">
            <Icon name="close" size={13} /> {errors.name}
          </span>
        ) : null}
      </div>

      <div className="field">
        <label className="label" htmlFor="cf-phone">
          شماره موبایل <span className="req">*</span>
        </label>
        <input
          id="cf-phone"
          className="input"
          value={values.phone}
          onChange={(e) => set("phone", e.target.value)}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "cf-phone-error" : undefined}
          inputMode="tel"
          autoComplete="tel"
          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
          dir="ltr"
          style={{ textAlign: "right" }}
        />
        {errors.phone ? (
          <span className="error-text" id="cf-phone-error">
            <Icon name="close" size={13} /> {errors.phone}
          </span>
        ) : null}
      </div>

      <div className="field">
        <label className="label" htmlFor="cf-business">
          نام کسب‌وکار
        </label>
        <input
          id="cf-business"
          className="input"
          value={values.business}
          onChange={(e) => set("business", e.target.value)}
          autoComplete="organization"
          placeholder="نام برند یا فروشگاه"
        />
      </div>

      <div className="field">
        <label className="label" htmlFor="cf-service">
          خدمت موردنیاز <span className="req">*</span>
        </label>
        <select
          id="cf-service"
          className="select"
          value={values.service}
          onChange={(e) => set("service", e.target.value)}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "cf-service-error" : undefined}
        >
          <option value="">انتخاب کنید</option>
          {serviceOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {errors.service ? (
          <span className="error-text" id="cf-service-error">
            <Icon name="close" size={13} /> {errors.service}
          </span>
        ) : null}
      </div>

      <div className="field">
        <label className="label" htmlFor="cf-budget">
          بودجه تقریبی
        </label>
        <select
          id="cf-budget"
          className="select"
          value={values.budget}
          onChange={(e) => set("budget", e.target.value)}
        >
          <option value="">انتخاب کنید</option>
          {budgetOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <input
          id="cf-trap"
          className="hp-field"
          tabIndex={-1}
          autoComplete="off"
          value={values.trap}
          onChange={(e) => set("trap", e.target.value)}
          aria-hidden="true"
        />
        <label className="label" htmlFor="cf-message">
          توضیح کوتاه
        </label>
        <textarea
          id="cf-message"
          className="textarea"
          rows={compact ? 2 : 3}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder="درباره کسب‌وکار و هدف خود بنویسید"
          style={{ minHeight: compact ? "4.5rem" : "6rem" }}
        />
      </div>

      <div className="span-3 consult__foot">
        <div className="stack" style={{ gap: ".35rem", maxWidth: "34rem" }}>
          <label className="checkbox" htmlFor="cf-consent">
            <input
              id="cf-consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => set("consent", e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
            />
            <span>
              با ثبت این درخواست، با{" "}
              <Link href="/legal/privacy" style={{ textDecoration: "underline" }}>
                حریم خصوصی
              </Link>{" "}
              وبینو موافقم و اجازه تماس کارشناس را می‌دهم.
            </span>
          </label>
          {errors.consent ? (
            <span className="error-text">
              <Icon name="close" size={13} /> {errors.consent}
            </span>
          ) : null}
        </div>

        <button type="submit" className="btn btn--lime btn--lg" disabled={status === "sending"}>
          {status === "sending" ? "در حال ارسال…" : "درخواست مشاوره"}
          {status === "sending" ? null : <Icon name="arrow" size={18} className="i-arrow" />}
        </button>
      </div>
    </form>
  );
}
