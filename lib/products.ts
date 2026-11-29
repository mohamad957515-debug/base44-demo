export type Product = {
  slug: string;
  title: string;
  category: string;
  price: number;
  unit?: string;
  desc: string;
  features: string[];
  icon: "compass" | "search" | "chart" | "share" | "calendar" | "shield";
};

/** Sample catalogue — prices and availability are editable in the admin panel. */
export const products: Product[] = [
  {
    slug: "consultation-session",
    title: "جلسه مشاوره تخصصی وب",
    category: "مشاوره",
    price: 1500000,
    unit: "جلسه",
    desc: "یک جلسه ۶۰ دقیقه‌ای با تمرکز بر وضعیت فعلی سایت و مسیر رشد دیجیتال کسب‌وکار شما.",
    features: ["بررسی وضعیت فعلی", "جمع‌بندی مکتوب", "پیشنهاد گام بعد"],
    icon: "compass",
  },
  {
    slug: "seo-audit",
    title: "ممیزی سئوی سایت",
    category: "سئو",
    price: 2900000,
    unit: "پروژه",
    desc: "بررسی فنی و محتوایی سایت با فهرست اولویت‌دار اقدامات قابل اجرا.",
    features: ["بررسی فنی", "تحلیل محتوا", "اولویت‌بندی اقدامات"],
    icon: "search",
  },
  {
    slug: "website-analysis",
    title: "گزارش تحلیل سایت",
    category: "تحلیل",
    price: 1900000,
    unit: "گزارش",
    desc: "گزارش ساختاری از تجربه کاربری، سرعت و مسیر تبدیل سایت شما.",
    features: ["تحلیل UX", "بررسی سرعت", "نقشه بهبود"],
    icon: "chart",
  },
  {
    slug: "social-strategy",
    title: "استراتژی شبکه‌های اجتماعی",
    category: "شبکه‌های اجتماعی",
    price: 3500000,
    unit: "پروژه",
    desc: "سند استراتژی شامل مخاطب، پیام محوری، قالب محتوا و برنامه انتشار.",
    features: ["تعریف مخاطب", "پیام محوری", "برنامه انتشار"],
    icon: "share",
  },
  {
    slug: "content-calendar",
    title: "تقویم محتوایی یک‌ماهه",
    category: "تولید محتوا",
    price: 2400000,
    unit: "ماه",
    desc: "برنامه محتوایی آماده اجرا برای یک ماه، همراه با ایده و ساختار هر محتوا.",
    features: ["ایده‌پردازی", "ساختار محتوا", "زمان‌بندی"],
    icon: "calendar",
  },
  {
    slug: "maintenance-plan",
    title: "پکیج نگهداری سایت",
    category: "پشتیبانی",
    price: 4800000,
    unit: "ماه",
    desc: "به‌روزرسانی، پشتیبان‌گیری و پایش سلامت سایت به‌صورت ماهانه.",
    features: ["به‌روزرسانی امنیتی", "پشتیبان‌گیری", "پایش عملکرد"],
    icon: "shield",
  },
];

export const productCategories = ["همه", ...Array.from(new Set(products.map((p) => p.category)))];

export const coupons: Record<string, number> = {
  WEBINO10: 10,
  GROWTH15: 15,
};
