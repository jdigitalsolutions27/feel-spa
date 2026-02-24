"use client";

import Image from "next/image";
import { useState } from "react";
import { siteContent } from "@/data/siteContent";

type GalleryItem = (typeof siteContent.galleryPage.images)[number];

export function GalleryGrid() {
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {siteContent.galleryPage.images.map((image) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveImage(image)}
            className="group card relative overflow-hidden p-0 text-left"
          >
            <div className="relative aspect-[4/5]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2d2522]/70 via-[#2d2522]/20 to-transparent p-3 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-80">Gallery Preview</p>
                <p className="text-xs font-medium">Tap to open</p>
              </div>
            </div>
            <p className="px-4 py-3 text-xs font-semibold text-[#5f5450]">{image.caption}</p>
          </button>
        ))}
      </div>

      {activeImage ? (
        <div className="fixed inset-0 z-[70] bg-black/70 p-4">
          <div className="mx-auto flex h-full max-w-4xl items-center justify-center">
            <div className="card relative w-full overflow-hidden rounded-3xl bg-white p-3">
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                className="absolute right-5 top-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white"
                aria-label="Close gallery preview"
              >
                x
              </button>
              <div className="relative aspect-video overflow-hidden rounded-2xl">
                <Image src={activeImage.src} alt={activeImage.alt} fill className="object-cover" sizes="100vw" />
              </div>
              <p className="px-2 pb-2 pt-4 text-sm font-medium text-[#564c48]">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
