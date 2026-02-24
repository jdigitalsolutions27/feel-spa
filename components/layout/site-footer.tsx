import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-[#2f2a2a] py-14 text-[#f4ede7]">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a6d7d5]">
              {siteContent.business.name}
            </p>
            <h2 className="mt-2 text-3xl leading-tight">Premium wellness for busy Tacloban days</h2>
            <p className="mt-4 max-w-md text-sm text-[#d3cac3]">{siteContent.footer.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/book-appointment" className="btn-primary">
                {siteContent.footer.ctaLabel}
              </Link>
              <Link
                href={siteContent.business.messengerLink}
                className="btn-secondary border-[#5f5550] bg-transparent text-[#f4ede7] hover:bg-[#3e3835]"
                target="_blank"
                rel="noreferrer"
              >
                Message Us
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a6d7d5]">Quick Links</p>
            <ul className="mt-4 space-y-3 text-sm">
              {siteContent.navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[#efe5dd] transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a6d7d5]">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-[#efe5dd]">
              <li>{siteContent.business.phoneDisplay}</li>
              <li>{siteContent.business.addressLine}</li>
              <li>
                {siteContent.business.locality}, {siteContent.business.region}
              </li>
              <li>
                <Link
                  href={siteContent.business.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white underline underline-offset-4"
                >
                  Facebook Page
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-[#4d4440] pt-6 text-xs text-[#d2c8c0]">
          <p>
            {new Date().getFullYear()} {siteContent.business.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
