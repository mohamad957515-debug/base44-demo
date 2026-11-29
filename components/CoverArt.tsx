import type { Project } from "@/lib/projects";

export default function CoverArt({
  project,
  label = "نمونه نمایشی",
}: {
  project: Project;
  label?: string;
}) {
  return (
    <div
      className="cover"
      style={
        {
          "--cover-accent": project.accent,
          "--cover-accent-2": project.accent === "#08c5e8" ? "#7cff20" : "#08c5e8",
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <span className="cover__blob" />
      <span className="cover__blob cover__blob--2" />
      {project.art === "type" ? (
        <div className="cover__ui" style={{ background: "transparent", border: 0, boxShadow: "none", width: "78%", display: "grid", gap: ".5rem" }}>
          <span className="cover__type-line" style={{ height: "1.35rem", borderRadius: 6, background: "rgba(250,250,246,.92)", width: "92%", display: "block" }} />
          <span className="cover__type-line" style={{ height: "1.35rem", borderRadius: 6, background: project.accent, width: "66%", display: "block" }} />
          <span className="cover__type-line" style={{ height: "1.35rem", borderRadius: 6, background: "rgba(250,250,246,.35)", width: "42%", display: "block" }} />
          <span
            style={{
              marginTop: ".6rem",
              fontSize: ".55rem",
              color: "rgba(250,250,246,.5)",
              letterSpacing: ".08em",
              direction: "ltr",
            }}
          >
            {label}
          </span>
        </div>
      ) : (
        <div className={`cover__ui${project.art === "phone" ? "" : ""}`}>
          <div className="cover__ui-bar">
            <i />
            <i />
            <i />
          </div>
          <div className="cover__ui-hero" />
          <div className="cover__ui-row">
            <i />
            <i />
            <i />
          </div>
          <div className="cover__ui-row">
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
    </div>
  );
}
