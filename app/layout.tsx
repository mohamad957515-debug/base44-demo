import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://webino.ir";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "وبینو | آژانس دیجیتال مارکتینگ و رشد کسب‌وکار",
    template: "%s | وبینو",
  },
  description:
    "وبینو با طراحی سایت، سئو تخصصی، تولید محتوا و مدیریت شبکه‌های اجتماعی، مسیر رشد دیجیتال کسب‌وکار شما را طراحی و اجرا می‌کند.",
  keywords: [
    "دیجیتال مارکتینگ",
    "طراحی سایت",
    "سئو",
    "تولید محتوا",
    "مدیریت شبکه‌های اجتماعی",
    "آژانس دیجیتال",
    "وبینو",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "وبینو",
    title: "وبینو | آژانس دیجیتال مارکتینگ و رشد کسب‌وکار",
    description:
      "از ایده تا اجرا؛ طراحی سایت، سئو، محتوا و کمپین‌های دیجیتال برای کسب‌وکارهای ایرانی.",
    images: ["/brand/webino-mark-square.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "وبینو | آژانس دیجیتال مارکتینگ",
    description: "مسیر رشد دیجیتال کسب‌وکار شما را طراحی و اجرا می‌کنیم.",
  },
  robots: { index: true, follow: true },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "وبینو",
  alternateName: "Webino",
  url: siteUrl,
  logo: `${siteUrl}/brand/webino-mark-square.png`,
  description:
    "آژانس دیجیتال مارکتینگ وبینو؛ طراحی سایت، سئو، تولید محتوا، مدیریت شبکه‌های اجتماعی و مشاوره رشد کسب‌وکار.",
  areaServed: "IR",
  knowsAbout: [
    "طراحی سایت",
    "سئو",
    "تولید محتوا",
    "شبکه‌های اجتماعی",
    "دیجیتال مارکتینگ",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <StoreProvider>{children}</StoreProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
