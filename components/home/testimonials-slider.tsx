"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/data/siteContent";

export function TestimonialsSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = siteContent.testimonials;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [items.length]);

  const activeItem = items[activeIndex];

  return (
    <div className="card bg-[#fffdfb] p-6 md:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Client Feedback</p>
      <p className="mt-4 text-2xl leading-relaxed text-[#3a3330] md:text-3xl">&quot;{activeItem.quote}&quot;</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-lg font-semibold text-foreground">{activeItem.name}</p>
          <p className="text-sm text-[#635956]">{activeItem.location}</p>
        </div>
        <p className="text-sm font-semibold text-brand">{`${activeItem.rating}/5 rating`}</p>
      </div>

      <div className="mt-6 flex items-center gap-2">
        {items.map((item, index) => (
          <button
            key={`${item.name}-${index}`}
            type="button"
            className={`h-2.5 rounded-full transition ${
              index === activeIndex ? "w-7 bg-brand" : "w-2.5 bg-[#cebfb8]"
            }`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
