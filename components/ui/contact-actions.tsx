import Link from "next/link";
import { siteContent } from "@/data/siteContent";

type ContactActionsProps = {
  compact?: boolean;
};

export function ContactActions({ compact = false }: ContactActionsProps) {
  const buttonClass = compact ? "text-xs px-4 py-2.5" : "text-sm px-6 py-3";

  return (
    <div className={`flex flex-wrap gap-3 ${compact ? "" : "pt-2"}`}>
      <Link className={`btn-primary ${buttonClass}`} href="/book-appointment">
        Book Appointment
      </Link>
      <Link
        className={`btn-secondary ${buttonClass}`}
        href={siteContent.business.messengerLink}
        target="_blank"
        rel="noreferrer"
      >
        Message on Facebook
      </Link>
      <Link className={`btn-soft ${buttonClass}`} href={siteContent.business.phoneLink}>
        Call Now
      </Link>
    </div>
  );
}
