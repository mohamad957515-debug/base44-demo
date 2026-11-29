"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { products, type Product } from "./products";
import { projects as projectSeed, type Project } from "./projects";
import { leadStatuses, projectStatuses } from "./content";

/* ---------------------------------- types --------------------------------- */

export type Lead = {
  id: string;
  name: string;
  phone: string;
  email: string;
  business: string;
  city: string;
  service: string;
  budget: string;
  message: string;
  source: string;
  utm: string;
  createdAt: string;
  status: string;
  assignee: string;
  followUp: string;
  notes: string;
  demo?: boolean;
};

export type ProjectRec = {
  id: string;
  title: string;
  customer: string;
  status: string;
  progress: number;
  services: string[];
  dueDate: string;
  updatedAt: string;
  files: number;
  demo?: boolean;
};

export type Invoice = {
  id: string;
  number: string;
  project: string;
  amount: number;
  status: "پرداخت‌شده" | "در انتظار پرداخت" | "پیش‌نویس";
  issuedAt: string;
  dueAt: string;
};

export type Ticket = {
  id: string;
  subject: string;
  status: "باز" | "در حال بررسی" | "پاسخ داده شد" | "بسته";
  priority: "کم" | "متوسط" | "زیاد";
  updatedAt: string;
  messages: { from: "customer" | "team"; text: string; at: string }[];
};

export type Message = {
  id: string;
  from: "customer" | "team";
  text: string;
  at: string;
};

export type Meeting = {
  id: string;
  title: string;
  date: string;
  time: string;
  mode: "آنلاین" | "حضوری" | "تلفنی";
  status: "رزرو شده" | "انجام شده" | "لغو شده";
};

export type OrderItem = { slug: string; title: string; price: number; qty: number };

export type Order = {
  id: string;
  items: OrderItem[];
  total: number;
  discount: number;
  code: string;
  status: "در انتظار پرداخت" | "پرداخت‌شده" | "لغو شده";
  createdAt: string;
  customer: { name: string; phone: string; email: string; note: string };
};

export type Testimonial = {
  id: string;
  name: string;
  company: string;
  industry: string;
  service: string;
  text: string;
  verified: boolean;
};

export type Stat = { key: string; value: string; note: string; verified: boolean };

export type Settings = {
  brandName: string;
  phone: string;
  mobile: string;
  email: string;
  address: string;
  hours: string;
  instagram: string;
  linkedin: string;
  telegram: string;
  whatsapp: string;
};

export type Session = {
  name: string;
  phone: string;
  email: string;
  role: "customer" | "admin";
} | null;

export type ProductRec = Product & { active: boolean };

type State = {
  leads: Lead[];
  projects: ProjectRec[];
  invoices: Invoice[];
  tickets: Ticket[];
  messages: Message[];
  meetings: Meeting[];
  orders: Order[];
  testimonials: Testimonial[];
  stats: Stat[];
  subscribers: { email: string; at: string }[];
  caseStudies: Project[];
  settings: Settings;
  products: ProductRec[];
  cart: { slug: string; qty: number }[];
  coupon: string;
  session: Session;
  profile: { name: string; phone: string; email: string; company: string; city: string };
};

/* ---------------------------------- seed ---------------------------------- */

const demoDate = "2026-11-02T09:00:00.000Z";

