"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ConsoleShell from "@/components/ConsoleShell";
import { useStore } from "@/lib/store";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { state, hydrated } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (!hydrated || state.session) return;
    // Short grace period so a login that just happened is not bounced back.
    const timer = window.setTimeout(() => router.replace("/login?next=/dashboard"), 250);
    return () => window.clearTimeout(timer);
  }, [hydrated, state.session, router]);

  if (!hydrated || !state.session) {
    return (
      <div style={{ display: "grid", placeItems: "center", minHeight: "70vh" }}>
        <p className="muted small">در حال بررسی دسترسی…</p>
      </div>
    );
  }

  const openTickets = state.tickets.filter((t) => t.status !== "بسته").length;

  return (
    <ConsoleShell
      variant="customer"
      groups={[
        {
          items: [
            { href: "/dashboard", label: "نمای کلی", icon: "grid" },
            { href: "/dashboard/projects", label: "پروژه‌ها", icon: "layers" },
            { href: "/dashboard/reports", label: "گزارش‌ها", icon: "chart" },
          ],
        },
        {
          title: "همکاری",
          items: [
            { href: "/dashboard/files", label: "فایل‌ها", icon: "file" },
            { href: "/dashboard/messages", label: "گفتگو", icon: "chat" },
            {
              href: "/dashboard/tickets",
              label: "تیکت‌ها",
              icon: "ticket",
              count: openTickets || undefined,
            },
            { href: "/dashboard/meetings", label: "جلسات", icon: "calendar" },
          ],
        },
        {
          title: "حساب",
          items: [
            { href: "/dashboard/invoices", label: "فاکتورها", icon: "invoice" },
            { href: "/dashboard/settings", label: "اطلاعات حساب", icon: "settings" },
          ],
        },
      ]}
    >
      {children}
    </ConsoleShell>
  );
}
