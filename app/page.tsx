"use client";

import { useLenis } from "@/hooks/useLenis";
import JewelryCanvas from "@/components/JewelryCanvas";
import ScrollSideReveal from "@/components/ScrollSideReveal";

const COLLECTIONS = [
  {
    tag: "Signature",
    title: "Solitaire & Gold Rings",
    desc: "From minimalist daily-wear swirl bands to bold men's engraved rings crafted for lasting shine.",
    specs: ["22K / 18K Gold", "Hand-Set Solitaire", "Custom Sizing"],
    img: "/catalog/solitaire.jpg",
  },
  {
    tag: "Bridal",
    title: "Emerald & Diamond Sets",
    desc: "Statement bridal necklaces and matching earrings engineered with balanced weight and heirloom finish.",
    specs: ["Bridal Grade", "Natural Finish", "Matching Earrings"],
    img: "/catalog/bridal_set.jpg",
  },
  {
    tag: "Everyday Luxury",
    title: "Studs & Leaf Earrings",
    desc: "Precision-crafted gold stud collections and diamond-encrusted leaf earrings tailored for boutiques.",
    specs: ["Lightweight Fit", "High-Polish Edges", "Bulk & Custom"],
    img: "/catalog/leaf_earrings.jpg",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Concept & Sketching",
    desc: "Every piece starts on paper with exact millimeter proportions to ensure comfort, balance, and visual harmony.",
  },
  {
    step: "02",
    title: "Precision Casting",
    desc: "High-purity gold molding and structured stone settings designed for clean edges and smooth inner curves.",
  },
  {
    step: "03",
    title: "Hand Finishing",
    desc: "Multi-stage buffing, detailing, and strict quality checks before every piece leaves our workshop.",
  },
];

