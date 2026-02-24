import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: siteContent.seo.pages.contact.title,
  description: siteContent.seo.pages.contact.description,
};

export default function ContactPage() {
  return (
    <div className="section-gap">
      <div className="shell">
        <Reveal>
          <SectionHeading title={siteContent.contactPage.heading} description={siteContent.contactPage.subheading} />
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {siteContent.contactPage.cards.map((card) => (
            <Reveal key={card.title}>
              <Link
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noreferrer" : undefined}
                className="card block h-full p-6 transition hover:-translate-y-1"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-brand">
                  <Icon name={card.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-2xl text-foreground">{card.title}</h3>
                <p className="mt-2 text-sm text-[#5c524e]">{card.value}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <div className="card h-full p-6">
              <h3 className="text-3xl text-foreground">Open Hours</h3>
              <div className="mt-4 space-y-2 text-sm text-[#5c524e]">
                {siteContent.business.openHours.map((item) => (
                  <p key={item.label}>
                    {item.label}: {item.open} - {item.close}
                  </p>
                ))}
              </div>
              <p className="mt-6 text-sm font-semibold text-[#463e3b]">Address</p>
              <p className="mt-1 text-sm text-[#5c524e]">
                {siteContent.business.addressLine}, {siteContent.business.locality}, {siteContent.business.region}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/book-appointment" className="btn-primary">
                  Book Now
                </Link>
                <Link href={siteContent.business.smsLink} className="btn-secondary">
                  Send SMS
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="card h-full overflow-hidden p-0">
              <iframe
                title="Feel at Home Spa Tacloban location map"
                src={siteContent.business.mapEmbedUrl}
                loading="lazy"
                className="h-[320px] w-full border-0 md:h-full"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
