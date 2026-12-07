"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { nav, site } from "@/lib/site";

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const solid = scrolled || pathname !== "/" || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previousActive = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );

    focusable?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousActive?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="site-header" data-solid={solid}>
      <div className="container site-header__inner">
        <Logo />

        <nav className="desktop-nav" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="desktop-nav__link"
              data-active={isActivePath(pathname, item.href)}
              aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
            >
              <span className="desktop-nav__index">{item.index}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link href="/contact" className="btn btn--lime btn--sm header-cta">
            Start a project
            <ArrowUpRight className="icon" aria-hidden="true" />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>

      <div
        id="mobile-menu"
        ref={panelRef}
        className="mobile-menu"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
      >
        <div className="mobile-menu__inner container">
          <div className="mobile-menu__top">
            <span className="eyebrow">Menu</span>
            <span className="mono-label">{site.coordinates}</span>
          </div>

          <nav className="mobile-nav" aria-label="Mobile primary">
            {nav.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-nav__link"
                style={{ transitionDelay: open ? `${90 + index * 55}ms` : "0ms" }}
                tabIndex={open ? 0 : -1}
                aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
              >
                <span className="mobile-nav__index">{item.index}</span>
                <span>{item.label}</span>
                <ArrowUpRight className="icon" aria-hidden="true" />
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="btn btn--lime mobile-menu__cta"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            Start a project
            <ArrowUpRight className="icon" aria-hidden="true" />
          </Link>

          <div className="mobile-menu__foot">
            <div>
              <span className="mono-label">New business</span>
              <a
                className="mobile-menu__email"
                href={`mailto:${site.email}`}
                tabIndex={open ? 0 : -1}
              >
                {site.email}
              </a>
            </div>
            <div className="mobile-menu__socials">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={open ? 0 : -1}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
