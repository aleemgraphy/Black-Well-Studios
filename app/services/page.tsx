import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { faqs, processSteps, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Documentary, branded film, post-production, cinematography, photography and production support across East Africa.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        index="03 / 04"
        title={
          <>
            What we bring to the{" "}
            <em className="serif">production</em>.
          </>
        }
        lead="Choose a complete production partner or bring us into one part of the process. We adapt to the scale and needs of the project."
        meta={[
          { label: "Disciplines", value: "06" },
          { label: "Markets", value: "03" },
          { label: "Post", value: "Remote" },
        ]}
      />

      <section className="section services-index">
        <div className="container">
          <div className="service-card-grid">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 60}>
                <Link
                  href={`/services/${service.slug}`}
                  className={`service-card service-card--${service.palette}`}
                >
                  <div className="service-card__top">
                    <span className="service-card__num">{service.number}</span>
                    <span className="service-card__arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </div>

                  <div className="service-card__body">
                    <h2>{service.title}</h2>
                    <p>{service.summary}</p>
                  </div>

                  <ul className="tag-list service-card__tags">
                    {service.includes.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt process-section">
        <div className="container">
          <SectionHeading
            index="01"
            label="Typical workflow"
            title={
              <>
                Clear from brief to <em className="serif">delivery</em>.
              </>
            }
            intro="Four stages, one continuous conversation. No black boxes, no surprises at the final review."
          />

          <ol className="process-grid">
            {processSteps.map((step, index) => (
              <Reveal as="li" key={step.number} className="process-step" delay={index * 70}>
                <span className="process-step__num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container faq-layout">
          <Reveal className="faq-layout__intro">
            <span className="eyebrow">Good to know</span>
            <h2>
              Questions,
              <br />
              <em className="serif">answered</em>.
            </h2>
            <p>
              A few things clients ask before the first call. If yours is not
              here, just ask.
            </p>
            <Link href="/contact" className="text-link">
              Ask us directly
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Reveal>

          <FaqList items={faqs} className="faq-layout__list" />
        </div>
      </section>

      <CtaBand
        eyebrow="Let's talk scope"
        title={
          <>
            Tell us what you&apos;re <em className="serif">building</em>.
          </>
        }
        text="We can recommend a production approach once we understand the story, audience, timeline and deliverables."
        label="Send a brief"
      />
    </>
  );
}
