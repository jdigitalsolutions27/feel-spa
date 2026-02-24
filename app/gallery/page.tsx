import type { Metadata } from "next";
import Link from "next/link";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: siteContent.seo.pages.gallery.title,
  description: siteContent.seo.pages.gallery.description,
};

export default function GalleryPage() {
  return (
    <div className="section-gap">
      <div className="shell">
        <Reveal>
          <SectionHeading title={siteContent.galleryPage.heading} description={siteContent.galleryPage.subheading} />
          <p className="mt-3 text-sm font-semibold text-brand">{siteContent.galleryPage.editNote}</p>
        </Reveal>

        <Reveal className="mt-8">
          <GalleryGrid />
        </Reveal>

        <Reveal className="mt-10">
          <div className="card bg-[#fff9f6] p-6 text-center md:p-8">
            <h3 className="text-3xl text-foreground">Loved the ambiance?</h3>
            <p className="mt-3 text-sm text-[#5f5551]">
              Reserve your preferred slot now and experience the same calming setup in person.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/book-appointment" className="btn-primary">
                Book Appointment
              </Link>
              <Link href={siteContent.business.messengerLink} target="_blank" rel="noreferrer" className="btn-secondary">
                Message Us
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
