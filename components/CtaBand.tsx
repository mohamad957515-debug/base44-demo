import Link from "next/link";
import Icon from "./Icon";

export default function CtaBand({
  title = "آماده‌ای کسب‌وکارت جدی‌تر دیده شود؟",
  desc = "برای بررسی وضعیت فعلی برند و دریافت یک مسیر پیشنهادی، با تیم وبینو گفتگو کنید.",
  primary = { label: "دریافت مشاوره رایگان", href: "/contact#consult" },
  secondary = { label: "تماس با وبینو", href: "/contact" },
}: {
  title?: string;
  desc?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="section section--tight" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-band">
          <div className="grid-bg grid-bg--dark" aria-hidden="true" />
          <div className="cta-band__deco" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="cta-band__content">
            <span className="eyebrow">قدم بعدی</span>
            <h2 className="cta-band__title" id="cta-title">
              {title}
            </h2>
            <p className="lead" style={{ color: "rgba(250,250,246,.66)" }}>
              {desc}
            </p>
            <div className="cta-band__actions">
              <Link href={primary.href} className="btn btn--lime btn--lg">
                {primary.label}
                <Icon name="arrow" size={18} className="i-arrow" />
              </Link>
              <Link href={secondary.href} className="btn btn--ghost-light btn--lg">
                {secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
