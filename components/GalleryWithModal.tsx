"use client";

import { useEffect, useRef, useState, MouseEvent } from "react";

interface GalleryManifest {
  photos: string[];
  reels: string[];
}

const CLEAN_TITLES = [
  "Signature Bridal Edition",
  "Royal Solitaire Design",
  "Handcrafted Gold Finish",
  "Heritage Festive Piece",
  "Classic Atelier Creation",
  "Bespoke Showroom Design",
  "Timeless Wedding Edit",
  "Fine Pavé Craftsmanship",
];

export default function GalleryWithModal() {
  const [photos, setPhotos] = useState<string[]>([]);
  const [reels, setReels] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [activeAudioReel, setActiveAudioReel] = useState<number | null>(null);
  const [playingReel, setPlayingReel] = useState<number | null>(null);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isZoomed, setIsZoomed] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    fetch("/gallery-manifest.json")
      .then((res) => res.json())
      .then((data: GalleryManifest) => {
        const cleanPhotos = (data.photos || []).filter((p) => !p.toLowerCase().includes("manik-logo"));
        setPhotos(cleanPhotos);
        setReels(data.reels || []);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (showAll || selected) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showAll, selected]);

  // Ek time par sirf 1 reel ka audio on rahega, baaki automatically mute
  const toggleReelSound = (idx: number) => {
    const isSame = activeAudioReel === idx;
    const nextAudio = isSame ? null : idx;
    setActiveAudioReel(nextAudio);

    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === nextAudio) {
        vid.muted = false;
        vid.play().catch(() => {});
        setPlayingReel(i);
      } else {
        vid.muted = true;
      }
    });
  };

  // Click on reel video: play/pause + baaki reels ki voice band
  const toggleReelPlay = (idx: number) => {
    const vid = videoRefs.current[idx];
    if (!vid) return;

    if (vid.paused) {
      videoRefs.current.forEach((v, i) => {
        if (!v) return;
        if (i === idx) {
          v.muted = activeAudioReel !== idx;
          v.play().catch(() => {});
        } else {
          v.muted = true;
        }
      });
      setPlayingReel(idx);
    } else {
      vid.pause();
      if (activeAudioReel === idx) setActiveAudioReel(null);
      setPlayingReel(null);
    }
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const getLabel = (path: string, idx = 0) => {
    const i = photos.indexOf(path);
    const pick = i >= 0 ? i : idx;
    return CLEAN_TITLES[pick % CLEAN_TITLES.length];
  };

  const previewPhotos = photos.slice(0, 8);

  return (
    <div className="space-y-12">
      {/* Smart Studio Reels Row (Mobile & PC responsive + single active audio) */}
      {reels.length > 0 && (
        <div id="studio-reels">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8A6D3B]">
              Studio Reels
            </p>
            <span className="text-[11px] text-[#665643]">
              Tap sound icon to listen
            </span>
          </div>

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scrollbar-thin">
            {reels.map((src, idx) => {
              const isSoundOn = activeAudioReel === idx;
              return (
                <div
                  key={src}
                  className="luxury-hover relative h-[410px] w-[235px] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#B89B5E]/40 bg-[#1F1914] sm:h-[460px] sm:w-[265px] md:h-[480px] md:w-[275px]"
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={src}
                    autoPlay
                    loop
                    muted={!isSoundOn}
                    playsInline
                    onClick={() => toggleReelPlay(idx)}
                    onPlay={() => setPlayingReel(idx)}
                    className="h-full w-full cursor-pointer object-cover"
                  />

                  {/* Bottom Subtle Gradient */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />

                  {/* Play/Pause Badge */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleReelPlay(idx);
                    }}
                    aria-label="Play or pause reel"
                    className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#E6CF98]/50 bg-black/55 text-xs text-[#FAF6F0] backdrop-blur-sm transition hover:bg-[#8A6D3B]"
                  >
                    {playingReel === idx ? "❚❚" : "▶"}
                  </button>

                  {/* Single-Active Sound Toggle Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleReelSound(idx);
                    }}
                    aria-label={isSoundOn ? "Mute reel" : "Unmute reel"}
                    className={`absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium backdrop-blur-sm transition ${
                      isSoundOn
                        ? "border-[#E6CF98] bg-[#8A6D3B] text-[#FAF6F0]"
                        : "border-[#E6CF98]/40 bg-black/55 text-[#FAF6F0] hover:bg-[#8A6D3B]/80"
                    }`}
                  >
                    <span>{isSoundOn ? "🔊" : "🔇"}</span>
                    <span>{isSoundOn ? "On" : "Mute"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Home Page Preview: Only 8 Photos */}
      {previewPhotos.length > 0 ? (
        <div>
          <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 md:gap-6">
            {previewPhotos.map((src, i) => (
              <div
                key={`${src}-${i}`}
                onClick={() => {
                  setSelected(src);
                  setIsZoomed(false);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(src);
                    setIsZoomed(false);
                  }
                }}
                className="luxury-hover gallery-card mb-4 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-[#B89B5E]/30 bg-[#F1E9DC] md:mb-6"
              >
                <img
                  src={src}
                  alt={getLabel(src, i)}
                  loading="lazy"
                  className="block h-auto w-full object-contain"
                />
              </div>
            ))}
          </div>

          {photos.length > 8 && (
            <div className="mt-10 flex justify-center">
              <button
                onClick={() => setShowAll(true)}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#8A6D3B] bg-[#FAF6F0] px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#241C14] shadow-md transition-all duration-300 hover:bg-[#8A6D3B] hover:text-[#FAF6F0] hover:shadow-xl"
              >
                <span>View All Collection ({photos.length})</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <p className="rounded-2xl border border-[#B89B5E]/30 bg-[#F1E9DC] p-6 text-center text-sm text-[#665643]">
          Abhi <code>public\gallery-photos</code> mein koi image detect nahi hui.
        </p>
      )}

      {/* Smooth Animated Full-Screen "View All" Gallery Overlay */}
      {showAll && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-[#FAF6F0]/98 backdrop-blur-md animate-[galleryOverlayIn_0.38s_cubic-bezier(0.22,1,0.36,1)_forwards]">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#B89B5E]/30 bg-[#FAF6F0]/95 px-6 py-4 backdrop-blur-md md:px-12">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8A6D3B]">
                Manik Jewel Creation • Indore
              </p>
              <h3 className="font-serif text-xl font-semibold text-[#241C14] md:text-2xl">
                Complete Collection ({photos.length} Pieces)
              </h3>
            </div>
            <button
              onClick={() => setShowAll(false)}
              className="inline-flex items-center gap-2 rounded-full border border-[#8A6D3B]/50 bg-[#F1E9DC] px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#241C14] transition hover:bg-[#8A6D3B] hover:text-[#FAF6F0]"
            >
              <span>Close</span>
              <span>✕</span>
            </button>
          </div>

          <div className="mx-auto max-w-7xl px-4 py-8 md:px-10 md:py-12">
            <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 md:gap-6">
              {photos.map((src, i) => (
                <div
                  key={`all-${src}-${i}`}
                  onClick={() => {
                    setSelected(src);
                    setIsZoomed(false);
                  }}
                  role="button"
                  tabIndex={0}
                  style={{ animationDelay: `${Math.min(i * 35, 600)}ms` }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(src);
                      setIsZoomed(false);
                    }
                  }}
                  className="luxury-hover gallery-card mb-4 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-[#B89B5E]/30 bg-[#F1E9DC] opacity-0 animate-[galleryCardIn_0.45s_cubic-bezier(0.22,1,0.36,1)_forwards] md:mb-6"
                >
                  <img
                    src={src}
                    alt={getLabel(src, i)}
                    loading="lazy"
                    className="block h-auto w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Product Modal: Balanced 1.55x Zoom + Side Details Panel */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative grid w-full max-w-4xl overflow-hidden rounded-3xl border border-[#B89B5E]/60 bg-[#FAF6F0] text-[#241C14] shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#8A6D3B]/40 bg-[#FAF6F0]/95 text-[#241C14] transition hover:bg-[#8A6D3B] hover:text-[#FAF6F0]"
            >
              ✕
            </button>

            <div
              className="relative flex max-h-[75vh] items-center justify-center overflow-hidden bg-[#F1E9DC] cursor-zoom-in"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={selected}
                alt={getLabel(selected)}
                className="max-h-[75vh] w-full object-contain transition-transform duration-200 ease-out"
                style={{
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  transform: isZoomed ? "scale(1.55)" : "scale(1)",
                }}
              />
              <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-[#1B140E]/75 px-3 py-1 text-[11px] font-medium tracking-wider text-[#FAF6F0]">
                Hover to Zoom
              </span>
            </div>

            <div className="flex flex-col justify-center p-8 md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8A6D3B]">
                Manik Jewel Creation • Indore
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#241C14]">
                {getLabel(selected)}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#665643] md:text-base">
                Handcrafted fine jewelry piece from our Indore workshop, finished with precision stone setting and balanced everyday comfort. Available for direct wholesale and custom sizing orders.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-[#B89B5E]/35 bg-[#F1E9DC] px-3 py-2.5">
                  <span className="block text-[10px] uppercase tracking-wider text-[#8A6D3B]">Finish</span>
                  <span className="mt-0.5 block font-semibold text-[#241C14]">18K / 22K Polish</span>
                </div>
                <div className="rounded-xl border border-[#B89B5E]/35 bg-[#F1E9DC] px-3 py-2.5">
                  <span className="block text-[10px] uppercase tracking-wider text-[#8A6D3B]">Dispatch</span>
                  <span className="mt-0.5 block font-semibold text-[#241C14]">Pan-India Insured</span>
                </div>
              </div>
              <a
                href="https://instagram.com/manikjewelcreation"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-fit items-center rounded-full bg-[#8A6D3B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] transition hover:bg-[#241C14]"
              >
                Enquire on Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
