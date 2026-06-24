import Link from "next/link";
const BOOKING_URL = "https://kiwi-beauty.book.app/book-now";
const categories = [
  { name: "Laser Treatments", treatments: [
    { name: "Laser Hair Reduction", desc: "Permanent hair reduction on face and body using advanced laser technology." },
    { name: "Pigmentation Removal", desc: "Target sun spots, age spots and uneven skin tone." },
    { name: "Laser Tattoo Removal", desc: "Safe and effective removal of unwanted tattoos." },
    { name: "Spider Vein Removal", desc: "Reduce or eliminate thread veins and spider veins." },
    { name: "Laser Redness Reduction", desc: "Treat diffuse redness, rosacea and facial flushing." },
    { name: "Laser Lipolysis", desc: "Non-surgical fat reduction treatment." },
  ]},
  { name: "Facial Treatments", treatments: [
    { name: "Microneedling", desc: "Stimulate collagen production for tighter, smoother skin." },
    { name: "Chemical Peels", desc: "Resurface and rejuvenate your complexion." },
    { name: "Carbon Peel Facial", desc: "Hollywood peel - deep clean, refine pores and brighten skin." },
    { name: "Dermaplaning", desc: "Remove dead skin and fine vellus hair for a flawless finish." },
    { name: "Radio Frequency Facial", desc: "Non-invasive skin tightening and contouring." },
    { name: "Bespoke Facials", desc: "Tailored facials to target your specific skin concerns." },
  ]},
  { name: "Semi-Permanent Makeup", treatments: [
    { name: "Microblading", desc: "Crisp, natural-looking hair strokes for fuller brows." },
    { name: "Powder / Ombre Brows", desc: "Soft filled brow look with a powdered finish." },
    { name: "Permanent Eyeliner", desc: "Define your eyes with long-lasting liner." },
    { name: "Semi-Permanent Makeup Removal", desc: "Safe removal of unwanted semi-permanent makeup." },
  ]},
  { name: "Eyes & Brows", treatments: [
    { name: "Lash Lift & Tint", desc: "Lifted, darkened lashes without extensions." },
    { name: "Brow Lamination", desc: "Brushed-up, groomed brows that last 6-8 weeks." },
    { name: "Henna Brows", desc: "Natural tinting with up to 6 weeks stain on skin." },
    { name: "Lash & Brow Tinting", desc: "Darken and define with professional tints." },
  ]},
  { name: "Waxing", treatments: [
    { name: "Body Waxing", desc: "Smooth skin from brow to toe - all areas covered." },
    { name: "Intimate Waxing", desc: "Carried out with care and professionalism." },
  ]},
  { name: "Massage", treatments: [
    { name: "Deep Tissue Massage", desc: "Targets deeper muscle layers to relieve tension and pain." },
    { name: "Hot Stone Massage", desc: "Warm basalt stones melt tension and restore balance." },
  ]},
  { name: "Skin Lesion Removal", treatments: [
    { name: "Mole Removal", desc: "" },
    { name: "Wart & Verruca Removal", desc: "" },
    { name: "Skin Tag Removal", desc: "" },
    { name: "Xanthelasma Removal", desc: "" },
    { name: "Fungal Nail Treatment", desc: "" },
  ]},
  { name: "Other Treatments", treatments: [
    { name: "Plasma Fibroblast Skin Tightening", desc: "Non-surgical skin tightening around eyes, face and body." },
    { name: "Electrolysis Hair Removal", desc: "Permanent hair removal suitable for all hair and skin types." },
    { name: "Stretch Marks & Scarring", desc: "Reduce the appearance of stretch marks and scars." },
    { name: "Transgender Hair Removal", desc: "Specialist laser and electrolysis packages." },
    { name: "Gel Nails Mani & Pedi", desc: "Long-lasting gel colour on hands and feet." },
  ]},
];
export default function ServicesPage() {
  return (
    <>
      <section style={{ backgroundColor: "var(--blush)", padding: "80px 0 60px", borderBottom: "1px solid rgba(163,74,33,0.15)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", fontWeight: 400, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.75rem" }}>Kiwi Beauty Clinic</p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.4rem, 5vw, 4rem)", fontWeight: 400, color: "var(--brown)", marginBottom: "1rem" }}>Our Treatments</h1>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "1rem", fontWeight: 300, lineHeight: 1.8, color: "var(--brown-mid)", maxWidth: "560px" }}>From advanced laser therapy to relaxing massage - explore the full range of treatments available at Kiwi Beauty Clinic.</p>
        </div>
      </section>
      <section style={{ backgroundColor: "var(--cream)", padding: "70px 0" }}>
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-16">
          {categories.map((cat) => (
            <div key={cat.name}>
              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.5rem" }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 400, color: "var(--brown)", whiteSpace: "nowrap" }}>{cat.name}</h2>
                <div style={{ flexGrow: 1, height: "1px", backgroundColor: "rgba(163,74,33,0.2)" }} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.treatments.map((t) => (
                  <div key={t.name} style={{ padding: "24px 28px", border: "1px solid rgba(163,74,33,0.15)", backgroundColor: "var(--cream)" }}>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", fontWeight: 400, color: "var(--brown)", marginBottom: t.desc ? "0.4rem" : 0 }}>{t.name}</h3>
                    {t.desc && <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.82rem", fontWeight: 300, lineHeight: 1.7, color: "var(--brown-mid)" }}>{t.desc}</p>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section style={{ backgroundColor: "var(--terracotta)", padding: "70px 0", textAlign: "center" }}>
        <div className="max-w-xl mx-auto px-6">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.4rem", fontWeight: 400, color: "#fff", marginBottom: "1rem" }}>Ready to book?</h2>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "#fff", color: "var(--terracotta)", fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", padding: "14px 36px", textDecoration: "none", display: "inline-block" }}>Book Online</a>
        </div>
      </section>
    </>
  );
}
