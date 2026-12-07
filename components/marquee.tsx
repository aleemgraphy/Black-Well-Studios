import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const defaultItems = [
  "Documentary",
  "Branded film",
  "Post-production",
  "Photography",
  "East Africa",
  "Stories that matter",
];

type MarqueeProps = {
  items?: string[];
  className?: string;
  label?: ReactNode;
};

function MarqueeGroup({ items }: { items: string[] }) {
  return (
    <div className="marquee__group">
      {items.map((item) => (
        <span className="marquee__item" key={item}>
          <span>{item}</span>
          <span className="marquee__star" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  );
}

export function Marquee({
  items = defaultItems,
  className = "",
  label,
}: MarqueeProps) {
  return (
    <div className={`marquee ${className}`.trim()}>
      {label ? <div className="marquee__label">{label}</div> : null}
      <div className="marquee__viewport">
        <div className="marquee__track" aria-hidden="true">
          <MarqueeGroup items={items} />
          <MarqueeGroup items={items} />
        </div>
      </div>
      <Link className="marquee__link" href="/contact" aria-label="Start a project">
        <ArrowUpRight aria-hidden="true" />
      </Link>
    </div>
  );
}
