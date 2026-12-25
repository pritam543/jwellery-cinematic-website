"use client";

import { useEffect, useState } from "react";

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

  useEffect(() => {
    fetch("/gallery-manifest.json")
      .then((res) => res.json())
      .then((data: { photos?: string[] }) => {
        const list = data.photos || [];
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
    }, 4500);
    return () => clearInterval(timer);
  }, [photos.length]);

  if (photos.length === 0) return null;

  const prevSlide = () => setActive((prev) => (prev - 1 + photos.length) % photos.length);
  const nextSlide = () => setActive((prev) => (prev + 1) % photos.length);

  return (
    <section className="relative w-full overflow-hidden bg-[#18130E]">
      {/* Full-Width Edge-to-Edge Slides Track */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {photos.map((src, i) => {
          const copy = SLIDE_TEXT[i % SLIDE_TEXT.length];
          return (
            <div
              key={`${src}-${i}`}
              className="relative h-[440px] w-full shrink-0 overflow-hidden sm:h-[500px] md:h-[560px]"
            >
              {/* Soft Blurred Ambient Background (no empty side bars) */}
              <img
                src={src}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl opacity-45"
              />
              {/* Dark Luxury Tint so text & jewelry pop */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#18130E]/92 via-[#18130E]/65 to-[#18130E]/35" />

              {/* Content Grid: Left Text | Right FULL Uncropped Jewelry Item */}
              <div className="relative z-10 mx-auto grid h-full max-w-7xl items-center gap-6 px-8 py-10 md:grid-cols-12 md:px-16">
                <div className="md:col-span-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E6CF98]">
                    {copy.tag}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#FAF6F0] sm:text-4xl md:text-5xl">
                    {copy.title}
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E3D5BE] md:text-base">
                    {copy.desc}
                  </p>
                  <a
                    href="#collections"
                    className="mt-7 inline-flex w-fit items-center rounded-full border border-[#E6CF98]/80 bg-[#18130E]/40 px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] backdrop-blur-sm transition hover:bg-[#B89B5E] hover:text-[#1F1914]"
                  >
                    Explore Gallery
                  </a>
                </div>

                {/* FULL Uncropped Image */}
                <div className="flex h-[240px] items-center justify-center sm:h-[320px] md:col-span-6 md:h-[460px]">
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
        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#E6CF98]/60 bg-[#18130E]/60 text-xl text-[#FAF6F0] backdrop-blur-sm transition hover:bg-[#B89B5E] hover:text-[#1F1914]"
      >
        ‹
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#E6CF98]/60 bg-[#18130E]/60 text-xl text-[#FAF6F0] backdrop-blur-sm transition hover:bg-[#B89B5E] hover:text-[#1F1914]"
      >
        ›
      </button>

      {/* Bottom Progress Dots */}
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {photos.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === active ? "w-8 bg-[#E6CF98]" : "w-2 bg-[#FAF6F0]/50 hover:bg-[#FAF6F0]/90"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
