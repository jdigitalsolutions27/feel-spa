"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteContent } from "@/data/siteContent";

export function LeadCapturePopup() {
  const [open, setOpen] = useState(false);
  const { storageKey, delayMs } = siteContent.leadPopup;

  useEffect(() => {
    const alreadySeen = window.localStorage.getItem(storageKey);
    if (alreadySeen) {
      return;
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [delayMs, storageKey]);

  const closePopup = () => {
    window.localStorage.setItem(storageKey, "1");
    setOpen(false);
  };

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 p-4 md:items-center">
      <div className="card w-full max-w-md bg-[#fffaf6] p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Special Offer</p>
            <h3 className="mt-2 text-3xl leading-tight text-foreground">{siteContent.leadPopup.headline}</h3>
          </div>
          <button
            type="button"
            onClick={closePopup}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-lg"
            aria-label="Close offer popup"
          >
            x
          </button>
        </div>
        <p className="mt-3 text-sm text-[#5f5450]">{siteContent.leadPopup.text}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/book-appointment" onClick={closePopup} className="btn-primary">
            {siteContent.leadPopup.primaryLabel}
          </Link>
          <button type="button" onClick={closePopup} className="btn-secondary">
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
}
