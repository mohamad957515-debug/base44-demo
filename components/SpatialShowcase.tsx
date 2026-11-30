"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import Icon from "./Icon";
import { services } from "@/lib/content";

const picks = services.slice(0, 4);
const bars = [44, 70, 56, 84, 66, 94];

/**
 * Four frosted cards fanned out in real 3D depth, with pointer parallax.
 * Decorative: the same services are listed in the services section above.
 */
export default function SpatialShowcase() {
  const stage = useRef<HTMLDivElement>(null);

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
  };

  const reset = () => {
    const el = stage.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <div
      className="spatial"
      onPointerMove={onMove}
      onPointerLeave={reset}
      aria-hidden="true"
    >
      <span className="spatial__aura" />
      <div className="spatial__stage" ref={stage}>
        <span className="spatial__floor" />
        {picks.map((service, index) => (
          <article
            className="spatial__card"
            key={service.slug}
            style={{ "--i": index } as CSSProperties}
          >
            <span className="spatial__icon">
              <Icon name={service.icon} size={20} />
            </span>
            <h3>{service.title}</h3>
            <p>{service.tagline}</p>
            <div className="spatial__viz">
              {bars.map((height, i) => (
                <i key={i} style={{ height: `${height}%` }} />
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className="spatial__hint">برای دیدن عمق صحنه، نشانگر را روی آن حرکت دهید</p>
    </div>
  );
}
