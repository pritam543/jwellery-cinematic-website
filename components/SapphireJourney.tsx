"use client";

import { useEffect, useRef } from "react";

export default function SapphireJourney() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const data = e.data;
      if (!data || !data.type) return;

      if (data.type === "sapphire-exit-down") {
        if (data.target === "reels") {
          const el = document.getElementById("studio-reels") || document.getElementById("collections");
          if (el) { el.scrollIntoView({ behavior: "smooth" }); return; }
        }
        if (data.target === "collections") {
          const el = document.getElementById("collections");
          if (el) { el.scrollIntoView({ behavior: "smooth" }); return; }
        }
        // 1:1 instant scroll (koi slow/laggy queue nahi)
        const step = typeof data.deltaY === "number" ? data.deltaY * 1.15 : window.innerHeight * 0.85;
        window.scrollBy({ top: step, behavior: "instant" as ScrollBehavior });
      }

      if (data.type === "sapphire-exit-up") {
        const step = typeof data.deltaY === "number" ? data.deltaY * 1.15 : -window.innerHeight * 0.5;
        window.scrollBy({ top: step, behavior: "instant" as ScrollBehavior });
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#1F1914]">
      <iframe
        ref={iframeRef}
        src="/sapheira-journey.html"
        title="Manik Jewel Creation Signature Ring Journey"
        className="h-full w-full border-0"
      />
    </div>
  );
}
