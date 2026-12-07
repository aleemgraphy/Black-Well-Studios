"use client";

import { useState } from "react";
import { WorkCard } from "@/components/work-card";
import { projects, type WorkCategory } from "@/lib/site";

const filters: (WorkCategory | "All")[] = [
  "All",
  "Documentary",
  "Impact",
  "Commercial",
  "Production",
  "Post",
  "Photography",
];

export function WorkGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const visible =
    active === "All"
      ? projects
      : projects.filter((project) => project.filter === active);

  return (
    <div className="work-explorer">
      <div className="work-filters" role="group" aria-label="Filter projects">
        {filters.map((filter) => {
          const count =
            filter === "All"
              ? projects.length
              : projects.filter((project) => project.filter === filter).length;

          return (
            <button
              key={filter}
              type="button"
              className="work-filter"
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
            >
              {filter}
              <span>{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <p className="work-explorer__count" aria-live="polite">
        Showing {String(visible.length).padStart(2, "0")} of{" "}
        {String(projects.length).padStart(2, "0")} projects
      </p>

      <div className="work-grid" key={active}>
        {visible.map((project, index) => (
          <WorkCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
