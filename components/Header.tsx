"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import Logo from "./Logo";
import { services } from "@/lib/content";
import { cx } from "@/lib/format";

const navItems = [
  { label: "صفحه اصلی", href: "/" },
  { label: "خدمات", href: "/services", dropdown: true },
  { label: "نمونه‌کارها", href: "/portfolio" },
  { label: "تعرفه‌ها", href: "/pricing" },
  { label: "وبلاگ", href: "/blog" },
  { label: "درباره ما", href: "/about" },
  { label: "تماس با ما", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isHome = pathname === "/";
  const solid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={cx("site-header", solid && "is-scrolled", !isHome && "is-solid")}>
      <div className="container">
        <div className="site-header__bar">
          <Logo onDark={!solid} />

          <nav className="nav" aria-label="ناوبری اصلی">
            {navItems.map((item) =>
              item.dropdown ? (
                <div className="nav__item" key={item.href}>
                  <Link
                    href={item.href}
                    className="nav__link"
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                    <Icon name="arrow" size={13} style={{ rotate: "-90deg", opacity: 0.6 }} />
                  </Link>
                  <div className="nav__dropdown" role="group" aria-label="خدمات وبینو">
                    {services.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} className="nav__dd-item">
                        <span className="nav__dd-icon">
                          <Icon name={s.icon} size={16} />
                        </span>
                        <span>
                          <span className="nav__dd-title">{s.title}</span>
                          <span className="nav__dd-desc">{s.tagline}</span>
                        </span>
                      </Link>
                    ))}
                    <div className="nav__dd-foot">
                      <span>همه خدمات و مسیرهای رشد</span>
                      <Link href="/services" className="link-arrow" style={{ fontSize: "0.78rem" }}>
                        مشاهده خدمات
                        <Icon name="arrow" size={15} className="i-arrow" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav__link"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="site-header__actions">
            <Link href="/login" className="nav__login">
              ورود مشتریان
            </Link>
            <Link href="/contact#consult" className="btn btn--lime btn--sm">
              مشاوره رایگان
              <Icon name="arrow" size={16} className="i-arrow" />
            </Link>
            <button
              type="button"
              className="burger"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "بستن منو" : "باز کردن منو"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="burger__lines">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div className="mobile-sheet" id="mobile-menu">
          <nav aria-label="منوی موبایل">
            <Link href="/" className="mobile-sheet__link">
              صفحه اصلی
              <Icon name="arrow" size={16} />
            </Link>
            <div className="mobile-sheet__link" style={{ display: "block" }}>
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                aria-expanded={servicesOpen}
                style={{
                  display: "flex",
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: "1.05rem",
                  fontWeight: 600,
                }}
              >
                خدمات
                <Icon
                  name="arrow"
                  size={16}
                  style={{ rotate: servicesOpen ? "90deg" : "-90deg", transition: "rotate .3s" }}
                />
              </button>
            </div>
            {servicesOpen ? (
              <div className="mobile-sheet__sub">
                <Link href="/services">همه خدمات</Link>
                {services.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`}>
                    {s.title}
                  </Link>
                ))}
              </div>
            ) : null}
            {navItems.slice(2).map((item) => (
              <Link key={item.href} href={item.href} className="mobile-sheet__link">
                {item.label}
                <Icon name="arrow" size={16} />
              </Link>
            ))}
            <Link href="/faq" className="mobile-sheet__link">
              سؤالات متداول
              <Icon name="arrow" size={16} />
            </Link>
          </nav>

          <div className="mobile-sheet__cta">
            <Link href="/login" className="btn btn--ghost btn--block">
              <Icon name="user" size={17} />
              ورود مشتریان
            </Link>
            <Link href="/contact#consult" className="btn btn--lime btn--block">
              دریافت مشاوره رایگان
              <Icon name="arrow" size={17} className="i-arrow" />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
