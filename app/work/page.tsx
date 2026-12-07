import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { WorkGrid } from "@/components/work-grid";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected documentary, impact, commercial, production, post and photography work by Black Well Studios across East Africa.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        index="01 / 04"
        title={
          <>
            Selected <em className="serif">work</em>.
          </>
        }
        lead="A growing body of documentary, impact, commercial and editorial work produced across East Africa. Different formats, one standard: the story has to matter."
        meta={[
          { label: "Projects", value: "06" },
          { label: "Markets", value: "03" },
          { label: "Base", value: "Kampala" },
        ]}
      />

      <section className="section work-index">
        <div className="container">
          <WorkGrid />
        </div>
      </section>

      <CtaBand
        eyebrow="Work with us"
        title={
          <>
            Bring us in <em className="serif">early</em>.
          </>
        }
        text="The best work starts before the camera comes out. We can help shape the story, treatment, production and visual approach."
        label="Start a conversation"
      />
    </>
  );
}
