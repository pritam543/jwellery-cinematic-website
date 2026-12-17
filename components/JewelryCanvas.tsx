"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 576;
const INITIAL_PRELOAD = 60;

const CHAPTERS = [
  {
    id: "showcase",
    label: "The Craft",
    range: [0, 0.33],
    title: "Timeless Elegance",
    desc: "Handcrafted gold & emerald artistry, designed to catch every ray of light.",
  },
  {
    id: "pickup",
    label: "The Moment",
    range: [0.34, 0.66],
    title: "Grace in Motion",
    desc: "Delicately picked up, revealing the weight and warmth of fine craftsmanship.",
  },
  {
    id: "wear",
    label: "The Reveal",
    range: [0.67, 1.0],
    title: "Made to be Worn",
    desc: "Effortless radiance that completes every unforgettable moment.",
  },
];

export default function JewelryCanvas({
  onScrollTo,
}: {
  onScrollTo?: (progress: number) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const lastDrawnRef = useRef<number>(-1);
  const activeChapterRef = useRef(0);
  const showHintRef = useRef(true);

  const [loadedPercent, setLoadedPercent] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(true);

  const getFrameUrl = (index: number, isMobile: boolean) => {
    const padded = String(index + 1).padStart(4, "0");
    return isMobile
      ? `/frames-mobile/frame_${padded}.webp`
      : `/frames/frame_${padded}.webp`;
  };

  const drawFrame = (idx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let img = imagesRef.current[idx];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let i = idx - 1; i >= 0; i--) {
        const prev = imagesRef.current[i];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  };

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      drawFrame(lastDrawnRef.current >= 0 ? lastDrawnRef.current : 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let cancelled = false;
    let count = 0;

    const loadImg = (i: number, priority: boolean) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.src = getFrameUrl(i, isMobile);
        img.onload = () => {
          if (cancelled) return resolve();
          imagesRef.current[i] = img;
          if (i === 0 && lastDrawnRef.current === -1) {
            lastDrawnRef.current = 0;
            drawFrame(0);
          }
          if (priority) {
            count++;
            setLoadedPercent(Math.min(100, Math.round((count / INITIAL_PRELOAD) * 100)));
          }
          resolve();
        };
        img.onerror = () => {
          if (priority) {
            count++;
            setLoadedPercent(Math.min(100, Math.round((count / INITIAL_PRELOAD) * 100)));
          }
          resolve();
        };
      });

    const preload = async () => {
      const firstBatch = [];
      for (let i = 0; i < INITIAL_PRELOAD; i++) firstBatch.push(loadImg(i, true));
      await Promise.all(firstBatch);
      if (cancelled) return;
      setIsReady(true);
      drawFrame(0);

      const batchSize = isMobile ? 12 : 24;
      for (let i = INITIAL_PRELOAD; i < TOTAL_FRAMES; i += batchSize) {
        if (cancelled) break;
        const batch = [];
        for (let j = i; j < Math.min(i + batchSize, TOTAL_FRAMES); j++) {
          batch.push(loadImg(j, false));
        }
        await Promise.all(batch);
      }
    };

    preload();

    const updateProgress = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      const frameIdx = Math.round(clamped * (TOTAL_FRAMES - 1));
      if (frameIdx !== lastDrawnRef.current) {
        lastDrawnRef.current = frameIdx;
        requestAnimationFrame(() => drawFrame(frameIdx));
      }

      const hint = clamped < 0.03;
      if (hint !== showHintRef.current) {
        showHintRef.current = hint;
        setShowScrollHint(hint);
      }

      const ch = CHAPTERS.findIndex((c) => clamped >= c.range[0] && clamped <= c.range[1]);
      if (ch !== -1 && ch !== activeChapterRef.current) {
        activeChapterRef.current = ch;
        setActiveChapter(ch);
      }
    };

    const st = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => updateProgress(self.progress),
    });

    const onScroll = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const maxScroll = rect.height - window.innerHeight;
      if (maxScroll <= 0) return;
      const p = -rect.top / maxScroll;
      if (p >= -0.05 && p <= 1.05) updateProgress(p);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      st.kill();
    };
  }, []);

  const currentChapter = CHAPTERS[activeChapter];

  return (
    <div ref={wrapperRef} className="relative h-[450vh] w-full bg-[#080706]">
      {/* Sticky Viewport (Works smoothly on PC & Mobile) */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#080706]">
        {/* Always-visible Base Frame Fallback */}
        <img
          src="/frames/frame_0001.webp"
          alt="Manik Jewel Creation Hero"
          className="absolute inset-0 h-full w-full object-cover opacity-100"
        />

        {/* Preloader */}
        {!isReady && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080706]/95 text-[#FAF5EC]">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.35em] text-[#E6C98C]">
              Manik Jewel Creation
            </p>
            <p className="text-4xl font-light tracking-widest">{loadedPercent}%</p>
            <div className="mt-5 h-[2px] w-52 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full bg-[#d4af37] transition-all duration-150"
                style={{ width: `${loadedPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Main Scrubbed Canvas */}
        <canvas
          ref={canvasRef}
          className="relative z-10 block h-full w-full"
        />

        {/* Soft Luxury Vignette */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(8,7,6,0.7)_100%)]" />

        {/* Chapter Glass Card */}
        <div className="pointer-events-none absolute bottom-10 left-5 right-20 z-20 flex justify-start md:bottom-14 md:left-14 md:right-auto">
          <div
            key={currentChapter.id}
            className="max-w-sm rounded-2xl border border-[#d4af37]/30 bg-[#0d0b08]/80 p-5 text-[#FAF5EC] shadow-2xl backdrop-blur-md transition-all duration-500 md:p-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E6C98C]">
              0{activeChapter + 1} — {currentChapter.label}
            </p>
            <h2 className="mt-2 text-2xl font-light tracking-wide md:text-3xl">
              {currentChapter.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#e6dfd3]/90">
              {currentChapter.desc}
            </p>
          </div>
        </div>

        {/* Right-Side Progress Navigation */}
        <div className="fixed right-3 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-3 md:right-7">
          {CHAPTERS.map((chap, idx) => (
            <button
              key={chap.id}
              onClick={() => onScrollTo?.(chap.range[0])}
              className={`group flex items-center justify-end gap-2.5 rounded-full border px-3 py-1.5 backdrop-blur-md transition-all duration-300 ${
                activeChapter === idx
                  ? "border-[#d4af37]/80 bg-[#0d0b08]/95 text-[#E6C98C]"
                  : "border-white/20 bg-[#0d0b08]/70 text-[#FAF5EC] hover:border-[#d4af37]/50 hover:text-[#E6C98C]"
              }`}
            >
              <span className="text-[10px] font-medium uppercase tracking-[0.18em]">
                {chap.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  activeChapter === idx
                    ? "h-2.5 w-2.5 bg-[#d4af37]"
                    : "h-1.5 w-1.5 bg-white/60 group-hover:bg-[#d4af37]"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Scroll Indicator */}
        {showScrollHint && isReady && (
          <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#E6C98C]">
              Scroll
            </span>
            <div className="h-8 w-[1.5px] animate-pulse bg-gradient-to-b from-[#d4af37] to-transparent" />
          </div>
        )}
      </div>
    </div>
  );
}






