import type { ReactNode } from "react";
import type { Palette } from "@/lib/site";

type ArtworkProps = {
  palette: Palette;
  ratio?: "landscape" | "portrait" | "square" | "cinema" | "full";
  index?: string;
  meta?: ReactNode;
  className?: string;
  children?: ReactNode;
};

export function Artwork({
  palette,
  ratio = "landscape",
  index,
  meta,
  className = "",
  children,
}: ArtworkProps) {
  return (
    <div
      className={`artwork artwork--${palette} artwork--${ratio} ${className}`.trim()}
      aria-hidden="true"
    >
      <span className="artwork__wash" />
      <span className="artwork__grid" />
      <span className="artwork__flare" />
      {index ? <span className="artwork__index">{index}</span> : null}
      {children}
      <span className="artwork__grain" />
      <span className="artwork__corner artwork__corner--tl" />
      <span className="artwork__corner artwork__corner--tr" />
      <span className="artwork__corner artwork__corner--bl" />
      <span className="artwork__corner artwork__corner--br" />
      {meta ? <span className="artwork__meta">{meta}</span> : null}
    </div>
  );
}
