import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { CtaBand } from "@/components/cta-band";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WorkCard } from "@/components/work-card";
import {
  featuredProjects,
  processSteps,
  services,
  site,
  stats,
} from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Black Well Studios — Film & visual storytelling in East Africa",
  },
  description: site.description,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  foundingDate: site.founded,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: "UG",
  },
  areaServed: ["Uganda", "Kenya", "Tanzania"],
  sameAs: site.socials.map((social) => social.href),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="hero">
        <span className="hero__ambient" aria-hidden="true" />
        <span className="hero__lines" aria-hidden="true" />

        <div className="container hero__inner">
          <Reveal className="hero__topline">
            <span className="eyebrow">Film & visual storytelling</span>
            <span className="mono-label">
              {site.city}, {site.country} · {site.coordinates}
            </span>
          </Reveal>

          <div className="hero__grid">
            <div className="hero__copy">
              <Reveal as="h1" className="hero__title" delay={80}>
                <span>We make work</span>
                <span>
                  people <em className="serif">remember</em>.
                </span>
              </Reveal>

              <Reveal as="p" className="hero__lead" delay={180}>
                Black Well Studios is a film and visual storytelling studio based
                in Uganda, working across East Africa and beyond. We create
                documentaries, branded films and visual worlds built to feel
                human.
              </Reveal>

              <Reveal className="hero__actions" delay={260}>
                <Link href="/contact" className="btn btn--lime btn--lg">
                  Start a project
                  <ArrowUpRight className="icon" aria-hidden="true" />
                </Link>
                <Link href="/work" className="btn btn--ghost btn--lg">
                  Explore the work
                </Link>
              </Reveal>
            </div>

            <Reveal className="hero__visual" delay={320}>
              <Link href="/work" className="hero-reel" aria-label="Explore selected work">
                <Artwork
                  palette="olive"
                  ratio="portrait"
                  index="01"
                  meta={
                    <>
                      <span>Showreel / 2026</span>
                      <span>01:24</span>
                    </>
                  }
                >
                  <span className="hero-reel__play">
                    <Play aria-hidden="true" />
                  </span>
                </Artwork>
              </Link>

              <span className="spin-badge" aria-hidden="true">
                <svg viewBox="0 0 120 120">
                  <defs>
                    <path
                      id="badge-circle"
                      d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
                    />
                  </defs>
                  <text>
                    <textPath href="#badge-circle">
                      BLACK WELL STUDIOS · KAMPALA · UGANDA ·
                    </textPath>
                  </text>
                </svg>
                <span className="spin-badge__center">✳</span>
              </span>
            </Reveal>
          </div>

          <Reveal className="hero__foot" delay={380}>
            <a href="#selected-work" className="hero__scroll">
              Scroll to explore
              <span aria-hidden="true">↓</span>
            </a>
            <p>Documentary · Branded film · Post · Photography</p>
            <p className="hero__availability">
              <span aria-hidden="true" />
              Available for productions across East Africa
            </p>
          </Reveal>
        </div>
      </section>

      <Marquee label="What we do" />

      <section className="section section--work" id="selected-work">
        <div className="container">
          <SectionHeading
            index="01"
            label="Selected work"
            title={
              <>
                Stories with a <em className="serif">reason</em> to exist.
              </>
            }
            intro="From community stories to brand films, we approach every production with the same question: what should the audience feel, understand or remember?"
            action={
              <Link href="/work" className="text-link">
                All projects
                <ArrowUpRight aria-hidden="true" />
              </Link>
            }
          />

          <div className="work-grid work-grid--home">
            {featuredProjects.map((project, index) => (
              <WorkCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt studio-intro">
        <div className="container">
          <SectionHeading
            index="02"
            label="The studio"
            title={
              <>
                Small studio.
                <br />
                <em className="serif">Serious</em> stories.
              </>
            }
            action={
              <Link href="/studio" className="text-link">
                Inside the studio
                <ArrowUpRight aria-hidden="true" />
              </Link>
            }
          />

          <div className="studio-intro__grid">
            <Reveal className="studio-intro__copy">
              <p className="big-copy">
                We combine documentary instinct with commercial discipline. Real
                people, strong visual language, efficient production — and
                post-production that protects the story instead of burying it.
              </p>
              <p>
                That means films for brands that still feel human, and films for
                organisations that need more than a report. Work made with care,
                on purpose, for an audience that will remember it.
              </p>
            </Reveal>

            <Reveal className="studio-intro__side" delay={120}>
              <span className="mono-label">The short version</span>
              <p className="studio-intro__motto">
                Human first.
                <br />
                Image second.
              </p>
              <span className="studio-intro__est">
                Est. {site.founded} · {site.city}
              </span>
            </Reveal>
          </div>

          <div className="stats">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} className="stat" delay={index * 80}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <SectionHeading
            index="03"
            label="What we do"
            title={
              <>
                From first frame to <em className="serif">final cut</em>.
              </>
            }
            intro="Choose a complete production partner or bring us into one part of the process. We adapt to the scale and needs of the story."
            action={
              <Link href="/services" className="text-link">
                All services
                <ArrowUpRight aria-hidden="true" />
              </Link>
            }
          />

          <div className="service-list">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 45}>
                <Link href={`/services/${service.slug}`} className="service-row">
                  <span className="service-row__num">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <span className="service-row__arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt process-section">
        <div className="container">
          <SectionHeading
            index="04"
            label="How it runs"
            title={
              <>
                Clear from brief to <em className="serif">delivery</em>.
              </>
            }
            intro="A simple process, built to protect the idea from the first conversation to the last export."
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

      <section className="section quote-section">
        <div className="container">
          <Reveal className="quote-block">
            <span className="quote-block__mark" aria-hidden="true">
              “
            </span>
            <blockquote>
              Good pictures get attention.
              <br />
              <em className="serif">Good stories earn it.</em>
            </blockquote>
            <div className="quote-block__foot">
              <cite>— The studio</cite>
              <p>
                A principle we keep coming back to, on every brief and in every
                edit.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Have a story?"
        title={
          <>
            Let&apos;s build something <em className="serif">worth watching</em>.
          </>
        }
        text="Tell us what you're making, where you're shooting and what the audience needs to take away."
        label="Talk to Black Well"
      />
    </>
  );
}
