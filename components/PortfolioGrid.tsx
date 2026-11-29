"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Icon from "./Icon";
import CoverArt from "./CoverArt";
import { projectFilters, projects } from "@/lib/projects";
import { useStore } from "@/lib/store";
import { cx } from "@/lib/format";

export default function PortfolioGrid({ limit }: { limit?: number }) {
  const { state } = useStore();
  const [filter, setFilter] = useState("همه");
  const source = state.caseStudies.length > 0 ? state.caseStudies : projects;

  const visible = useMemo(() => {
    const list = filter === "همه" ? source : source.filter((p) => p.category === filter);
    return limit ? list.slice(0, limit) : list;
  }, [filter, limit, source]);

  return (
    <>
      <div className="filters" role="group" aria-label="فیلتر نمونه‌کارها">
        {projectFilters.map((f) => (
          <button
            key={f}
            type="button"
            className="chip"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="empty">
          <span className="empty__icon">
            <Icon name="grid" size={20} />
          </span>
          <h3 className="h3">در این دسته هنوز پروژه‌ای ثبت نشده است</h3>
          <p className="muted small">
            پروژه‌های جدید پس از تکمیل و تأیید در پنل مدیریت در این بخش نمایش داده می‌شوند.
          </p>
        </div>
      ) : (
        <div className="work-grid">
          {visible.map((project, index) => (
            <article
              key={project.slug}
              className={cx(
                "work-card",
                index % 3 === 0 && "work-card--wide",
                index % 3 === 1 && "work-card--narrow"
              )}
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="work-card__cover"
                aria-label={`مشاهده پروژه ${project.title}`}
              >
                <div className="work-card__cover-inner">
                  <CoverArt project={project} />
                </div>
                <span className="work-card__badge">{project.category}</span>
              </Link>

              <div className="stack" style={{ gap: ".5rem" }}>
                <div className="work-card__meta">
                  <span>{project.industry}</span>
                  <span>·</span>
                  <span>{project.services.join(" · ")}</span>
                </div>
                <h3 className="work-card__title">
                  <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
                  <span className="badge badge--warn">نمونه — جایگزین شود</span>
                </h3>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <div className="work-card__tags">
                    {project.services.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <Link href={`/portfolio/${project.slug}`} className="link-arrow">
                    مشاهده پروژه
                    <Icon name="arrow" size={16} className="i-arrow" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
