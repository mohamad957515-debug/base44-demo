"use client";

import { useRef } from "react";
import Icon from "./Icon";

export default function HeroVisual() {
  const stage = useRef<HTMLDivElement>(null);

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!stage.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    stage.current.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 5}deg) translateZ(0)`;
  };

  const reset = () => {
    if (stage.current) stage.current.style.transform = "";
  };

  return (
    <div className="hero-art" onMouseMove={onMove} onMouseLeave={reset} aria-hidden="true">
      <div className="hero-art__stage" ref={stage}>
        <div className="art-window art-window--main">
          <div className="art-window__bar">
            <i />
            <i />
            <i />
            <span className="art-window__url">webino.ir / dashboard</span>
          </div>
          <div className="art-window__body">
            <div className="art-kpis">
              <div className="art-kpi">
                <span>بازدید هدفمند</span>
                <b />
              </div>
              <div className="art-kpi">
                <span>نرخ تبدیل</span>
                <b />
              </div>
              <div className="art-kpi">
                <span>درخواست مشاوره</span>
                <b />
              </div>
            </div>
            <div className="art-chart">
              {[38, 52, 44, 66, 58, 78, 62, 88, 72, 94, 80, 100].map((height, i) => (
                <i
                  key={i}
                  style={{ height: `${height}%`, animationDelay: `${i * 60}ms` }}
                />
              ))}
            </div>
            <div className="art-rows">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>

        <div className="art-float art-float--seo">
          <span className="art-float__icon">
            <Icon name="search" size={15} />
          </span>
          <span>
            سئوی فنی
            <br />
            <b style={{ color: "var(--lime)", fontWeight: 600 }}>در حال پایش</b>
          </span>
        </div>

        <div className="art-float art-float--content">
          <span className="art-float__icon">
            <Icon name="pen" size={15} />
          </span>
          <span>
            تقویم محتوا
            <br />
            <b style={{ color: "rgba(250,250,246,.55)", fontWeight: 500 }}>این هفته</b>
          </span>
        </div>

        <div className="art-phone">
          <div className="art-phone__screen">
            <span className="art-phone__notch" />
            <span className="art-post art-post--tall" />
            <span className="art-phone__line" />
            <span className="art-phone__line short" />
            <span className="art-post" />
          </div>
        </div>

        <span className="art-cursor">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M5 2.5 19 12l-6.2 1.2L10 20Z" />
          </svg>
        </span>
      </div>
    </div>
  );
}