export default function Home() {
  const lenisRef = useLenis();

  const handleScrollTo = (targetProgress: number) => {
    const heroHeight = window.innerHeight * 3.5;
    const targetY = heroHeight * targetProgress;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.2 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <main className="relative bg-[#14100C] text-[#FAF5EC]">
      {/* Crisp Luxury Navbar */}
      <header className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between border-b border-[#9A6F26]/20 bg-[#14100C]/85 px-5 py-4 backdrop-blur-md md:px-14">
        <div className="flex flex-col">
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-[#FAF5EC] md:text-base">
            Manik Jewel Creation
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.22em] text-[#E6C98C] sm:block">
            Manufacturer of Exclusive Jewelry
          </span>
        </div>

        <nav className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#FAF5EC] md:gap-7 md:text-[11px]">
          <button
            onClick={() => handleScrollTo(0)}
            className="transition-colors hover:text-[#E6C98C]"
          >
            Craft
          </button>
          <a
            href="#collections"
            className="hidden transition-colors hover:text-[#E6C98C] sm:inline"
          >
            Collections
          </a>
          <a
            href="#process"
            className="hidden transition-colors hover:text-[#E6C98C] md:inline"
          >
            Process
          </a>
          <a
            href="#about"
            className="rounded-full border border-[#9A6F26]/70 bg-[#9A6F26]/10 px-4 py-1.5 text-[#E6C98C] transition-all hover:bg-[#9A6F26] hover:text-[#080706]"
          >
            Connect
          </a>
        </nav>
      </header>

      {/* Sticky Scroll-Scrubbed Video Section */}
      <JewelryCanvas onScrollTo={handleScrollTo} />

      {/* Collections Section — Interactive Hover-Reveal Jewelry Menu */}
      <section
        id="lower-sections" data-section="collections"
        className="relative z-20 border-t border-[#9A6F26]/20 bg-[#14100C] px-6 py-24 md:px-14 md:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#E6C98C]">
                Our Expertise
              </p>
              <h2 className="mt-3 text-3xl font-light tracking-wide text-[#FAF5EC] md:text-5xl">
                Signature Collections
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#e6dfd3]/75">
              Hover over any piece below to reveal specifications and craftsmanship details.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {COLLECTIONS.map((item) => (
              <div
                key={item.title}
                className="group relative h-[420px] overflow-hidden rounded-3xl border border-[#9A6F26]/25 bg-[#14110c] transition-all duration-500 hover:border-[#9A6F26]/80 hover:shadow-[0_20px_60px_rgba(212,175,55,0.2)]"
              >
                {/* Background Jewelry Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2118]/85 via-[#080706]/55 to-transparent transition-opacity duration-500 group-hover:via-[#080706]/75" />

                {/* Top Tag */}
                <div className="absolute left-6 top-6 rounded-full border border-[#9A6F26]/50 bg-[#14100C]/70 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E6C98C] backdrop-blur-md">
                  {item.tag}
                </div>

                {/* Sliding Hover Menu Panel */}
                <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-500">
                  <h3 className="text-2xl font-light text-[#FAF5EC] transition-colors group-hover:text-[#E6C98C]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#e6dfd3]/80">
                    {item.desc}
                  </p>

                  {/* Hidden Specs Menu that slides out cleanly on hover */}
                  <div className="mt-4 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
                    <div className="flex flex-wrap gap-2 border-t border-[#E6C98C]/25 pt-4">
                      {item.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full border border-[#9A6F26]/40 bg-[#9A6F26]/10 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-[#FAF5EC]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                    <a
                      href="#about"
                      className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#E6C98C] hover:underline"
                    >
                      Inquire Now →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </ScrollSideReveal>
          </div>
        </div>
      </section>

      {/* Manufacturing Process Section — Side Hover Quick-Menu Card */}
      <section
        id="process"
        className="relative z-20 border-t border-[#E6C98C]/25 bg-[#14100C] px-6 py-24 md:px-14 md:py-32"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#E6C98C]">
              Behind Every Piece
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-wide text-[#FAF5EC] md:text-5xl">
              From Sketch to Brilliance
            </h2>

            <div className="mt-10 space-y-8">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="group rounded-2xl border border-transparent border-l-2 border-l-[#9A6F26]/50 p-4 pl-6 transition-all duration-300 hover:border-[#9A6F26]/30 hover:bg-[#14110c]"
                >
                  <span className="text-xl font-light text-[#E6C98C]">
                    {item.step}
                  </span>
                  <h3 className="mt-1 text-lg font-medium text-[#FAF5EC] group-hover:text-[#E6C98C]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#e6dfd3]/75">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side Interactive Hover Showcase */}
          <div className="lg:col-span-6">
            <div className="group relative h-[460px] overflow-hidden rounded-3xl border border-[#9A6F26]/30 bg-[#14110c] shadow-2xl transition-all duration-500 hover:border-[#9A6F26]/80">
              <img
                src="/catalog/gold_bands.jpg"
                alt="Jewelry craftsmanship"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C2118]/85/95 via-[#080706]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E6C98C]">
                  Hover Quick Menu
                </p>
                <h3 className="mt-2 text-2xl font-light text-[#FAF5EC]">
                  Exclusive Wholesale & Bridal Orders
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3 opacity-85 transition-all duration-500 group-hover:opacity-100">
                  <a
                    href="https://instagram.com/manikjewelcreation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-[#9A6F26]/40 bg-[#14100C]/75 px-4 py-3 text-center text-xs uppercase tracking-[0.18em] text-[#FAF5EC] backdrop-blur-md transition-colors hover:bg-[#9A6F26] hover:text-[#080706]"
                  >
                    Instagram
                  </a>
                  <a
                    href="#about"
                    className="rounded-xl border border-[#E6C98C]/25 bg-[#14100C]/75 px-4 py-3 text-center text-xs uppercase tracking-[0.18em] text-[#E6C98C] backdrop-blur-md transition-colors hover:border-[#9A6F26]"
                  >
                    Leadership
                  </a>
                </div>
              </div>
            </div>
          </ScrollSideReveal>
          </div>
        </div>
      </section>

      {/* Brand Story & Contact Section */}
      <section
        id="about"
        className="relative z-20 border-t border-[#9A6F26]/20 bg-[#14100C] px-6 py-24 md:px-14 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#E6C98C]">
            @manikjewelcreation
          </p>
          <h2 className="mt-3 text-3xl font-light tracking-wide text-[#FAF5EC] md:text-5xl">
            Manik Jewel Creation
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#e6dfd3]/80">
            Manufacturer of exclusive jewelry — crafting bespoke gold, diamond,
            and bridal pieces with precision artistry and timeless finish.
          </p>

          <div className="mt-12 grid gap-6 border-t border-[#E6C98C]/25 pt-10 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href="https://instagram.com/manikjewelcreation"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#9A6F26]/25 bg-[#14110c] p-6 transition-all hover:-translate-y-1 hover:border-[#9A6F26]/80 hover:shadow-[0_12px_35px_rgba(212,175,55,0.18)]"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E6C98C]">
                Official Instagram
              </p>
              <p className="mt-2 text-lg font-light text-[#FAF5EC] group-hover:text-[#E6C98C]">
                @manikjewelcreation
              </p>
              <p className="mt-1 text-xs text-[#e6dfd3]/60">
                47 Followers · 20 Following
              </p>
            </a>

            <a
              href="https://instagram.com/sandeep_jagdale"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#9A6F26]/25 bg-[#14110c] p-6 transition-all hover:-translate-y-1 hover:border-[#9A6F26]/80 hover:shadow-[0_12px_35px_rgba(212,175,55,0.18)]"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E6C98C]">
                Leadership
              </p>
              <p className="mt-2 text-lg font-light text-[#FAF5EC] group-hover:text-[#E6C98C]">
                @sandeep_jagdale
              </p>
              <p className="mt-1 text-xs text-[#e6dfd3]/60">
                View on Instagram →
              </p>
            </a>

            <a
              href="https://instagram.com/manoj_1311__"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#9A6F26]/25 bg-[#14110c] p-6 transition-all hover:-translate-y-1 hover:border-[#9A6F26]/80 hover:shadow-[0_12px_35px_rgba(212,175,55,0.18)]"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E6C98C]">
                Leadership
              </p>
              <p className="mt-2 text-lg font-light text-[#FAF5EC] group-hover:text-[#E6C98C]">
                @manoj_1311__
              </p>
              <p className="mt-1 text-xs text-[#e6dfd3]/60">
                View on Instagram →
              </p>
            </a>
          </div>

          <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#E6C98C]/25 pt-8 text-xs text-[#e6dfd3]/50 sm:flex-row sm:items-center">
            <p>© 2026 Manik Jewel Creation. All rights reserved.</p>
            <p className="uppercase tracking-[0.2em]">
              Exclusive Jewelry Manufacturing
            </p>
          </footer>
        </div>
      </section>
    
      {/* Added: Why Choose Us — Manufacturer Highlights */}
      <section className="w-full bg-[#1C1611] px-6 py-20 md:px-14 lg:px-20 border-t border-[#E6C98C]/25">
        <div className="mx-auto max-w-7xl">
          <ScrollSideReveal direction="left">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E6C98C]">
              Direct From Workshop
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#FAF5EC] md:text-4xl">
              Why Partner With Manik Jewel Creation
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="luxury-hover rounded-2xl border border-[#E6C98C]/25 bg-[#14100C] p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C98C]">01 · Quality</p>
              <h3 className="mt-2 text-lg font-medium text-[#FAF5EC]">Hallmark-Grade Finishing</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E3D5BE]">
                Every ring, stud, and bridal set passes strict hand-polish and stone-setting inspection before dispatch.
              </p>
            </div>
            <div className="luxury-hover rounded-2xl border border-[#E6C98C]/25 bg-[#14100C] p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C98C]">02 · Custom</p>
              <h3 className="mt-2 text-lg font-medium text-[#FAF5EC]">Bespoke Bridal Orders</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E3D5BE]">
                Tailored sizing, metal finishes, and stone pairings crafted specifically for weddings and boutique collections.
              </p>
            </div>
            <div className="luxury-hover rounded-2xl border border-[#E6C98C]/25 bg-[#14100C] p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C98C]">03 · Pricing</p>
              <h3 className="mt-2 text-lg font-medium text-[#FAF5EC]">Direct Manufacturer Rates</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E3D5BE]">
                No middlemen markups — transparent wholesale pricing built for retailers, showrooms, and resellers.
              </p>
            </div>
            <div className="luxury-hover rounded-2xl border border-[#E6C98C]/25 bg-[#14100C] p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C98C]">04 · Supply</p>
              <h3 className="mt-2 text-lg font-medium text-[#FAF5EC]">Reliable Pan-India Dispatch</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E3D5BE]">
                Safe, cushioned packaging and timely bulk fulfillment across cities with dedicated order support.
              </p>
            </div>
          </ScrollSideReveal>
          </div>
        </div>
      </section>

      {/* Added: Signature Catalog Lookbook Grid */}
      <section className="w-full bg-[#14100C] px-6 py-20 md:px-14 lg:px-20 border-t border-[#E6C98C]/25">
        <div className="mx-auto max-w-7xl">
          <ScrollSideReveal direction="right">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E6C98C]">
                Curated Pieces
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#FAF5EC] md:text-4xl">
                Signature Studio Lookbook
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#E3D5BE]">
              Explore everyday essentials, men&apos;s statement bands, and festive bridal pieces crafted in our workshop.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {[
              { img: "/catalog/heart_ring.jpg", title: "Heart Cut Ring", tag: "Daily Elegance" },
              { img: "/catalog/mens_rings.jpg", title: "Men's Statement Bands", tag: "Bold Craft" },
              { img: "/catalog/tray_studs.jpg", title: "Boutique Studs Tray", tag: "Wholesale Picks" },
              { img: "/catalog/black_studs.jpg", title: "Noir Stone Studs", tag: "Evening Wear" },
              { img: "/catalog/swirl_ring.jpg", title: "Swirl Solitaire Ring", tag: "Signature Line" },
              { img: "/catalog/studs_satin.jpg", title: "Satin Pearl Studs", tag: "Classic Finish" },
            ].map((item) => (
              <div
                key={item.title}
                className="luxury-hover group relative overflow-hidden rounded-2xl border border-[#E6C98C]/25 bg-[#1C1611]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2C2118]/85 via-[#2C2118]/35 to-transparent p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6C98C]">
                    {item.tag}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#FAF5EC] md:text-base">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </ScrollSideReveal>
          </div>
        </div>
      </section>

      {/* Added: 4-Step Craftsmanship Process */}
      <section className="w-full bg-[#1C1611] px-6 py-20 md:px-14 lg:px-20 border-t border-[#E6C98C]/25/25">
        <div className="mx-auto max-w-7xl">
          <ScrollSideReveal direction="left">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E6C98C]">
              Behind Every Piece
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#FAF5EC] md:text-4xl">
              From Sketch to Signature Finish
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Concept & Sketch", desc: "Every ring and bridal necklace begins with hand-drawn proportions tailored for comfort and presence." },
              { step: "02", title: "Wax Carving & Casting", desc: "Precision moulds shape crisp edges, balanced weight, and intricate filigree detailing." },
              { step: "03", title: "Hand Stone Setting", desc: "Artisans seat every solitaire, emerald, and accent stone firmly by hand for maximum sparkle." },
              { step: "04", title: "Final Polish & QC", desc: "Multi-stage buffing and strict workshop checks ensure a mirror finish ready for retail or bridal wear." },
            ].map((item) => (
              <div key={item.step} className="luxury-hover rounded-2xl border border-[#E6C98C]/25 bg-[#251D16] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C98C]">Step {item.step}</p>
                <h3 className="mt-2 text-lg font-medium text-[#FAF5EC]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E3D5BE]">{item.desc}</p>
              </div>
            ))}
          </ScrollSideReveal>
          </div>
        </div>
      </section>

      {/* Added: Wholesale & Bridal FAQs */}
      <section className="w-full bg-[#15100C] px-6 py-20 md:px-14 lg:px-20 border-t border-[#E6C98C]/25/25">
        <div className="mx-auto max-w-4xl">
          <ScrollSideReveal direction="right">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E6C98C]">
              Buyer Guide
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#FAF5EC] md:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "Do you accept custom bridal & showroom bulk orders?", a: "Yes. We manufacture custom designs, ring sizes, and stone combinations directly from our workshop for both bridal clients and retail showrooms." },
              { q: "Do you ship across India?", a: "Yes, we provide secure, cushioned pan-India dispatch with order tracking for individual and wholesale shipments." },
              { q: "How should I care for my jewelry finish?", a: "Keep pieces in an airtight soft pouch away from direct perfume, sprays, and moisture. Wipe gently with a dry microfibre cloth after wear." },
              { q: "How can I request wholesale catalogue & pricing?", a: "Reach out directly via Instagram (@manikjewelcreation) with the collection name or SKU to receive current manufacturer rates and MOQ details." },
            ].map((faq) => (
              <div key={faq.q} className="luxury-hover rounded-xl border border-[#E6C98C]/20 bg-[#1F1813] p-5">
                <h3 className="text-base font-medium text-[#FAF5EC]">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E3D5BE]">{faq.a}</p>
              </div>
            ))}
          </ScrollSideReveal>
          </div>
        </div>
      </section>
</main>
  );
}