const initialState: State = {
  leads: [
    {
      id: "demo-lead-1",
      name: "درخواست نمونه ۱",
      phone: "09120000001",
      email: "demo1@example.com",
      business: "کسب‌وکار نمونه",
      city: "تهران",
      service: "طراحی سایت",
      budget: "۱۰ تا ۳۰ میلیون تومان",
      message: "این یک رکورد نمایشی برای پیش‌نمایش پنل است و پس از دریافت درخواست واقعی قابل حذف است.",
      source: "/",
      utm: "",
      createdAt: demoDate,
      status: leadStatuses[0],
      assignee: "",
      followUp: "",
      notes: "",
      demo: true,
    },
    {
      id: "demo-lead-2",
      name: "درخواست نمونه ۲",
      phone: "09120000002",
      email: "demo2@example.com",
      business: "فروشگاه نمونه",
      city: "اصفهان",
      service: "سئو",
      budget: "هنوز مشخص نیست",
      message: "رکورد نمایشی.",
      source: "/services/seo",
      utm: "utm_source=demo",
      createdAt: demoDate,
      status: leadStatuses[2],
      assignee: "",
      followUp: "",
      notes: "",
      demo: true,
    },
    {
      id: "demo-lead-3",
      name: "درخواست نمونه ۳",
      phone: "09120000003",
      email: "demo3@example.com",
      business: "کلینیک نمونه",
      city: "شیراز",
      service: "تولید محتوا",
      budget: "۳۰ تا ۷۰ میلیون تومان",
      message: "رکورد نمایشی.",
      source: "/contact",
      utm: "",
      createdAt: demoDate,
      status: leadStatuses[1],
      assignee: "",
      followUp: "",
      notes: "",
      demo: true,
    },
  ],
  projects: [
    {
      id: "demo-project-1",
      title: "طراحی و توسعه سایت (نمونه)",
      customer: "مشتری نمونه",
      status: projectStatuses[2],
      progress: 45,
      services: ["طراحی سایت", "سئو"],
      dueDate: "2026-12-20",
      updatedAt: demoDate,
      files: 3,
      demo: true,
    },
    {
      id: "demo-project-2",
      title: "مدیریت شبکه‌های اجتماعی (نمونه)",
      customer: "مشتری نمونه",
      status: projectStatuses[3],
      progress: 70,
      services: ["شبکه‌های اجتماعی"],
      dueDate: "2026-12-05",
      updatedAt: demoDate,
      files: 2,
      demo: true,
    },
  ],
  invoices: [
    {
      id: "demo-invoice-1",
      number: "WB-1405-001",
      project: "طراحی و توسعه سایت (نمونه)",
      amount: 12000000,
      status: "در انتظار پرداخت",
      issuedAt: "2026-11-01",
      dueAt: "2026-11-20",
    },
    {
      id: "demo-invoice-2",
      number: "WB-1405-002",
      project: "مدیریت شبکه‌های اجتماعی (نمونه)",
      amount: 4800000,
      status: "پرداخت‌شده",
      issuedAt: "2026-10-02",
      dueAt: "2026-10-12",
    },
  ],
  tickets: [
    {
      id: "demo-ticket-1",
      subject: "سؤال درباره تحویل فایل‌های طراحی",
      status: "پاسخ داده شد",
      priority: "متوسط",
      updatedAt: demoDate,
      messages: [
        {
          from: "customer",
          text: "سلام، فایل‌های نهایی صفحه اصلی چه زمانی در بخش فایل‌ها قرار می‌گیرد؟",
          at: demoDate,
        },
        {
          from: "team",
          text: "سلام، فایل‌ها پس از تأیید نهایی در همین بخش قرار می‌گیرد و اطلاع‌رسانی می‌شود.",
          at: demoDate,
        },
      ],
    },
  ],
  messages: [
    {
      id: "demo-message-1",
      from: "team",
      text: "سلام، گزارش پیشرفت این هفته در بخش گزارش‌ها قرار گرفت.",
      at: demoDate,
    },
  ],
  meetings: [
    {
      id: "demo-meeting-1",
      title: "جلسه بررسی پیشرفت پروژه",
      date: "2026-12-02",
      time: "11:00",
      mode: "آنلاین",
      status: "رزرو شده",
    },
  ],
  orders: [],
  testimonials: [],
  stats: [],
  subscribers: [],
  caseStudies: projectSeed,
  settings: {
    brandName: "وبینو",
    phone: "",
    mobile: "",
    email: "",
    address: "",
    hours: "شنبه تا چهارشنبه، ۹ تا ۱۸",
    instagram: "",
    linkedin: "",
    telegram: "",
    whatsapp: "",
  },
  products: products.map((p) => ({ ...p, active: true })),
  cart: [],
  coupon: "",
  session: null,
  profile: {
    name: "کاربر نمونه",
    phone: "",
    email: "",
    company: "",
    city: "",
  },
};

/* --------------------------------- store ---------------------------------- */

