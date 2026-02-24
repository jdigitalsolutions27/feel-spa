import type { Metadata } from "next";
import Link from "next/link";
import { BookingForm } from "@/components/booking/booking-form";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: siteContent.seo.pages.booking.title,
  description: siteContent.seo.pages.booking.description,
};

export default function BookAppointmentPage() {
  return (
    <div className="section-gap">
      <div className="shell">
        <Reveal>
          <SectionHeading title={siteContent.bookingPage.heading} description={siteContent.bookingPage.subheading} />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <BookingForm />
          </Reveal>

          <Reveal>
            <aside className="space-y-5">
              <div className="card bg-[#fff9f6] p-6">
                <h3 className="text-2xl text-foreground">What happens next?</h3>
                <ul className="mt-4 space-y-3 text-sm text-[#5f5652]">
                  {siteContent.bookingPage.nextSteps.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-xl bg-white p-3 text-sm font-semibold text-brand">
                  Confirmation time: {siteContent.bookingPage.confirmationTime}
                </p>
              </div>

              <div className="card p-6">
                <h3 className="text-2xl text-foreground">Quick Contact</h3>
                <p className="mt-2 text-sm text-[#5f5652]">Prefer instant chat? Reach us directly below.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href={siteContent.business.messengerLink} target="_blank" rel="noreferrer" className="btn-secondary text-xs">
                    Messenger
                  </Link>
                  <Link href={siteContent.business.phoneLink} className="btn-secondary text-xs">
                    Call
                  </Link>
                  <Link href={siteContent.business.smsLink} className="btn-secondary text-xs">
                    SMS
                  </Link>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
