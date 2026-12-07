import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

type CtaBandProps = {
  eyebrow?: string;
  title: ReactNode;
  text: ReactNode;
  href?: string;
  label?: string;
};

export function CtaBand({
  eyebrow = "Have a story?",
  title,
  text,
  href = "/contact",
  label = "Start a project",
}: CtaBandProps) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <Reveal className="cta-band__copy">
          <span className="eyebrow eyebrow--dark">{eyebrow}</span>
          <h2 className="cta-band__title">{title}</h2>
          <p className="cta-band__text">{text}</p>
        </Reveal>

        <Reveal className="cta-band__action" delay={120}>
          <Link href={href} className="btn btn--dark btn--lg">
            {label}
            <ArrowUpRight className="icon" aria-hidden="true" />
          </Link>
        </Reveal>

        <span className="cta-band__mark" aria-hidden="true">
          ↗
        </span>
      </div>
    </section>
  );
}
