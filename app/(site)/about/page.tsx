import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import Process from "@/components/Process";
import CtaBand from "@/components/CtaBand";
import SectionHead from "@/components/SectionHead";
import { team, values } from "@/lib/content";
import { faDigits } from "@/lib/format";

export const metadata: Metadata = {
  title: "درباره وبینو",
  description:
    "وبینو؛ تیم دیجیتال مارکتینگ متخصص در طراحی سایت، سئو، محتوا و رشد برند برای کسب‌وکارهای سراسر ایران.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span className="sep">/</span>
            <span aria-current="page">درباره ما</span>
          </nav>
          <span className="eyebrow">درباره وبینو</span>
          <h1 className="h1" style={{ marginTop: "1rem" }}>
            یک تیم دیجیتال، در کنار کسب‌وکار شما
          </h1>
          <p className="lead">
            وبینو برای کسب‌وکارهایی ساخته شده که می‌خواهند حضور دیجیتالشان حرفه‌ای، قابل اندازه‌گیری
            و پایدار باشد؛ نه مجموعه‌ای از اقدامات پراکنده.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container split-2">
          <div className="stack" style={{ gap: "1rem" }}>
            <h2 className="h2">چرا وبینو شکل گرفت</h2>
            <p className="lead" style={{ fontSize: ".95rem" }}>
              بسیاری از کسب‌وکارهای خوب، به‌دلیل نبود یک استراتژی منسجم در فضای دیجیتال، فرصت‌های
              رشد خود را از دست می‌دهند. سایت ساخته می‌شود اما سئو ندارد؛ محتوا تولید می‌شود اما
              پیام برند یکسان نیست؛ تبلیغات اجرا می‌شود اما نتیجه اندازه‌گیری نمی‌شود.
            </p>
            <p className="lead" style={{ fontSize: ".95rem" }}>
              وبینو با همین نگاه شکل گرفت: یک تیم واحد که استراتژی، طراحی، محتوا و اجرا را با هم
              هماهنگ می‌کند و در برابر نتیجه شفاف است.
            </p>
          </div>

          <div className="card" style={{ display: "grid", gap: "1rem" }}>
            <span className="badge badge--ink" style={{ justifySelf: "start" }}>
              اصول کار ما
            </span>
            {values.map((v, i) => (
              <div
                key={v.title}
                style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: ".75rem" }}
              >
                <span className="why__num">{faDigits(String(i + 1).padStart(2, "0"))}</span>
                <span>
                  <span className="h4" style={{ display: "block" }}>
                    {v.title}
                  </span>
                  <span className="tiny muted">{v.desc}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--gray" aria-labelledby="approach-title">
        <div className="container">
          <SectionHead
            id="approach-title"
            eyebrow="روش کار"
            title="فرایندی که نتیجه را قابل پیش‌بینی می‌کند"
            desc="شفافیت در هر گام، از شناخت تا تحلیل نتیجه."
            center
          />
          <Process />
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="container">
          <SectionHead
            id="team-title"
            eyebrow="تیم"
            title="افرادی که پروژه شما را پیش می‌برند"
            desc="پروفایل اعضای تیم پس از تکمیل در پنل مدیریت با نام، سمت و تصویر واقعی نمایش داده می‌شود."
            split
          />
          <div className="grid grid-4">
            {team.map((member, i) => (
              <Reveal key={member.role} delay={i * 60} className="card card--hover">
                <div className="stack" style={{ gap: ".75rem", justifyItems: "start" }}>
                  <span
                    className="avatar"
                    style={{ width: "3rem", height: "3rem", fontSize: ".8rem" }}
                  >
                    {faDigits(i + 1)}
                  </span>
                  <span className="h4">{member.role}</span>
                  <span className="tiny muted">
                    نام و تصویر عضو تیم پس از ثبت در پنل مدیریت نمایش داده می‌شود.
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="grid grid-3">
            {[
              {
                icon: "globe" as const,
                title: "همکاری از سراسر ایران",
                desc: "فرایند شناخت، اجرا و گزارش‌دهی به‌صورت آنلاین برای همه شهرها طراحی شده است.",
              },
              {
                icon: "layers" as const,
                title: "اجرای یکپارچه",
                desc: "طراحی، محتوا، سئو و کمپین در یک استراتژی مشترک و با یک تیم هماهنگ می‌شوند.",
              },
              {
                icon: "target" as const,
                title: "تمرکز بر نتیجه",
                desc: "معیار موفقیت، رشد قابل اندازه‌گیری کسب‌وکار شماست، نه فهرست تحویل‌ها.",
              },
            ].map((item) => (
              <div className="card" key={item.title}>
                <div className="stack" style={{ gap: ".7rem" }}>
                  <span className="product-card__icon">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <span className="h4">{item.title}</span>
                  <span className="tiny muted">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="بیایید درباره کسب‌وکار شما صحبت کنیم"
        desc="در جلسه مشاوره، وضعیت فعلی و مسیر پیشنهادی رشد را بررسی می‌کنیم."
      />
    </>
  );
}
