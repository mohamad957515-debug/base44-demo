export type Project = {
  slug: string;
  title: string;
  industry: string;
  category: string;
  services: string[];
  art: "browser" | "phone" | "type";
  accent: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  gallery: number;
};

/**
 * Placeholder projects. No client name, metric or testimonial is invented:
 * every field is clearly marked as editable content in the admin panel until
 * real, verified information is entered.
 */
export const projects: Project[] = [
  {
    slug: "online-appliance-store",
    title: "فروشگاه اینترنتی لوازم خانگی",
    industry: "خرده‌فروشی آنلاین",
    category: "فروشگاه اینترنتی",
    services: ["طراحی سایت", "سئو"],
    art: "browser",
    accent: "#08c5e8",
    challenge:
      "جای‌گذاری این بخش با اطلاعات واقعی پروژه انجام می‌شود: وضعیت اولیه فروشگاه، مشکلات تجربه خرید و اهداف فروش.",
    solution:
      "شرح راهکار اجراشده پس از تکمیل پروژه در پنل مدیریت ثبت می‌شود؛ از بازطراحی مسیر خرید تا بهینه‌سازی صفحات دسته‌بندی.",
    results: [
      { label: "شاخص اصلی", value: "در انتظار داده تأییدشده" },
      { label: "بازه اندازه‌گیری", value: "در انتظار داده تأییدشده" },
    ],
    gallery: 3,
  },
  {
    slug: "dermatology-clinic",
    title: "کلینیک تخصصی پوست و مو",
    industry: "سلامت و درمان",
    category: "طراحی سایت",
    services: ["طراحی سایت", "تولید محتوا"],
    art: "phone",
    accent: "#7cff20",
    challenge:
      "محل ثبت چالش واقعی پروژه؛ برای نمونه نمایشی، ساختار این بخش آماده و قابل ویرایش است.",
    solution:
      "محل ثبت راهکار اجراشده؛ شامل ساختار صفحات خدمات، مسیر رزرو نوبت و محتوای آموزشی.",
    results: [
      { label: "شاخص اصلی", value: "در انتظار داده تأییدشده" },
      { label: "بازه اندازه‌گیری", value: "در انتظار داده تأییدشده" },
    ],
    gallery: 3,
  },
  {
    slug: "food-industry-factory",
    title: "کارخانه صنایع غذایی",
    industry: "تولید و صنعت",
    category: "برندینگ",
    services: ["طراحی سایت", "برندینگ"],
    art: "type",
    accent: "#08c5e8",
    challenge:
      "محل ثبت چالش واقعی؛ نمونه نمایشی برای نمایش ساختار صفحه پروژه.",
    solution:
      "محل ثبت راهکار؛ شامل معرفی خطوط تولید، کاتالوگ محصولات و هویت بصری دیجیتال.",
    results: [
      { label: "شاخص اصلی", value: "در انتظار داده تأییدشده" },
      { label: "بازه اندازه‌گیری", value: "در انتظار داده تأییدشده" },
    ],
    gallery: 3,
  },
  {
    slug: "online-service-startup",
    title: "استارتاپ خدمات آنلاین",
    industry: "فناوری",
    category: "طراحی سایت",
    services: ["طراحی سایت", "دیجیتال مارکتینگ"],
    art: "browser",
    accent: "#7cff20",
    challenge:
      "محل ثبت چالش واقعی؛ نمونه نمایشی برای نمایش ساختار صفحه پروژه.",
    solution:
      "محل ثبت راهکار؛ شامل صفحه فرود محصول، مسیر ثبت‌نام و کمپین جذب کاربر.",
    results: [
      { label: "شاخص اصلی", value: "در انتظار داده تأییدشده" },
      { label: "بازه اندازه‌گیری", value: "در انتظار داده تأییدشده" },
    ],
    gallery: 3,
  },
  {
    slug: "online-academy",
    title: "مجموعه آموزشی آنلاین",
    industry: "آموزش",
    category: "تولید محتوا",
    services: ["تولید محتوا", "شبکه‌های اجتماعی"],
    art: "phone",
    accent: "#08c5e8",
    challenge:
      "محل ثبت چالش واقعی؛ نمونه نمایشی برای نمایش ساختار صفحه پروژه.",
    solution:
      "محل ثبت راهکار؛ شامل تقویم محتوایی، قالب‌های بصری و سناریوی ویدیوهای کوتاه.",
    results: [
      { label: "شاخص اصلی", value: "در انتظار داده تأییدشده" },
      { label: "بازه اندازه‌گیری", value: "در انتظار داده تأییدشده" },
    ],
    gallery: 3,
  },
  {
    slug: "personal-finance-brand",
    title: "برند شخصی مشاور مالی",
    industry: "خدمات تخصصی",
    category: "شبکه‌های اجتماعی",
    services: ["برندینگ", "شبکه‌های اجتماعی"],
    art: "type",
    accent: "#7cff20",
    challenge:
      "محل ثبت چالش واقعی؛ نمونه نمایشی برای نمایش ساختار صفحه پروژه.",
    solution:
      "محل ثبت راهکار؛ شامل هویت بصری، قالب محتوایی و برنامه انتشار.",
    results: [
      { label: "شاخص اصلی", value: "در انتظار داده تأییدشده" },
      { label: "بازه اندازه‌گیری", value: "در انتظار داده تأییدشده" },
    ],
    gallery: 3,
  },
];

export const projectFilters = [
  "همه",
  "طراحی سایت",
  "فروشگاه اینترنتی",
  "سئو",
  "تولید محتوا",
  "شبکه‌های اجتماعی",
  "برندینگ",
];
