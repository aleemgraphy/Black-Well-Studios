import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  index,
  label,
  title,
  intro,
  action,
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal className={`section-head ${className}`.trim()}>
      <div className="section-head__main">
        <span className="eyebrow">
          <span className="eyebrow__index">{index}</span>
          {label}
        </span>
        <h2 className="section-head__title">{title}</h2>
      </div>

      {intro || action ? (
        <div className="section-head__aside">
          {intro ? <p>{intro}</p> : null}
          {action}
        </div>
      ) : null}
    </Reveal>
  );
}
