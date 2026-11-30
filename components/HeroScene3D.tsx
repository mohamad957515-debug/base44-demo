"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Icon from "./Icon";

/**
 * Light, Apple-style 3D hero scene: frosted panels floating in real perspective
 * with pointer parallax. Purely decorative, so it is hidden from assistive tech.
 */
export default function HeroScene3D() {
  const stage = useRef<HTMLDivElement>(null);

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
  };

  const reset = () => {
    const el = stage.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <div className="scene3d" onPointerMove={onMove} onPointerLeave={reset} aria-hidden="true">
      <span className="scene3d__aura" />
      <div className="scene3d__stage" ref={stage}>
        <span className="scene3d__grid" />

        <div className="s3-panel s3-panel--base">
          <div className="s3-panel__inner">
            <div className="s3-head">
              <i />
              داشبورد رشد وبینو
              <b>زنده</b>
            </div>
            <div className="s3-kpis">
              <div className="s3-kpi">
                <span>بازدید هدفمند</span>
                <b />
              </div>
              <div className="s3-kpi">
                <span>نرخ تبدیل</span>
                <b />
              </div>
              <div className="s3-kpi">
                <span>درخواست مشاوره</span>
                <b />
              </div>
            </div>
            <div className="s3-chart">
              {[34, 48, 42, 62, 55, 74, 60, 86, 70, 92, 78, 100].map((height, i) => (
                <i key={i} style={{ height: `${height}%`, animationDelay: `${i * 70}ms` }} />
              ))}
            </div>
          </div>
        </div>

        <div className="s3-panel s3-panel--seo">
          <div className="s3-float" style={{ padding: 0 }}>
            <div className="s3-score">
              <span className="s3-score__ring">
                <b>۹۶</b>
              </span>
              <small>امتیاز سئوی فنی</small>
            </div>
          </div>
        </div>

        <div className="s3-panel s3-panel--content">
          <div className="s3-panel__inner">
            <div className="s3-float" style={{ padding: 0 }}>
              <span className="s3-float__icon">
                <Icon name="pen" size={15} />
              </span>
              <span>
                تقویم محتوا
                <b>این هفته آماده است</b>
              </span>
            </div>
          </div>
        </div>

        <Link href="#film" className="s3-phone" tabIndex={-1}>
          <div className="s3-phone__screen">
            <span className="s3-phone__notch" />
            <Image src="/media/webino-film.jpg" alt="" fill sizes="150px" priority />
            <span className="s3-phone__play">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <path d="M3 1.6 10.2 6 3 10.4Z" />
              </svg>
            </span>
          </div>
        </Link>

        <span className="s3-orb s3-orb--cyan" />
        <span className="s3-orb s3-orb--lime" />
        <span className="s3-ring" />
      </div>
    </div>
  );
}
