import Link from "next/link";

type LogoProps = {
  className?: string;
};

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`wordmark ${className}`.trim()}
      aria-label="Black Well Studios — home"
    >
      <span className="wordmark__mark" aria-hidden="true">
        <span className="wordmark__pupil" />
      </span>
      <span className="wordmark__text">
        <span className="wordmark__name">Black Well</span>
        <span className="wordmark__sub">Studios</span>
      </span>
    </Link>
  );
}
