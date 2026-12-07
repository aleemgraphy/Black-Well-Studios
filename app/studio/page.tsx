import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { capabilities, site, values } from "@/lib/site";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Inside Black Well Studios: a Ugandan film and visual storytelling studio with documentary values and commercial craft.",
  alternates: { canonical: "/studio" },
};

export default function StudioPage() {
  return (
    <>
      <PageHero
        eyebrow="Black Well Studios"
        index="02 / 04"
        title={
          <>
            Built around the <em className="serif">story</em>.
          </>
        }
        lead="We are a Ugandan film and visual storytelling studio working across Africa with documentary values and commercial craft."
        meta={[
          { label: "Founded", value: site.founded },
          { label: "Base", value: "Kampala" },
          { label: "Coverage", value: "East Africa" },
        ]}
      />

      <section className="section studio-manifesto">
        <div className="container">
          <div className="studio-manifesto__grid">
            <Reveal className="studio-manifesto__main">
              <span className="eyebrow">Our approach</span>
              <p className="manifesto">
                We believe the camera should serve the person,{" "}
                <em className="serif">not the other way around</em>. Our process
                starts with listening, then builds a visual language around what
                is true, useful and emotionally honest.
              </p>
            </Reveal>

            <Reveal className="studio-manifesto__aside" delay={120}>
              <p>
                For brands, that means finding the human idea behind the message.
                For NGOs and development organisations, it means turning outcomes
                into stories people can actually connect with.
              </p>
              <p>
                We keep crews lean when the story needs access and scale up when
                the production calls for it. The goal is always the right team and
                tools for the story — nothing more, nothing less.
              </p>
              <Link href="/services" className="text-link">
                See how we work
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            index="01"
            label="What we believe"
            title={
              <>
                Four things we <em className="serif">don&apos;t</em> compromise.
              </>
            }
            intro="Not a manifesto for the wall. The principles that decide how a production is run and how a final cut is judged."
          />

          <div className="value-grid">
            {values.map((value, index) => (
              <Reveal key={value.number} className="value-card" delay={index * 70}>
                <span className="value-card__num">{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            index="02"
            label="Capabilities"
            title={
              <>
                One studio, multiple <em className="serif">disciplines</em>.
              </>
            }
            intro="We can carry a project from the first idea to the final export, or join at the point where you need us most."
          />

          <div className="capability-grid">
            {capabilities.map((capability, index) => (
              <Reveal
                key={capability.title}
                className="capability-card"
                delay={index * 60}
              >
                <div className="capability-card__head">
                  <h3>{capability.title}</h3>
                  <span className="mono-label">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p>{capability.description}</p>
                <ul className="tag-list">
                  {capability.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt locations">
        <div className="container">
          <div className="locations__grid">
            <Reveal>
              <span className="eyebrow">Based in Uganda</span>
              <h2 className="locations__title">
                Working across
                <br />
                <em className="serif">borders</em>.
              </h2>
            </Reveal>

            <Reveal className="locations__copy" delay={100}>
              <p className="big-copy">
                Kampala is home. Uganda, Kenya and Tanzania are familiar
                production ground, with remote post-production available
                internationally.
              </p>
              <p>
                We know the routes, the light, the permissions and the people who
                make a shoot day work. That local knowledge is part of the craft.
              </p>
            </Reveal>
          </div>

          <div className="location-list">
            {[
              { place: "Uganda", note: "Kampala base · nationwide production" },
              { place: "Kenya", note: "Nairobi · field production & crews" },
              { place: "Tanzania", note: "Dar es Salaam · documentary & impact" },
              { place: "Remote", note: "Post-production · worldwide" },
            ].map((location, index) => (
              <Reveal key={location.place} className="location-row" delay={index * 60}>
                <span className="location-row__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="location-row__place">{location.place}</span>
                <span className="location-row__note">{location.note}</span>
                <span className="location-row__coords">
                  {index === 0 ? site.coordinates : "—"}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Work with us"
        title={
          <>
            A small team.
            <br />
            <em className="serif">A serious</em> standard.
          </>
        }
        text="If that sounds like the kind of production partner you need, tell us what you are building."
        label="Start a conversation"
      />
    </>
  );
}
