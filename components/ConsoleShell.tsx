"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { useStore } from "@/lib/store";
import type { IconName } from "@/lib/content";
import { cx } from "@/lib/format";

export type NavItem = { href: string; label: string; icon: IconName; count?: number };
export type NavGroup = { title?: string; items: NavItem[] };

export default function ConsoleShell({
  groups,
  variant,
  children,
}: {
  groups: NavGroup[];
  variant: "customer" | "admin";
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, logout } = useStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const all = groups.flatMap((g) => g.items);
  const active =
    all
      .filter((item) => pathname === item.href || pathname.startsWith(`${item.href}/`))
      .sort((a, b) => b.href.length - a.href.length)[0] || all[0];

  const initials = (state.session?.name || "وبینو").trim().slice(0, 1);

  return (
    <div className="console">
      {open ? <div className="console__scrim" onClick={() => setOpen(false)} /> : null}

      <aside className={cx("console__side", open && "is-open")} aria-label="منوی پنل">
        <div className="console__brand">
          <Link href="/" className="brand" style={{ paddingInlineStart: 0 }}>
            <span className="brand__word">
              <span className="brand__latin" style={{ fontSize: "1.1rem" }}>
                webino
              </span>
              <span className="brand__fa">وبینو</span>
            </span>
          </Link>
          <span className="console__tag">{variant === "admin" ? "مدیریت" : "مشتری"}</span>
        </div>

        <nav className="console__nav">
          {groups.map((group, gi) => (
            <div key={gi} style={{ display: "grid", gap: ".15rem" }}>
              {group.title ? <span className="console__nav-group">{group.title}</span> : null}
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="console__link"
                  aria-current={active?.href === item.href ? "page" : undefined}
                >
                  <Icon name={item.icon} size={17} />
                  {item.label}
                  {item.count ? <span className="count">{item.count}</span> : null}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="console__side-foot">
          <Link href="/" className="console__link">
            <Icon name="globe" size={17} />
            بازگشت به سایت
          </Link>
          <button
            type="button"
            className="console__link"
            onClick={() => {
              logout();
              router.push("/login");
            }}
          >
            <Icon name="logout" size={17} />
            خروج از حساب
          </button>
        </div>
      </aside>

      <div className="console__main">
        <div className="console__top">
          <button
            type="button"
            className="console-mobile-toggle"
            aria-label="باز کردن منو"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={18} />
          </button>
          <div className="console__title">
            {active?.label}
            <span>
              {variant === "admin" ? "پنل مدیریت وبینو" : "داشبورد مشتری وبینو"} ·{" "}
              {state.session?.name || "کاربر"}
            </span>
          </div>
          <div className="console__top-actions">
            <button type="button" className="icon-btn" aria-label="اعلان‌ها">
              <Icon name="bell" size={16} />
            </button>
            <span className="console__user">
              <span className="avatar">{initials}</span>
              <span>{state.session?.name || "کاربر"}</span>
            </span>
          </div>
        </div>

        <div className="console__body">{children}</div>
      </div>
    </div>
  );
}
