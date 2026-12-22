"use client";

import { useEffect } from "react";

export default function SapphireJourney() {
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.data?.type === "sapphire-exit-down") {
        const nextSection = document.getElementById("collections");
        if (nextSection) {
          nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[100dvh] overflow-hidden bg-[#0c0a07]">
      <iframe
        src="/sapheira-journey.html"
        title="Manik Jewel Creation — Signature Sapphire Journey"
        className="absolute inset-0 h-full w-full border-0 block"
        allow="fullscreen"
      />
    </section>
  );
}

