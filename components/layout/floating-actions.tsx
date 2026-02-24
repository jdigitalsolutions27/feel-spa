"use client";

import Link from "next/link";
import { Icon } from "@/components/icons";
import { siteContent } from "@/data/siteContent";

export function FloatingActions() {
  return (
    <div className="fixed inset-x-0 bottom-4 z-40 px-4 md:hidden">
      <div className="mx-auto grid max-w-sm grid-cols-3 overflow-hidden rounded-full border border-line bg-white shadow-lg">
        <Link
          href={siteContent.business.messengerLink}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center gap-1 py-3 text-[11px] font-semibold text-[#46403c]"
        >
          <Icon name="message" className="h-4 w-4" />
          Messenger
        </Link>
        <Link
          href={siteContent.business.phoneLink}
          className="flex flex-col items-center gap-1 border-x border-line py-3 text-[11px] font-semibold text-[#46403c]"
        >
          <Icon name="phone" className="h-4 w-4" />
          Call
        </Link>
        <Link
          href="/book-appointment"
          className="flex flex-col items-center gap-1 py-3 text-[11px] font-semibold text-[#46403c]"
        >
          <Icon name="calendar" className="h-4 w-4" />
          Book
        </Link>
      </div>
    </div>
  );
}
