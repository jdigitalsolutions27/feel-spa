import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCard } from "@/components/services/service-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: siteContent.seo.pages.services.title,
  description: siteContent.seo.pages.services.description,
};

export default function ServicesPage() {
  return (
    <div className="section-gap">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Service Menu"
            title="Premium massage treatments for every wellness goal"
            description="Compare durations, best-for recommendations, and starting prices below."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {siteContent.services.map((service) => (
            <Reveal key={service.name}>
              <ServiceCard {...service} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="card bg-[#fff9f6] p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Transparent Pricing</p>
            <h3 className="mt-2 text-3xl text-foreground">{siteContent.homeSections.transparentPricing.title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#5d534f]">
              {siteContent.homeSections.transparentPricing.points.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/book-appointment" className="btn-primary">
                Book Now
              </Link>
              <Link href={siteContent.business.messengerLink} target="_blank" rel="noreferrer" className="btn-secondary">
                Message for Final Rate
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