type StoreValue = {
  state: State;
  hydrated: boolean;
  addLead: (lead: Omit<Lead, "id" | "createdAt" | "status" | "assignee" | "followUp" | "notes">) => string;
  updateLead: (id: string, patch: Partial<Lead>) => void;
  removeLead: (id: string) => void;
  addToCart: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  removeFromCart: (slug: string) => void;
  applyCoupon: (code: string) => boolean;
  clearCart: () => void;
  placeOrder: (customer: Order["customer"]) => Order;
  addTicket: (subject: string, text: string) => void;
  replyTicket: (id: string, text: string) => void;
  setTicketStatus: (id: string, status: Ticket["status"]) => void;
  sendMessage: (text: string) => void;
  addMeeting: (meeting: Omit<Meeting, "id" | "status">) => void;
  addTestimonial: (t: Omit<Testimonial, "id">) => void;
  removeTestimonial: (id: string) => void;
  addStat: (s: Stat) => void;
  removeStat: (key: string) => void;
  subscribe: (email: string) => void;
  saveSettings: (patch: Partial<Settings>) => void;
  updateProduct: (slug: string, patch: Partial<ProductRec>) => void;
  updateProjectStatus: (id: string, status: string, progress?: number) => void;
  updateCaseStudy: (slug: string, patch: Partial<Project>) => void;
  login: (session: NonNullable<Session>) => void;
  logout: () => void;
  saveProfile: (patch: Partial<State["profile"]>) => void;
};

