"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteContent } from "@/data/siteContent";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-[#fbf7f2]/90 backdrop-blur-md">
      <div className="shell">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="max-w-[13rem]">
            <p className="font-sans text-[0.72rem] font-bold uppercase tracking-[0.2em] text-brand">
              Feel at Home
            </p>
            <p className="font-display text-2xl font-semibold leading-none text-foreground">Spa Tacloban</p>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {siteContent.navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`text-sm font-medium transition ${
                    active ? "text-brand" : "text-[#5a504b] hover:text-brand"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/book-appointment" className="btn-primary" onClick={() => setOpen(false)}>
              Book Now
            </Link>
          </nav>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label="Toggle mobile menu"
          >
            <span className="sr-only">Menu</span>
            <div className="space-y-1.5">
              <span className="block h-0.5 w-5 rounded-full bg-[#4d4541]" />
              <span className="block h-0.5 w-5 rounded-full bg-[#4d4541]" />
            </div>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-[#fdfaf6] md:hidden">
          <div className="shell py-4">
            <nav className="flex flex-col gap-4">
              {siteContent.navItems.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm font-medium text-[#4f4642]">
                  {item.label}
                </Link>
              ))}
              <Link href="/book-appointment" className="btn-primary w-full">
                Book Now
              </Link>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
