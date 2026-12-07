import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
};

export function Reveal({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  id,
}: RevealProps) {
  return (
    <Tag
      id={id}
      className={className}
      data-reveal=""
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
