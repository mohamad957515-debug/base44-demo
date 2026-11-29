"use client";

import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/lib/content";
import { faDigits } from "@/lib/format";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={shown ? "process is-in" : "process"} ref={ref}>
      <div className="process__line" aria-hidden="true">
        <span />
      </div>
      {processSteps.map((step, index) => (
        <div className="process__step" key={step.title}>
          <span className="process__dot">{faDigits(index + 1)}</span>
          <h3>{step.title}</h3>
          <p>{step.desc}</p>
        </div>
      ))}
    </div>
  );
}
