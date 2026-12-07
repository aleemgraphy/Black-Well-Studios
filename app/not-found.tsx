import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <span className="eyebrow">404 · Story not found</span>
        <h1>
          This frame
          <br />
          <em className="serif">doesn&apos;t exist</em>.
        </h1>
        <p>
          The page you were looking for may have moved, or the link may be
          incomplete. The work is still here.
        </p>
        <div className="not-found__actions">
          <Link href="/" className="btn btn--lime btn--lg">
            <ArrowLeft className="icon" aria-hidden="true" />
            Back to home
          </Link>
          <Link href="/work" className="btn btn--ghost btn--lg">
            View the work
            <ArrowUpRight className="icon" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