const StoreContext = createContext<StoreValue | null>(null);
const STORAGE_KEY = "webino.state.v1";
const uid = () => Math.random().toString(36).slice(2, 9);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initialState);
  const [hydrated, setHydrated] = useState(false);
  // Read storage exactly once (StrictMode runs effects twice in dev) and only
  // start persisting after that read has been applied, so a first write can
  // never overwrite saved leads or orders.
  const booted = useRef(false);

  useEffect(() => {
    if (booted.current) return;
    booted.current = true;
    let next = initialState;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) next = { ...initialState, ...(JSON.parse(raw) as Partial<State>) };
    } catch {
      /* corrupted storage — keep defaults */
    }
    setState(next);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or disabled */
    }
  }, [state, hydrated]);

  const patch = useCallback((fn: (s: State) => State) => setState(fn), []);

  const value = useMemo<StoreValue>(
    () => ({
      state,
      hydrated,
      addLead: (lead) => {
        const id = `lead-${uid()}`;
        patch((s) => ({
          ...s,
          leads: [
            {
              ...lead,
              id,
              createdAt: new Date().toISOString(),
              status: leadStatuses[0],
              assignee: "",
              followUp: "",
              notes: "",
            },
            ...s.leads,
          ],
        }));
        return id;
      },
      updateLead: (id, p) =>
        patch((s) => ({
          ...s,
          leads: s.leads.map((l) => (l.id === id ? { ...l, ...p } : l)),
        })),
      removeLead: (id) =>
        patch((s) => ({ ...s, leads: s.leads.filter((l) => l.id !== id) })),
      addToCart: (slug, qty = 1) =>
        patch((s) => {
          const existing = s.cart.find((c) => c.slug === slug);
          return {
            ...s,
            cart: existing
              ? s.cart.map((c) => (c.slug === slug ? { ...c, qty: c.qty + qty } : c))
              : [...s.cart, { slug, qty }],
          };
        }),
      setQty: (slug, qty) =>
        patch((s) => ({
          ...s,
          cart: qty <= 0 ? s.cart.filter((c) => c.slug !== slug) : s.cart.map((c) => (c.slug === slug ? { ...c, qty } : c)),
        })),
      removeFromCart: (slug) =>
        patch((s) => ({ ...s, cart: s.cart.filter((c) => c.slug !== slug) })),
      applyCoupon: (code) => {
        const normalized = code.trim().toUpperCase();
        const valid = ["WEBINO10", "GROWTH15"].includes(normalized);
        patch((s) => ({ ...s, coupon: valid ? normalized : "" }));
        return valid;
      },
      clearCart: () => patch((s) => ({ ...s, cart: [], coupon: "" })),
      placeOrder: (customer) => {
        const items: OrderItem[] = state.cart.map((c) => {
          const p = state.products.find((x) => x.slug === c.slug)!;
          return { slug: p.slug, title: p.title, price: p.price, qty: c.qty };
        });
        const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
        const rate = state.coupon === "WEBINO10" ? 10 : state.coupon === "GROWTH15" ? 15 : 0;
        const order: Order = {
          id: `order-${uid()}`,
          items,
          total,
          discount: Math.round((total * rate) / 100),
          code: state.coupon,
          status: "در انتظار پرداخت",
          createdAt: new Date().toISOString(),
          customer,
        };
        patch((s) => ({ ...s, orders: [order, ...s.orders], cart: [], coupon: "" }));
        return order;
      },
      addTicket: (subject, text) =>
        patch((s) => ({
          ...s,
          tickets: [
            {
              id: `ticket-${uid()}`,
              subject,
              status: "باز",
              priority: "متوسط",
              updatedAt: new Date().toISOString(),
              messages: [{ from: "customer", text, at: new Date().toISOString() }],
            },
            ...s.tickets,
          ],
        })),
      replyTicket: (id, text) =>
        patch((s) => ({
          ...s,
          tickets: s.tickets.map((t) =>
            t.id === id
              ? {
                  ...t,
                  status: "باز",
                  updatedAt: new Date().toISOString(),
                  messages: [...t.messages, { from: "customer", text, at: new Date().toISOString() }],
                }
              : t
          ),
        })),
      setTicketStatus: (id, status) =>
        patch((s) => ({
          ...s,
          tickets: s.tickets.map((t) => (t.id === id ? { ...t, status } : t)),
        })),
      sendMessage: (text) =>
        patch((s) => ({
          ...s,
          messages: [...s.messages, { id: `msg-${uid()}`, from: "customer", text, at: new Date().toISOString() }],
        })),
      addMeeting: (meeting) =>
        patch((s) => ({
          ...s,
          meetings: [{ ...meeting, id: `meet-${uid()}`, status: "رزرو شده" }, ...s.meetings],
        })),
      addTestimonial: (t) =>
        patch((s) => ({ ...s, testimonials: [{ ...t, id: `tst-${uid()}` }, ...s.testimonials] })),
      removeTestimonial: (id) =>
        patch((s) => ({ ...s, testimonials: s.testimonials.filter((t) => t.id !== id) })),
      addStat: (stat) =>
        patch((s) => ({
          ...s,
          stats: [...s.stats.filter((x) => x.key !== stat.key), stat],
        })),
      removeStat: (key) =>
        patch((s) => ({ ...s, stats: s.stats.filter((x) => x.key !== key) })),
      subscribe: (email) =>
        patch((s) =>
          s.subscribers.some((x) => x.email === email)
            ? s
            : { ...s, subscribers: [{ email, at: new Date().toISOString() }, ...s.subscribers] }
        ),
      saveSettings: (p) => patch((s) => ({ ...s, settings: { ...s.settings, ...p } })),
      updateProduct: (slug, p) =>
        patch((s) => ({
          ...s,
          products: s.products.map((x) => (x.slug === slug ? { ...x, ...p } : x)),
        })),
      updateProjectStatus: (id, status, progress) =>
        patch((s) => ({
          ...s,
          projects: s.projects.map((p) =>
            p.id === id
              ? { ...p, status, progress: progress ?? p.progress, updatedAt: new Date().toISOString() }
              : p
          ),
        })),
      updateCaseStudy: (slug, p) =>
        patch((s) => ({
          ...s,
          caseStudies: s.caseStudies.map((c) => (c.slug === slug ? { ...c, ...p } : c)),
        })),
      login: (session) =>
        patch((s) => ({
          ...s,
          session,
          profile: {
            ...s.profile,
            name: session.name || s.profile.name,
            phone: session.phone || s.profile.phone,
            email: session.email || s.profile.email,
          },
        })),
      logout: () => patch((s) => ({ ...s, session: null })),
      saveProfile: (p) => patch((s) => ({ ...s, profile: { ...s.profile, ...p } })),
    }),
    [state, hydrated, patch]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export { projectSeed };
