import type { ReactNode } from "react";

export interface ProjectCardProps {
  href: string;
  /** Тема верхней плашки: auto | blade | aura */
  theme: "auto" | "blade" | "aura";
  tag: string;
  title: string;
  desc: string;
  /** Лого, рендерится в плашке (может содержать <span> для акцента) */
  logo: ReactNode;
}

export default function ProjectCard({
  href,
  theme,
  tag,
  title,
  desc,
  logo,
}: ProjectCardProps) {
  return (
    <a className="demo reveal" href={href} target="_blank" rel="noopener">
      <div className={`top t-${theme}`}>
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="tag">{tag}</span>
        <span className="logo">{logo}</span>
      </div>
      <div className="b">
        <h4>
          {title} <span className="arr">↗</span>
        </h4>
        <p>{desc}</p>
      </div>
    </a>
  );
}
