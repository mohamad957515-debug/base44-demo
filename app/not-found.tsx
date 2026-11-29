import Link from "next/link";
import Logo from "@/components/Logo";
import Icon from "@/components/Icon";

export default function NotFound() {
  return (
    <>
      <div className="container" style={{ paddingTop: "1.5rem" }}>
        <Logo />
      </div>
      <div className="state-page">
        <div className="state-page__inner">
          <span className="state-page__code">404</span>
          <h1 className="h2">این صفحه پیدا نشد</h1>
          <p className="muted">
            ممکن است نشانی تغییر کرده باشد یا صفحه حذف شده باشد. از مسیرهای زیر می‌توانید ادامه
            دهید.
          </p>
          <div className="row" style={{ justifyContent: "center" }}>
            <Link href="/" className="btn btn--lime">
              صفحه اصلی
              <Icon name="arrow" size={16} className="i-arrow" />
            </Link>
            <Link href="/services" className="btn btn--ghost">
              خدمات
            </Link>
            <Link href="/contact" className="btn btn--ghost">
              تماس با ما
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
