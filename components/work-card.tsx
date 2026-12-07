import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/artwork";
import type { Project } from "@/lib/site";

type WorkCardProps = {
  project: Project;
  index?: number;
  className?: string;
};

export function WorkCard({ project, index = 0, className = "" }: WorkCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`work-card work-card--${project.size} ${className}`.trim()}
      style={{ "--card-index": index } as CSSProperties}
    >
      <div className="work-card__media">
        <Artwork
          palette={project.palette}
          ratio={project.size === "tall" ? "portrait" : "landscape"}
          index={project.index}
          meta={
            <>
              <span>BW / {project.year}</span>
              <span>{project.category}</span>
            </>
          }
        >
          <span className="work-card__hover-label">
            View project
            <ArrowUpRight aria-hidden="true" />
          </span>
        </Artwork>
      </div>

      <div className="work-card__body">
        <div className="work-card__meta">
          <span>{project.category}</span>
          <span>{project.location}</span>
        </div>

        <div className="work-card__title-row">
          <h3>{project.title}</h3>
          <span className="work-card__arrow" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </div>

        <p className="work-card__summary">{project.summary}</p>
      </div>
    </Link>
  );
}
