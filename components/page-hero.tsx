import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type PageHeroProps = {
  eyebrow: string;
  index: string;
  title: ReactNode;
  lead: ReactNode;
  meta?: { label: string; value: string }[];
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  index,
  title,
  lead,
  meta,
  children,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <span className="page-hero__glow" aria-hidden="true" />
      <div className="container page-hero__inner">
        <Reveal className="page-hero__top">
          <span className="eyebrow">{eyebrow}</span>
          <span className="page-hero__index">{index}</span>
        </Reveal>

        <Reveal as="h1" className="page-hero__title" delay={80}>
          {title}
        </Reveal>

        <div className="page-hero__bottom">
          <Reveal as="p" className="page-hero__lead" delay={160}>
            {lead}
          </Reveal>

          {meta && meta.length > 0 ? (
            <Reveal as="dl" className="page-hero__meta" delay={220}>
              {meta.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </Reveal>
          ) : null}
        </div>

        {children}
      </div>
    </section>
  );
}
