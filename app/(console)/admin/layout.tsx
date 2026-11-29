"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ConsoleShell from "@/components/ConsoleShell";
import { useStore } from "@/lib/store";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { state, hydrated } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (!hydrated || state.session?.role === "admin") return;
    const timer = window.setTimeout(() => router.replace("/login?next=/admin"), 250);
    return () => window.clearTimeout(timer);
  }, [hydrated, state.session, router]);

  if (!hydrated || state.session?.role !== "admin") {
    return (
      <div style={{ display: "grid", placeItems: "center", minHeight: "70vh" }}>
        <p className="muted small">در حال بررسی دسترسی مدیر…</p>
      </div>
    );
  }

  const newLeads = state.leads.filter((l) => l.status === "جدید").length;

  return (
    <ConsoleShell
      variant="admin"
      groups={[
        {
          items: [
            { href: "/admin", label: "نمای کلی", icon: "grid" },
            {
              href: "/admin/leads",
              label: "درخواست‌ها",
              icon: "users",
              count: newLeads || undefined,
            },
            { href: "/admin/projects", label: "پروژه‌ها", icon: "briefcase" },
          ],
        },
        {
          title: "محتوا",
          items: [
            { href: "/admin/portfolio", label: "نمونه‌کارها", icon: "layers" },
            { href: "/admin/blog", label: "وبلاگ", icon: "pen" },
            { href: "/admin/content", label: "نظرات و آمار", icon: "star" },
          ],
        },
        {
          title: "فروش و تنظیمات",
          items: [
            { href: "/admin/shop", label: "فروشگاه و سفارش‌ها", icon: "cart" },
            { href: "/admin/settings", label: "تنظیمات سایت", icon: "settings" },
            { href: "/admin/users", label: "کاربران", icon: "user" },
          ],
        },
      ]}
    >
      {children}
    </ConsoleShell>
  );
}
