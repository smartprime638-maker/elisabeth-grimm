"use client";

import Image, { StaticImageData } from "next/image";
import { useRef, useState } from "react";

export default function ActionCarousel({
  images,
  label,
}: {
  images: StaticImageData[];
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function go(i: number) {
    const el = ref.current;
    if (!el) return;
    const next = Math.max(0, Math.min(images.length - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  }

  function onScroll() {
    const el = ref.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }

  return (
    <div className="relative">
      <div
        ref={ref}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <div key={i} className="relative aspect-[4/3] w-full shrink-0 snap-center">
            <Image
              src={src}
              alt={`${label} ${i + 1}`}
              fill
              sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            onClick={() => go(index - 1)}
            aria-label="Précédent"
            disabled={index === 0}
            className="glass-btn absolute left-3 top-1/2 !h-10 !w-10 -translate-y-1/2 !p-0 disabled:opacity-30"
          >
            ‹
          </button>
          <button
            onClick={() => go(index + 1)}
            aria-label="Suivant"
            disabled={index === images.length - 1}
            className="glass-btn absolute right-3 top-1/2 !h-10 !w-10 -translate-y-1/2 !p-0 disabled:opacity-30"
          >
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
           {images.map((src, i) => (
  <div key={i} className="relative aspect-[4/3] w-full shrink-0 snap-center overflow-hidden">
    <Image
      src={src}
      alt={`${label} ${i + 1}`}
      fill
      sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 90vw"
      className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-110 motion-reduce:transition-none"
    />
  </div>
))}
          </div>
        </>
      )}
    </div>
  );
}