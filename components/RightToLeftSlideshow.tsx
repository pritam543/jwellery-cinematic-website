"use client";

import { useEffect, useRef, useState, TouchEvent } from "react";

const SLIDE_TEXT = [
  {
    tag: "Bridal Heritage Collection",
    title: "Timeless Grace for Every Celebration",
    desc: "Handcrafted heirloom designs tailored for grand weddings and unforgettable festive occasions.",
  },
  {
    tag: "Signature Fine Craft",
    title: "Precision Cut. Lasting Brilliance.",
    desc: "Every piece passes through strict Indore workshop quality checks for mirror shine and comfort fit.",
  },
  {
    tag: "Direct Wholesale Showroom",
    title: "Curated Pieces Ready for Dispatch",
    desc: "Reliable MOQs, custom sizing, and insured pan-India delivery for retail jewelers and boutiques.",
  },
  {
    tag: "Modern Classic Edit",
    title: "Refined Luxury Made for Daily Wear",
    desc: "Balanced weights and anti-tarnish finishes crafted to pair effortlessly with every wardrobe.",
  },
  {
    tag: "Bespoke Atelier",
    title: "From Your Vision to Finished Gold",
    desc: "Share your design ideas and bring exclusive handcrafted jewelry to life with Manik Jewel Creation.",
  },
];

export default function RightToLeftSlideshow() {
  const [photos, setPhotos] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    fetch("/gallery-manifest.json")
      .then((res) => res.json())
      .then((data: { photos?: string[] }) => {
        const list = (data.photos || []).filter((p) => !p.toLowerCase().includes("manik-logo"));
        if (list.length > 0) {
          const picks: string[] = [];
          const step = Math.max(1, Math.floor(list.length / 5));
          for (let i = 0; i < 5 && i * step < list.length; i++) {
            picks.push(list[i * step]);
          }
          setPhotos(picks);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (photos.length === 0) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % photos.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [photos.length]);

  if (photos.length === 0) return null;

  const prevSlide = () => setActive((prev) => (prev - 1 + photos.length) % photos.length);
  const nextSlide = () => setActive((prev) => (prev + 1) % photos.length);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) nextSlide();
    else if (diff < -45) prevSlide();
    touchStartX.current = null;
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-[#18130E]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {photos.map((src, i) => {
          const copy = SLIDE_TEXT[i % SLIDE_TEXT.length];
          return (
            <div
              key={`${src}-${i}`}
              className="relative min-h-[540px] w-full shrink-0 overflow-hidden sm:min-h-[560px] md:h-[560px] md:min-h-0"
            >
              {/* Soft Blurred Ambient Background */}
              <img
                src={src}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18130E]/95 via-[#18130E]/65 to-[#18130E]/45 md:bg-gradient-to-r md:from-[#18130E]/92 md:via-[#18130E]/65 md:to-[#18130E]/35" />

              {/* Mobile: Image Top, Text Bottom | Desktop: Text Left, Image Right */}
              <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col-reverse items-center justify-center gap-5 px-5 pt-8 pb-14 text-center md:grid md:grid-cols-12 md:gap-8 md:px-16 md:py-10 md:text-left">
                <div className="w-full md:col-span-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E6CF98] md:text-[11px]">
                    {copy.tag}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-medium leading-tight text-[#FAF6F0] sm:text-3xl md:mt-3 md:text-5xl">
                    {copy.title}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#E3D5BE] sm:text-sm md:mx-0 md:mt-4 md:text-base">
                    {copy.desc}
                  </p>
                  <a
                    href="#collections"
                    className="mt-5 inline-flex w-fit items-center rounded-full border border-[#E6CF98]/80 bg-[#18130E]/45 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] backdrop-blur-sm transition hover:bg-[#B89B5E] hover:text-[#1F1914] md:mt-7 md:px-7 md:text-xs"
                  >
                    Explore Gallery
                  </a>
                </div>

                {/* FULL Uncropped Jewelry Item */}
                <div className="flex h-[240px] w-full items-center justify-center sm:h-[300px] md:col-span-6 md:h-[460px]">
                  <img
                    src={src}
                    alt={copy.title}
                    className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-[#E6CF98]/30"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Left / Right Arrow Buttons */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-2 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#E6CF98]/60 bg-[#18130E]/60 text-lg text-[#FAF6F0] backdrop-blur-sm transition hover:bg-[#B89B5E] hover:text-[#1F1914] md:left-4 md:h-11 md:w-11 md:text-xl"
      >
        ‹
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-2 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#E6CF98]/60 bg-[#18130E]/60 text-lg text-[#FAF6F0] backdrop-blur-sm transition hover:bg-[#B89B5E] hover:text-[#1F1914] md:right-4 md:h-11 md:w-11 md:text-xl"
      >
        ›
      </button>

      {/* Bottom Progress Dots */}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 md:bottom-5">
        {photos.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 md:h-2 ${
              idx === active ? "w-7 bg-[#E6CF98] md:w-8" : "w-1.5 bg-[#FAF6F0]/50 hover:bg-[#FAF6F0]/90 md:w-2"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
