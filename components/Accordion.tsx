"use client";

import { useId, useState } from "react";
import Icon from "./Icon";

export default function Accordion({
  items,
  defaultOpen = 0,
}: {
  items: { q: string; a: string }[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className="acc-item" key={item.q}>
            <h3>
              <button
                type="button"
                className="acc-btn"
                aria-expanded={isOpen}
                aria-controls={`${id}-panel-${index}`}
                id={`${id}-btn-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span>{item.q}</span>
                <span className="acc-btn__icon">
                  <Icon name="plus" size={15} />
                </span>
              </button>
            </h3>
            <div
              className="acc-panel"
              data-open={isOpen}
              id={`${id}-panel-${index}`}
              role="region"
              aria-labelledby={`${id}-btn-${index}`}
            >
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
