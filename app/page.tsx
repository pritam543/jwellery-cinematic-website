import SapphireJourney from "@/components/SapphireJourney";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F0] text-[#241C14] overflow-x-clip">
      {/* 1. Interactive 4-Section Sapphire Ring Journey */}
      <SapphireJourney />

      {/* 2. Brand Introduction & Signature Categories */}
      <section id="collections" className="w-full bg-[#F1E9DC] px-6 py-20 md:px-14 lg:px-20 border-t border-[#b89b5e]/25">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8A6D3B]">
              Manik Jewel Creation · Indore
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#241C14] md:text-5xl">
              Exclusive Fine Jewelry Collections
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#665643] md:text-base">
              Crafted directly in our workshop for bridal buyers, boutiques, and retail showrooms across India — blending timeless heritage artistry with modern precision finishing.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                tag: "Bridal Line",
                title: "Royal Heritage Sets",
                desc: "Statement necklaces, matching earrings, and layered bridal ensembles designed for weddings and festive occasions.",
              },
              {
                tag: "Signature Cut",
                title: "Oval & Halo Solitaires",
                desc: "Hand-set sapphire and solitaire rings with balanced prong work, pavé shoulders, and comfortable inner profiles.",
              },
              {
                tag: "Everyday Luxury",
                title: "Boutique Studs & Drops",
                desc: "Lightweight daily-wear studs, leaf drops, and satin pearl earrings crafted for repeat showroom demand.",
              },
              {
                tag: "Gents Collection",
                title: "Men's Statement Bands",
                desc: "Bold geometric signets and textured bands finished with scratch-resistant buffing for lasting shine.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="luxury-hover rounded-2xl border border-[#b89b5e]/25 bg-[#FAF6F0] p-6"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A6D3B]">
                  {item.tag}
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#241C14]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#665643]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Full Jewelry Gallery (12 Catalog Pieces) */}
      <section className="w-full bg-[#FAF6F0] px-6 py-20 md:px-14 lg:px-20 border-t border-[#b89b5e]/20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8A6D3B]">
                Studio Lookbook
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#241C14] md:text-5xl">
                Handcrafted Gallery
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#665643]">
              Browse finished pieces straight from our production bench. Custom ring sizes, stone colours, and bulk showroom packs available on request.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 md:gap-6">
            {[
              { img: "/catalog/bridal_set.jpg", title: "Royal Bridal Set", tag: "Wedding Heritage" },
              { img: "/catalog/solitaire.jpg", title: "Classic Solitaire Ring", tag: "Signature Line" },
              { img: "/catalog/gold_bands.jpg", title: "22K Gold Bands", tag: "Timeless Craft" },
              { img: "/catalog/leaf_earrings.jpg", title: "Leaf Drop Earrings", tag: "Festive Edit" },
              { img: "/catalog/rings_chains.jpg", title: "Rings & Chains Combo", tag: "Daily Luxury" },
              { img: "/catalog/heart_ring.jpg", title: "Heart Cut Ring", tag: "Gifting Favorite" },
              { img: "/catalog/mens_rings.jpg", title: "Men's Statement Bands", tag: "Bold Finish" },
              { img: "/catalog/tray_studs.jpg", title: "Boutique Studs Tray", tag: "Wholesale Picks" },
              { img: "/catalog/black_studs.jpg", title: "Noir Stone Studs", tag: "Evening Wear" },
              { img: "/catalog/swirl_ring.jpg", title: "Swirl Solitaire Ring", tag: "Modern Classic" },
              { img: "/catalog/studs_satin.jpg", title: "Satin Pearl Studs", tag: "Minimalist" },
              { img: "/catalog/sketch.jpg", title: "Bespoke Sketching", tag: "Custom Orders" },
            ].map((item) => (
              <div
                key={item.title}
                className="luxury-hover gallery-card group relative overflow-hidden rounded-2xl border border-[#b89b5e]/25 bg-[#F1E9DC]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B140E]/90 via-[#1B140E]/40 to-transparent p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6CF98]">
                    {item.tag}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#FAF6F0] md:text-base">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 4-Step Craftsmanship Process */}
      <section id="collections" className="w-full bg-[#F1E9DC] px-6 py-20 md:px-14 lg:px-20 border-t border-[#b89b5e]/25">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8A6D3B]">
              Behind Every Piece
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#241C14] md:text-4xl">
              From Sketch to Signature Finish
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Concept & Sketch", desc: "Every ring and bridal necklace begins with hand-drawn proportions tailored for comfort and balanced presence." },
              { step: "02", title: "Wax Carving & Casting", desc: "Precision moulds shape crisp gallery edges, balanced metal weight, and intricate filigree detailing." },
              { step: "03", title: "Hand Stone Setting", desc: "Master artisans seat every solitaire, sapphire, and accent stone firmly by hand for lasting sparkle." },
              { step: "04", title: "Final Polish & QC", desc: "Multi-stage buffing and strict workshop checks ensure a mirror finish ready for retail or bridal wear." },
            ].map((item) => (
              <div
                key={item.step}
                className="luxury-hover rounded-2xl border border-[#b89b5e]/25 bg-[#FAF6F0] p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6D3B]">
                  Step {item.step}
                </p>
                <h3 className="mt-2 text-lg font-medium text-[#241C14]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#665643]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Workshop Stats Strip */}
      <section className="w-full bg-[#FAF6F0] px-6 py-16 md:px-14 lg:px-20 border-t border-[#b89b5e]/20">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 text-center md:grid-cols-4">
          {[
            { num: "500+", label: "Catalog Designs" },
            { num: "18K / 22K", label: "Premium Finishing" },
            { num: "Pan-India", label: "Wholesale Dispatch" },
            { num: "Direct", label: "Manufacturer Rates" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="luxury-hover stat-glow rounded-2xl border border-[#b89b5e]/20 bg-[#F1E9DC] p-6"
            >
              <p className="font-serif text-3xl font-semibold text-[#8A6D3B] md:text-4xl">
                {stat.num}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#665643]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Buyer Testimonials & FAQs */}
      <section id="collections" className="w-full bg-[#F1E9DC] px-6 py-20 md:px-14 lg:px-20 border-t border-[#b89b5e]/25">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8A6D3B]">
              Buyer Guide
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#241C14] md:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                q: "Do you accept custom bridal & showroom bulk orders?",
                a: "Yes. We manufacture custom designs, ring sizes, and stone combinations directly from our Indore workshop for both bridal clients and retail showrooms.",
              },
              {
                q: "Do you ship across India?",
                a: "Yes, we provide secure, cushioned pan-India dispatch with tracking for both individual orders and wholesale shipments.",
              },
              {
                q: "How should I care for my jewelry finish?",
                a: "Store pieces in an airtight soft pouch away from direct perfume, sprays, and moisture. Wipe gently with a dry microfibre cloth after wear.",
              },
              {
                q: "How can I request wholesale catalogue & pricing?",
                a: "DM us directly on Instagram (@manikjewelcreation) with the collection name or design photo to receive current manufacturer rates and MOQ details.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="luxury-hover rounded-2xl border border-[#b89b5e]/20 bg-[#FAF6F0] p-6"
              >
                <h3 className="text-base font-medium text-[#241C14]">
                  {faq.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#665643]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Rich Full-Width Luxury Footer */}
      <footer className="w-full bg-[#EAE0CF] px-6 pt-16 pb-10 md:px-14 lg:px-20 border-t border-[#b89b5e]/30 text-[#241C14]">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#8A6D3B]">
                Manik Jewel Creation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#665643]">
                Indore-based manufacturer of exclusive fine jewelry. Custom bridal sets, hand-set solitaires, and wholesale showroom supply across India.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8A6D3B]">
                Collections
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#665643]">
                <li>Bridal Heritage Sets</li>
                <li>Oval &amp; Halo Solitaires</li>
                <li>Men&apos;s Statement Bands</li>
                <li>Boutique Studs &amp; Drops</li>
                <li>Custom Sizing Orders</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8A6D3B]">
                Wholesale &amp; Care
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#665643]">
                <li>Direct Manufacturer Rates</li>
                <li>Hallmark-Grade QC</li>
                <li>Secure Pan-India Dispatch</li>
                <li>Showroom Bulk MOQ</li>
                <li>Polish &amp; Storage Care</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8A6D3B]">
                Connect With Us
              </h4>
              <p className="mt-4 text-sm text-[#665643]">
                Indore, Madhya Pradesh, India
              </p>
              <a
                href="https://instagram.com/manikjewelcreation"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center rounded-full border border-[#b89b5e] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#8A6D3B] transition hover:bg-[#8A6D3B] hover:text-[#FAF6F0]"
              >
                @manikjewelcreation
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#b89b5e]/15 pt-6 text-xs text-[#665643]/80 md:flex-row">
            <p>© 2026 Manik Jewel Creation. All rights reserved.</p>
            <p>Crafted for Retailers, Showrooms &amp; Bridal Buyers</p>
          </div>
        </div>
      </footer>
    </main>
  );
}





