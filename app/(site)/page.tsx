import Link from "next/link";
import Icon from "@/components/Icon";
import HeroScene3D from "@/components/HeroScene3D";
import FilmBand from "@/components/FilmBand";
import SpatialShowcase from "@/components/SpatialShowcase";
import Marquee from "@/components/Marquee";
import ConsultationForm from "@/components/ConsultationForm";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import PortfolioGrid from "@/components/PortfolioGrid";
import Process from "@/components/Process";
import MetricsBlock from "@/components/MetricsBlock";
import PricingSection from "@/components/PricingSection";
import TestimonialsBlock from "@/components/TestimonialsBlock";
import CtaBand from "@/components/CtaBand";
import Accordion from "@/components/Accordion";
import PostCard from "@/components/PostCard";
import { faqs, industries, services, whyWebino } from "@/lib/content";
import { posts } from "@/lib/blog";
import { faDigits } from "@/lib/format";

const marqueeItems = [
  "طراحی سایت",
  "سئو تخصصی",
  "تولید محتوا",
  "مدیریت شبکه‌های اجتماعی",
  "دیجیتال مارکتینگ",
  "برندینگ و هویت بصری",
  "رشد فروشگاه اینترنتی",
  "مشاوره دیجیتال",
];

export default function HomePage() {
  return (
    <>
      {/* ---------------- hero ---------------- */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="grid-bg" aria-hidden="true" />
        <span className="glow hero__glow-cyan" aria-hidden="true" />
        <span className="glow hero__glow-lime" aria-hidden="true" />

        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow">آژانس دیجیتال مارکتینگ وبینو</span>
            <h1 className="hero__title" id="hero-title">
              کسب‌وکارت را به یک <span className="hl">برند دیجیتال</span> تبدیل کن
            </h1>
            <p className="hero__lead">
              وبینو با طراحی سایت، سئو تخصصی، تولید محتوا و مدیریت شبکه‌های اجتماعی، مسیر رشد
              کسب‌وکار شما را در فضای دیجیتال طراحی و اجرا می‌کند؛ از استراتژی تا نتیجه.
            </p>
            <div className="hero__cta">
              <Link href="/contact#consult" className="btn btn--lime btn--lg">
                دریافت مشاوره رایگان
                <Icon name="arrow" size={18} className="i-arrow" />
              </Link>
              <Link href="/portfolio" className="btn btn--ghost btn--lg">
                مشاهده نمونه‌کارها
              </Link>
            </div>
            <div className="hero__trust">
              <Icon name="check" size={15} />
              جلسه شناخت رایگان
              <span className="dot" />
              پیشنهاد قیمت شفاف
              <span className="dot" />
              اجرای مرحله‌ای با گزارش
            </div>
          </div>

          <HeroScene3D />
        </div>
      </section>

      {/* ---------------- consultation ---------------- */}
      <section className="consult" id="consult" aria-labelledby="consult-title">
        <div className="container">
          <div className="consult__card">
            <div className="consult__head">
              <div>
                <h2 id="consult-title">درخواست مشاوره رایگان</h2>
                <p>فرم را تکمیل کنید؛ کارشناس وبینو برای بررسی وضعیت کسب‌وکار شما تماس می‌گیرد.</p>
              </div>
              <ul className="consult__steps">
                <li>
                  <b>{faDigits(1)}</b> ثبت درخواست
                </li>
                <li>
                  <b>{faDigits(2)}</b> تماس کارشناس
                </li>
                <li>
                  <b>{faDigits(3)}</b> پیشنهاد اختصاصی
                </li>
              </ul>
            </div>
            <ConsultationForm source="/" />
          </div>
        </div>
      </section>

      {/* ---------------- marquee ---------------- */}
      <div className="marquee-band">
        <Marquee items={marqueeItems} />
      </div>

      {/* ---------------- services ---------------- */}
      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <SectionHead
            id="services-title"
            eyebrow="خدمات وبینو"
            title="همه‌چیز برای رشد دیجیتال، در یک تیم"
            desc="شش مسیر تخصصی که به‌صورت یکپارچه اجرا می‌شوند تا برند شما در تمام نقاط تماس با مشتری، یک صدا و یک تجربه داشته باشد."
            action={{ label: "مشاهده همه خدمات", href: "/services" }}
            split
          />

          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal
                key={service.slug}
                delay={index * 60}
                className={index === 3 ? "service-card service-card--ink" : "service-card"}
              >
                <span className="service-card__icon">
                  <Icon name={service.icon} size={22} />
                </span>
                <div className="stack" style={{ gap: ".45rem" }}>
                  <h3>{service.title}</h3>
                  <p>{service.short}</p>
                </div>
                <div className="service-card__visual" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <Link href={`/services/${service.slug}`} className="link-arrow">
                  جزئیات خدمت
                  <Icon name="arrow" size={16} className="i-arrow" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- brand film ---------------- */}
      <FilmBand />

      {/* ---------------- 3d showcase ---------------- */}
      <section className="section section--tight" aria-labelledby="spatial-title">
        <div className="container">
          <SectionHead
            id="spatial-title"
            eyebrow="فضای سه‌بعدی"
            title="خدمات وبینو، در یک صحنه سه‌بعدی"
            desc="چهار مسیر اصلی رشد را در فضایی معلق ببینید؛ همان‌قدر روشن و منظم که در اجرا تحویل می‌گیرید."
            center
          />
          <SpatialShowcase />
        </div>
      </section>

      {/* ---------------- portfolio ---------------- */}
      <section className="section section--gray" aria-labelledby="work-title">
        <div className="container">
          <SectionHead
            id="work-title"
            eyebrow="نمونه‌کارها"
            title="کارهایی که با استراتژی ساخته شده‌اند"
            desc="این بخش با پروژه‌های واقعی، نتایج تأییدشده و جزئیات فرایند تکمیل می‌شود. تا آن زمان، ساختار و کیفیت ارائه را می‌بینید."
            action={{ label: "همه نمونه‌کارها", href: "/portfolio" }}
            split
          />
          <PortfolioGrid limit={4} />
        </div>
      </section>

      {/* ---------------- why ---------------- */}
      <section className="section" aria-labelledby="why-title">
        <div className="container why">
          <div className="why__aside">
            <span className="eyebrow">چرا وبینو</span>
            <h2 className="h2" id="why-title">
              تفاوت در روش کار است، نه در شعار
            </h2>
            <p className="lead" style={{ fontSize: ".95rem" }}>
              ما با شناخت کسب‌وکار شروع می‌کنیم و با گزارش شفاف ادامه می‌دهیم. هر تصمیم طراحی و
              هر ریال بودجه، باید قابل توضیح و قابل اندازه‌گیری باشد.
            </p>
            <Link href="/about" className="btn btn--ink">
              درباره وبینو
              <Icon name="arrow" size={17} className="i-arrow" />
            </Link>
          </div>

          <div className="why__list">
            {whyWebino.map((item, index) => (
              <Reveal key={item.title} delay={index * 40} className="why__item">
                <span className="why__num">{faDigits(String(index + 1).padStart(2, "0"))}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                <Icon name="arrow" size={18} className="why__arrow" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- process ---------------- */}
      <section className="section section--gray" aria-labelledby="process-title">
        <div className="container">
          <SectionHead
            id="process-title"
            eyebrow="فرایند همکاری"
            title="از شناخت تا نتیجه، در پنج گام روشن"
            desc="هر گام خروجی مشخصی دارد و پیش از رفتن به مرحله بعد، تأیید می‌شود."
            center
          />
          <Process />
        </div>
      </section>

      {/* ---------------- industries ---------------- */}
      <section className="section" aria-labelledby="industries-title">
        <div className="container">
          <SectionHead
            id="industries-title"
            eyebrow="برای چه کسب‌وکارهایی"
            title="راهکار متناسب با صنعت شما"
            desc="هر صنعت مخاطب، رقابت و مسیر تصمیم‌گیری خودش را دارد. خدمات وبینو بر اساس همان منطق تنظیم می‌شود."
            split
          />
          <div className="industries">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={index * 35}>
                <Link href={`/services/${industry.service}`} className="industry">
                  {industry.title}
                  <Icon name="arrow" size={16} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- metrics ---------------- */}
      <section className="section section--ink" aria-labelledby="metrics-title">
        <div className="grid-bg grid-bg--dark" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <SectionHead
            id="metrics-title"
            eyebrow="سنجش نتیجه"
            title="ما اعداد بدون سند منتشر نمی‌کنیم"
            desc="شاخص‌های این بخش فقط از گزارش پروژه‌های واقعی و تأییدشده در پنل مدیریت تغذیه می‌شوند؛ بنابراین ممکن است فعلاً خالی باشند."
            split
          />
          <MetricsBlock />
        </div>
      </section>

      {/* ---------------- experience ---------------- */}
      <section className="section" aria-labelledby="experience-title">
        <div className="container experience">
          <div className="experience__copy">
            <span className="eyebrow">تجربه وبینو</span>
            <h2 className="h2" id="experience-title">
              یک تیم، یک مسیر، یک گزارش مشترک
            </h2>
            <p className="lead" style={{ fontSize: ".95rem" }}>
              وقتی طراحی سایت، محتوا و کمپین در یک تیم مدیریت شود، پیام برند در همه کانال‌ها
              یکسان می‌ماند و تصمیم‌ها سریع‌تر گرفته می‌شوند. در داشبورد مشتری، وضعیت پروژه،
              فایل‌ها، فاکتورها و گفتگوها یک‌جا در دسترس است.
            </p>
            <div className="deliverables">
              {[
                "داشبورد اختصاصی برای پیگیری پروژه",
                "گزارش پیشرفت و فایل‌های تحویل",
                "گفتگوی مستقیم با تیم پروژه",
                "مدیریت فاکتورها و جلسات",
              ].map((item) => (
                <div className="deliverable" key={item}>
                  <Icon name="check" size={16} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <Link href="/login" className="btn btn--lime">
              ورود به داشبورد مشتری
              <Icon name="arrow" size={17} className="i-arrow" />
            </Link>
          </div>

          <div className="experience__visual" aria-hidden="true">
            <div className="grid-bg" />
            <div className="experience__chips">
              <span>گزارش هفتگی</span>
              <span>فایل تحویل</span>
              <span>جلسه آنلاین</span>
            </div>
            <div className="art-window">
              <div className="art-window__bar">
                <i />
                <i />
                <i />
                <span className="art-window__url">dashboard / projects</span>
              </div>
              <div className="art-window__body">
                <div className="art-rows" style={{ gap: ".5rem" }}>
                  <i style={{ width: "55%", height: 9, background: "rgba(9,11,15,.18)" }} />
                  <i />
                  <i />
                </div>
                <div className="art-chart" style={{ height: "5rem" }}>
                  {[40, 62, 48, 74, 58, 86, 70, 92].map((h, i) => (
                    <i key={i} style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="art-rows">
                  <i />
                  <i />
                </div>
              </div>
            </div>
            <div className="art-phone">
              <div className="art-phone__screen">
                <span className="art-phone__notch" />
                <video
                  className="art-phone__video"
                  src="/media/webino-film.mp4"
                  poster="/media/webino-film.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  tabIndex={-1}
                />
                <span className="art-phone__line" />
                <span className="art-phone__line short" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- pricing ---------------- */}
      <section className="section section--gray" aria-labelledby="pricing-title">
        <div className="container">
          <SectionHead
            id="pricing-title"
            eyebrow="تعرفه‌ها"
            title="بسته‌ای متناسب با مرحله رشد شما"
            desc="قیمت هر پروژه بر اساس دامنه کار تعیین می‌شود؛ چون دو کسب‌وکار با یک بودجه، دو مسیر متفاوت دارند."
            action={{ label: "جزئیات تعرفه‌ها", href: "/pricing" }}
            split
          />
          <PricingSection />
        </div>
      </section>

      {/* ---------------- testimonials ---------------- */}
      <section className="section" aria-labelledby="testimonials-title">
        <div className="container">
          <SectionHead
            id="testimonials-title"
            eyebrow="تجربه مشتریان"
            title="نظر مشتریان، فقط وقتی واقعی باشد"
            desc="این بخش با نظرات تأییدشده مشتریان وبینو تکمیل می‌شود؛ هیچ نظر ساختگی نمایش داده نمی‌شود."
            center
          />
          <TestimonialsBlock />
        </div>
      </section>

      {/* ---------------- blog ---------------- */}
      <section className="section section--gray" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead
            id="blog-title"
            eyebrow="وبلاگ وبینو"
            title="دانش کاربردی برای رشد دیجیتال"
            desc="مقالاتی کوتاه و عملی درباره طراحی، سئو، محتوا و فروش آنلاین."
            action={{ label: "همه مقالات", href: "/blog" }}
            split
          />
          <div className="posts">
            {posts.slice(0, 3).map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />

      {/* ---------------- faq ---------------- */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div className="faq-layout__aside">
            <span className="eyebrow">سؤالات متداول</span>
            <h2 className="h2" id="faq-title">
              پاسخ پرسش‌های رایج
            </h2>
            <p className="lead" style={{ fontSize: ".92rem" }}>
              اگر پاسخ سؤال خود را پیدا نکردید، در جلسه مشاوره رایگان بپرسید.
            </p>
            <Link href="/faq" className="link-arrow">
              همه سؤالات متداول
              <Icon name="arrow" size={16} className="i-arrow" />
            </Link>
          </div>
          <Accordion items={faqs.slice(0, 6)} />
        </div>
      </section>
    </>
  );
}
