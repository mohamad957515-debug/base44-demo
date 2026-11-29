import Link from "next/link";
import Icon from "./Icon";
import type { IconName } from "@/lib/content";

type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  desc?: string;
  action?: { label: string; href: string };
  center?: boolean;
  split?: boolean;
  tone?: "light" | "dark";
};

export default function SectionHead({
  id,
  eyebrow,
  title,
  desc,
  action,
  center,
  split,
}: Props) {
  return (
    <div
      className={
        split
          ? "section-head section-head--split"
          : center
            ? "section-head section-head--center"
            : "section-head"
      }
    >
      <div className="stack" style={{ gap: "1rem" }}>
        {eyebrow ? (
          <span className="eyebrow" style={{ justifySelf: center ? "center" : "start" }}>
            {eyebrow}
          </span>
        ) : null}
        <h2 className="h2" id={id}>
          {title}
        </h2>
        {desc ? <p className="lead">{desc}</p> : null}
      </div>
      {action ? (
        <Link className="link-arrow" href={action.href}>
          {action.label}
          <Icon name="arrow" size={17} className="i-arrow" />
        </Link>
      ) : null}
    </div>
  );
}

export function IconTile({ name, tone = "ink" }: { name: IconName; tone?: "ink" | "cyan" | "lime" }) {
  return (
    <span
      style={{
        width: "2.75rem",
        height: "2.75rem",
        borderRadius: 14,
        display: "grid",
        placeItems: "center",
        background: tone === "ink" ? "var(--ink)" : tone === "cyan" ? "var(--cyan)" : "var(--lime)",
        color: tone === "ink" ? "var(--lime)" : "var(--ink)",
        flex: "none",
      }}
    >
      <Icon name={name} size={20} />
    </span>
  );
}
