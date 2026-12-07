import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { WorkCard } from "@/components/work-card";
import {
  processSteps,
  projects,
  services,
  site,
} from "@/lib/site";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return { title: "Service not found" };
  }

  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} — ${site.name}`,
      description: service.summary,
      url: `/services/${service.slug}`,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${service.title} — ${site.name}`,
        },
      ],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const related = service.related
    .map((relatedSlug) => projects.find((project) => project.slug === relatedSlug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  const otherServices = services.filter((item) => item.slug !== service.slug);

  return (
    <article className="service-detail">
      <header className="service-hero">
        <div className="container">
          <Reveal className="case-hero__top">
            <Link href="/services" className="breadcrumb">
              <ArrowLeft aria-hidden="true" />
              All services
            </Link>
            <span className="mono-label">
              {service.number} / {String(services.length).padStart(2, "0")}
            </span>
          </Reveal>

          <div className="service-hero__grid">
            <div className="service-hero__copy">
              <Reveal delay={60}>
                <span className="eyebrow">Service</span>
                <h1 className="service-hero__title">{service.title}</h1>
              </Reveal>
              <Reveal as="p" className="service-hero__summary" delay={140}>
                {service.summary}
              </Reveal>
              <Reveal as="p" className="service-hero__intro" delay={200}>
                {service.intro}
              </Reveal>
              <Reveal delay={260}>
                <Link href="/contact" className="btn btn--lime btn--lg">
                  Start a project
                  <ArrowUpRight className="icon" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>

            <Reveal className="service-hero__visual" delay={160}>
              <Artwork
                palette={service.palette}
                ratio="portrait"
                index={service.number}
                meta={
                  <>
                    <span>{service.shortTitle}</span>
                    <span>Black Well Studios</span>
                  </>
                }
              />
            </Reveal>
          </div>
        </div>
      </header>

      <section className="section service-scope">
        <div className="container">
          <div className="service-scope__grid">
            <Reveal>
              <span className="eyebrow">What&apos;s included</span>
              <h2 className="service-scope__title">
                The work, <em className="serif">end to end</em>.
              </h2>
              <p className="big-copy">{service.description}</p>
            </Reveal>

            <Reveal className="service-scope__list" delay={100}>
              <ul>
                {service.includes.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="service-scope__meta">
            <Reveal className="service-scope__block">
              <h3>Ideal for</h3>
              <ul className="tag-list">
                {service.idealFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="service-scope__block" delay={80}>
              <h3>Typical deliverables</h3>
              <ul className="plain-list">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="service-scope__block service-scope__block--note" delay={160}>
              <h3>How it starts</h3>
              <p>
                A short conversation about the story, audience, timeline and
                budget. From there we send a clear approach and scope — no
                obligation, no hard sell.
              </p>
              <Link href="/contact" className="text-link">
                Request a scope
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt process-section">
        <div className="container">
          <div className="section-head section-head--simple">
            <div>
              <span className="eyebrow">Process</span>
              <h2 className="section-head__title">
                Four stages. <em className="serif">No surprises.</em>
              </h2>
            </div>
          </div>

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

      {related.length > 0 ? (
        <section className="section related-work">
          <div className="container">
            <div className="section-head section-head--simple">
              <div>
                <span className="eyebrow">Related work</span>
                <h2 className="section-head__title">
                  See it <em className="serif">in practice</em>.
                </h2>
              </div>
              <Link href="/work" className="text-link">
                All projects
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>

            <div className="work-grid related-work__grid">
              {related.map((project, index) => (
                <WorkCard key={project.slug} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section section--alt other-services">
        <div className="container">
          <div className="section-head section-head--simple">
            <div>
              <span className="eyebrow">Keep exploring</span>
              <h2 className="section-head__title">
                Other <em className="serif">services</em>.
              </h2>
            </div>
          </div>

          <div className="other-services__list">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="other-services__row"
              >
                <span>{item.number}</span>
                <span>{item.title}</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        title={
          <>
            Let&apos;s scope the <em className="serif">work</em>.
          </>
        }
        text="Tell us what you are making and what the audience needs to take away. We will take it from there."
        label="Send a brief"
      />
    </article>
  );
}
