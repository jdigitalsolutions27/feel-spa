import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { TestimonialsSlider } from "@/components/home/testimonials-slider";
import { ServiceCard } from "@/components/services/service-card";
import { ContactActions } from "@/components/ui/contact-actions";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: siteContent.seo.pages.home.title,
  description: siteContent.seo.pages.home.description,
};

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line py-12 md:py-18">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f2d5dc]/50 via-transparent to-[#bbe4e1]/35" />
        <div className="shell relative grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">{siteContent.hero.eyebrow}</p>
            <h1 className="mt-4 text-5xl leading-[0.96] text-foreground md:text-7xl">{siteContent.hero.heading}</h1>
            <p className="mt-5 max-w-xl text-base text-[#5c524e] md:text-lg">{siteContent.hero.subheading}</p>
            <p className="mt-5 inline-flex rounded-full border border-[#e7c8d0] bg-[#fce8ee] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9a4f63]">
              {siteContent.hero.urgencyNote}
            </p>
            <ContactActions />
            <div className="mt-6 grid max-w-xl grid-cols-3 gap-2 md:gap-3">
              {siteContent.hero.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-line bg-white px-3 py-3 text-center shadow-[0_10px_30px_-22px_rgba(39,26,26,0.5)]">
                  <p className="text-base font-extrabold text-[#2f2a2a] md:text-lg">{stat.value}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#736964] md:text-[11px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <ul className="mt-6 grid gap-2 text-sm text-[#504743]">
              {siteContent.hero.highlightPoints.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-brand">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="relative">
            <div className="card relative overflow-hidden p-0">
              <div className="relative aspect-[4/5] w-full md:aspect-[4/4.3]">
                <Image
                  src="/images/hero-spa-placeholder.svg"
                  alt="Feel at Home Spa Tacloban interior placeholder"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/70 bg-white/85 p-4 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand">Fast Booking Promise</p>
                <p className="mt-1 text-sm font-medium text-[#4e4440]">
                  Send your request in under 60 seconds. We confirm quickly via Messenger or SMS.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line bg-[#fff8f3] py-4">
        <div className="shell flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {siteContent.trustBar.map((item) => (
            <p key={item} className="text-xs font-semibold uppercase tracking-[0.2em] text-[#574d48]">
              {item}
            </p>
          ))}
        </div>
      </section>

      <section className="section-gap">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Top Services"
              title="Massage treatments designed for real recovery"
              description="Choose from our most requested services below. All prices are editable placeholders."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {siteContent.services.map((service) => (
              <Reveal key={service.name}>
                <ServiceCard {...service} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <Link href="/services" className="btn-secondary">
              View All Service Details
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-gap border-y border-line bg-[#fff8f3]">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="How Booking Works"
              title="3 easy steps to secure your schedule"
              align="center"
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {siteContent.homeSections.bookingSteps.map((step, index) => (
              <Reveal key={step.title}>
                <article className="card h-full p-6 text-center">
                  <p className="mx-auto mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-brand">
                    <Icon name={step.icon} className="h-5 w-5" />
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Step {index + 1}</p>
                  <h3 className="mt-2 text-2xl text-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm text-[#5f5551]">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Wellness Benefits"
              title="Feel the difference after every session"
              align="center"
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {siteContent.homeSections.benefits.map((benefit) => (
              <Reveal key={benefit.title}>
                <article className="card h-full p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-brand">
                    <Icon name={benefit.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-2xl text-foreground">{benefit.title}</h3>
                  <p className="mt-3 text-sm text-[#5f5551]">{benefit.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-10">
        <div className="shell">
          <Reveal>
            <div className="card bg-gradient-to-r from-[#fce8ed] to-[#dcf0ef] p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Promo Banner</p>
              <h3 className="mt-2 text-3xl text-foreground">{siteContent.homeSections.promoBanner.headline}</h3>
              <p className="mt-3 max-w-2xl text-sm text-[#594f4b]">{siteContent.homeSections.promoBanner.text}</p>
              <Link href={siteContent.homeSections.promoBanner.buttonHref} className="btn-primary mt-5">
                {siteContent.homeSections.promoBanner.buttonLabel}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-gap pt-2">
        <div className="shell grid gap-6 md:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="card h-full p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Transparent Pricing</p>
              <h3 className="mt-3 text-3xl text-foreground">{siteContent.homeSections.transparentPricing.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-[#5a504c]">
                {siteContent.homeSections.transparentPricing.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal>
            <TestimonialsSlider />
          </Reveal>
        </div>
      </section>

      <section className="section-gap border-y border-line bg-[#fff8f4]">
        <div className="shell">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title="Frequently asked questions" align="center" />
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-4xl gap-4">
            {siteContent.faqs.map((faq) => (
              <Reveal key={faq.question}>
                <details className="card group p-5">
                  <summary className="cursor-pointer list-none text-lg font-semibold text-foreground">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm text-[#5a504c]">{faq.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="shell">
          <Reveal>
            <SectionHeading title={siteContent.homeSections.locationCardTitle} />
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-[0.95fr_1.05fr]">
            <Reveal>
              <div className="card h-full p-6">
                <h3 className="text-2xl text-foreground">{siteContent.business.name}</h3>
                <p className="mt-2 text-sm text-[#5a504c]">
                  {siteContent.business.addressLine}, {siteContent.business.locality}, {siteContent.business.region}
                </p>
                <div className="mt-5 space-y-2">
                  <p className="text-sm font-semibold text-[#4b423e]">Open Hours</p>
                  {siteContent.business.openHours.map((item) => (
                    <p key={item.label} className="text-sm text-[#5c524e]">
                      {item.label}: {item.open} - {item.close}
                    </p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={siteContent.business.phoneLink} className="btn-secondary text-xs">
                    Call Now
                  </Link>
                  <Link href={siteContent.business.messengerLink} className="btn-secondary text-xs" target="_blank" rel="noreferrer">
                    Message Us
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className="card h-full overflow-hidden p-0">
                <iframe
                  title="Feel at Home Spa Tacloban map"
                  src={siteContent.business.mapEmbedUrl}
                  loading="lazy"
                  className="h-[320px] w-full border-0 md:h-full"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="shell">
          <Reveal>
            <div className="card bg-[#2f2a2a] p-7 text-[#f5ede8] md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9cd7d3]">Booking CTA</p>
              <h2 className="mt-3 text-4xl leading-tight">{siteContent.ctaStrip.heading}</h2>
              <p className="mt-3 max-w-2xl text-sm text-[#ddd3cb]">{siteContent.ctaStrip.text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/book-appointment" className="btn-primary">
                  {siteContent.ctaStrip.primaryLabel}
                </Link>
                <Link href={siteContent.business.messengerLink} target="_blank" rel="noreferrer" className="btn-secondary border-[#625955] bg-transparent text-[#f5ede8] hover:bg-[#3f3935]">
                  {siteContent.ctaStrip.secondaryLabel}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
