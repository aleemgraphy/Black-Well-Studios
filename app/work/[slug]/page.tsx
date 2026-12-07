import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { projects, site } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${project.title} — ${site.name}`,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="case-study">
      <header className="case-hero">
        <div className="container">
          <Reveal className="case-hero__top">
            <Link href="/work" className="breadcrumb">
              <ArrowLeft aria-hidden="true" />
              All work
            </Link>
            <span className="mono-label">
              {project.index} / {String(projects.length).padStart(2, "0")}
            </span>
          </Reveal>

          <Reveal className="case-hero__media" delay={60}>
            <Artwork
              palette={project.palette}
              ratio="cinema"
              index={project.index}
              meta={
                <>
                  <span>{project.category}</span>
                  <span>
                    {project.location} · {project.year}
                  </span>
                </>
              }
            />
          </Reveal>

          <div className="case-hero__heading">
            <Reveal delay={100}>
              <span className="eyebrow">{project.category}</span>
              <h1 className="case-hero__title">{project.title}</h1>
            </Reveal>
            <Reveal as="p" className="case-hero__summary" delay={180}>
              {project.summary}
            </Reveal>
          </div>
        </div>
      </header>

      <div className="container case-body">
        <div className="case-main">
          <Reveal as="section" className="case-block">
            <span className="eyebrow">The brief</span>
            <p className="big-copy">{project.brief}</p>
            <p>{project.intro}</p>
          </Reveal>

          <Reveal as="section" className="case-block">
            <span className="eyebrow">The approach</span>
            <div className="case-block__prose">
              {project.approach.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <div className="case-gallery">
            <Reveal className="case-gallery__item">
              <Artwork
                palette={project.palette}
                ratio="landscape"
                meta={
                  <>
                    <span>Stills / 01</span>
                    <span>{project.location}</span>
                  </>
                }
              />
            </Reveal>
            <Reveal className="case-gallery__item" delay={100}>
              <Artwork
                palette={project.palette === "olive" ? "sand" : "olive"}
                ratio="landscape"
                meta={
                  <>
                    <span>Stills / 02</span>
                    <span>Behind the scenes</span>
                  </>
                }
              />
            </Reveal>
          </div>

          <Reveal as="section" className="case-block case-block--closing">
            <span className="eyebrow">The work</span>
            <p className="big-copy">
              Made with a small crew, real places and enough time to listen. The
              result is a set of films and images designed to keep working long
              after the launch.
            </p>
            <Link href="/contact" className="text-link">
              Discuss a similar project
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <Reveal as="aside" className="case-sidebar" delay={120}>
          <dl className="case-meta">
            <div>
              <dt>Client</dt>
              <dd>{project.client}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{project.location}</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>{project.category}</dd>
            </div>
          </dl>

          <div className="case-sidebar__block">
            <h2>Services</h2>
            <ul className="tag-list">
              {project.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div className="case-sidebar__block">
            <h2>Deliverables</h2>
            <ul className="plain-list">
              {project.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="container">
        <Reveal className="next-project">
          <span className="mono-label">Next project</span>
          <Link href={`/work/${nextProject.slug}`} className="next-project__link">
            <span>{nextProject.title}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <span className="next-project__meta">
            {nextProject.category} · {nextProject.year}
          </span>
        </Reveal>
      </div>

      <CtaBand
        eyebrow="Next story"
        title={
          <>
            What are you <em className="serif">making</em>?
          </>
        }
        text="Send a short brief and we will come back with an approach, a timeline and a clear next step."
        label="Start a project"
      />
    </article>
  );
}
