import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "ورود به داشبورد",
  description: "ورود مشتریان وبینو به داشبورد پروژه‌ها",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div style={{ padding: "4rem" }}>در حال بارگذاری…</div>}>
      <LoginForm />
    </Suspense>
  );
}
