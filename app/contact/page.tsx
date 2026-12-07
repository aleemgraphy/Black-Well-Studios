import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, AtSign, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { FaqList } from "@/components/faq-list";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { contactFaqs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Black Well Studios. Send a brief for documentaries, branded films, cinematography, post-production or production support in East Africa.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        index="04 / 04"
        title={
          <>
            Let&apos;s make something{" "}
            <em className="serif">matter</em>.
          </>
        }
        lead="For productions, documentaries, branded films, editing or East Africa production support, send a short brief. We will come back with a clear next step."
        meta={[
          { label: "Response", value: "2 working days" },
          { label: "Base", value: "Kampala" },
          { label: "Post", value: "Worldwide" },
        ]}
      />

      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-info">
            <Reveal>
              <span className="eyebrow">Start with the idea</span>
              <h2 className="contact-info__title">
                Tell us what you&apos;re{" "}
                <em className="serif">making</em>.
              </h2>
              <p className="contact-info__lead">
                The story, the audience, the timeline, the deliverables — share
                what you know. If something is still open, that is useful too.
              </p>
            </Reveal>

            <Reveal className="contact-details" delay={100}>
              <div className="contact-detail">
                <span className="mono-label">
                  <Mail aria-hidden="true" />
                  Email
                </span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <div className="contact-detail">
                <span className="mono-label">
                  <MapPin aria-hidden="true" />
                  Base
                </span>
                <p>
                  {site.city}, {site.country}
                </p>
              </div>
              <div className="contact-detail">
                <span className="mono-label">
                  <AtSign aria-hidden="true" />
                  Social
                </span>
                <div className="contact-detail__socials">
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
            </Reveal>

            <Reveal className="contact-next" delay={160}>
              <span className="mono-label">What happens next</span>
              <ol>
                <li>
                  <span>01</span>
                  We read the brief and reply within two working days.
                </li>
                <li>
                  <span>02</span>
                  A short call to understand the story, scope and timing.
                </li>
                <li>
                  <span>03</span>
                  A clear approach, timeline and budget range.
                </li>
              </ol>
            </Reveal>

            <Reveal className="contact-coverage" delay={220}>
              <span className="mono-label">Coverage</span>
              <p>{site.coverage}</p>
            </Reveal>
          </div>

          <Reveal className="contact-form-wrap" delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="section section--alt contact-faq">
        <div className="container faq-layout">
          <Reveal className="faq-layout__intro">
            <span className="eyebrow">Before you write</span>
            <h2>
              A few
              <br />
              <em className="serif">answers</em>.
            </h2>
            <p>
              Practical questions about scope, timing and working together. If
              yours is not covered, put it in the brief.
            </p>
            <Link href={`mailto:${site.email}`} className="text-link">
              Email the studio
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Reveal>

          <FaqList items={contactFaqs} className="faq-layout__list" />
        </div>
      </section>
    </>
  );
}
