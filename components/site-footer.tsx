import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { nav, services, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-brand__tagline">
              Stories. Brands.
              <br />
              Africa<span className="accent">.</span>
            </p>
            <p className="footer-brand__blurb">
              A film and visual storytelling studio working from Kampala across East
              Africa and beyond.
            </p>
            <a className="footer-email" href={`mailto:${site.email}`}>
              <Mail aria-hidden="true" />
              {site.email}
            </a>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__title">Explore</h2>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__title">Services</h2>
            <ul>
              {services.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col--contact">
            <h2 className="footer-col__title">Studio</h2>
            <p className="footer-location">
              <MapPin aria-hidden="true" />
              <span>
                {site.city}, {site.country}
              </span>
            </p>
            <p className="footer-meta">{site.coverage}</p>
            <p className="footer-meta">Est. {site.founded}</p>
            <div className="footer-socials">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="footer-bottom__mid">
            {site.coordinates} · {site.city}
          </p>
          <a href="#top" className="footer-top">
            Back to top
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        Black Well
      </div>
    </footer>
  );
}
