"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cinematic brand film: a wide, Apple-style rounded frame with a looping
 * light-motion film. Decorative, so the copy sits above the frame and the
 * video is hidden from assistive tech.
 */
export default function FilmBand() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    el.muted = true;

    // Play only while the film is on screen, so it never burns cycles off-page.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void el.play().catch(() => setPlaying(false));
        } else {
          el.pause();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) {
      void el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  };

  return (
    <section className="film" id="film" aria-labelledby="film-title">
      <div className="container">
        <div className="film__head">
          <div>
            <span className="eyebrow">فیلم برند</span>
            <h2 id="film-title">نور، عمق و حرکت؛ برند شما در فضای سه‌بعدی</h2>
          </div>
          <p className="lead">
            وبینو هویت دیجیتال شما را نه فقط در یک صفحه، بلکه در یک تجربه چندلایه می‌سازد:
            لایه‌های نور، عمق و حرکت که برند را در ذهن ماندگار می‌کنند.
          </p>
        </div>

        <div className="film__frame">
          <video
            ref={video}
            className="film__video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/media/webino-film.jpg"
            aria-hidden="true"
            tabIndex={-1}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src="/media/webino-film.mp4" type="video/mp4" />
          </video>

          <div className="film__ui">
            <span className="film__tag">
              <i />
              لایت‌موشن سه‌بعدی
            </span>
            <button
              type="button"
              className="film__toggle"
              onClick={toggle}
              aria-label={playing ? "توقف فیلم" : "پخش فیلم"}
            >
              {playing ? "توقف" : "پخش"}
            </button>
          </div>
        </div>

        <div className="film__meta">
          <span>
            <i />
            کارگردانی بصری: تیم وبینو
          </span>
          <span>
            <i />
            رندر لایه‌ای و نورپردازی نرم
          </span>
          <span>
            <i />
            مناسب هیرو، لندینگ و کمپین
          </span>
        </div>
      </div>
    </section>
  );
}
