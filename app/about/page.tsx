import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: siteContent.seo.pages.about.title,
  description: siteContent.seo.pages.about.description,
};

export default function AboutPage() {
  return (
    <div className="section-gap">
      <div className="shell space-y-14">
        <Reveal>
          <SectionHeading title={siteContent.aboutPage.heading} />
        </Reveal>

        <div className="grid items-center gap-6 md:grid-cols-[1fr_1fr]">
          <Reveal>
            <div className="card p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{siteContent.aboutPage.storyTitle}</p>
              <p className="mt-3 text-base leading-relaxed text-[#554b47]">{siteContent.aboutPage.story}</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="card relative overflow-hidden p-0">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/about-story-placeholder.svg"
                  alt="Spa story placeholder"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute bottom-4 left-4 rounded-2xl border border-white/80 bg-white/85 px-4 py-3 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand">Trusted Service</p>
                  <p className="mt-1 text-sm font-medium text-[#4e4540]">Designed for comfort, privacy, and results.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <section>
          <Reveal>
            <SectionHeading title={siteContent.aboutPage.valuesTitle} />
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {siteContent.aboutPage.values.map((value) => (
              <Reveal key={value.title}>
                <article className="card h-full p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-brand">
                    <Icon name={value.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-2xl text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm text-[#5f5652]">{value.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section>
          <Reveal>
            <div className="card bg-[#fff9f6] p-6 md:p-8">
              <h3 className="text-3xl text-foreground">{siteContent.aboutPage.whyChooseTitle}</h3>
              <ul className="mt-4 space-y-3 text-sm text-[#5e5550]">
                {siteContent.aboutPage.whyChooseItems.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/book-appointment" className="btn-primary">
                  Book Your Session
                </Link>
                <Link href={siteContent.business.messengerLink} target="_blank" rel="noreferrer" className="btn-secondary">
                  Ask a Question
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
