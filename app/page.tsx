import Link from "next/link";
const BOOKING_URL = "https://kiwi-beauty.book.app/book-now";
const services = [
  { icon: "*", title: "Laser Treatments", desc: "Hair removal, pigmentation, tattoo removal, vein & redness reduction." },
  { icon: "*", title: "Facial Treatments", desc: "Microneedling, chemical peels, carbon facials, dermaplaning & RF facials." },
  { icon: "*", title: "Semi-Permanent Makeup", desc: "Microblading, powder brows, ombre brows & permanent eyeliners." },
  { icon: "*", title: "Eyes & Brows", desc: "Lash lift & tint, brow lamination, henna brows & lash/brow tinting." },
  { icon: "*", title: "Massage", desc: "Deep tissue, hot stone & relaxation massage tailored to you." },
  { icon: "*", title: "Skin Lesion Removal", desc: "Safe removal of moles, warts, skin tags, verrucas & xanthelasma." },
];
export default function Home() {
  return (
    <>
      <section style={{ backgroundColor: "var(--blush)", minHeight: "92vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, width: "4px", height: "100%", backgroundColor: "var(--terracotta)" }} />
        <div className="max-w-6xl mx-auto px-8 md:px-16 grid md:grid-cols-2 gap-12 items-center w-full py-20">
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", fontWeight: 400, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "1.5rem" }}>Advanced Beauty Clinic - Waterlooville</p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.1, color: "var(--brown)", marginBottom: "1.8rem" }}>
              Beauty that<br /><em style={{ fontStyle: "italic", color: "var(--terracotta)" }}>elevates</em><br />you.
            </h1>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "1rem", fontWeight: 300, lineHeight: 1.8, color: "var(--brown-mid)", maxWidth: "420px", marginBottom: "2.5rem" }}>Expert treatments delivered with precision and care by Hayley Scullion and the Kiwi Beauty team.</p>
            <div className="flex flex-wrap gap-4">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "var(--terracotta)", color: "#fff", fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", fontWeight: 400, letterSpacing: "0.16em", textTransform: "uppercase", padding: "14px 32px", textDecoration: "none", display: "inline-block" }}>Book a Treatment</a>
              <Link href="/services" style={{ border: "1px solid var(--brown)", color: "var(--brown)", fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", fontWeight: 400, letterSpacing: "0.16em", textTransform: "uppercase", padding: "14px 32px", textDecoration: "none", display: "inline-block" }}>View Treatments</Link>
            </div>
          </div>
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <div style={{ width: "100%", maxWidth: "440px", aspectRatio: "3/4", backgroundColor: "var(--cream)", border: "1px solid rgba(163,74,33,0.2)", position: "relative", overflow: "hidden" }}>
              <img src="https://static.wixstatic.com/media/4a612c_51fa08fb8ca042cdb10691814d4e7906~mv2.jpg" alt="Hayley Scullion" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>
      <section style={{ backgroundColor: "var(--brown)", color: "var(--cream)", padding: "24px 0" }}>
        <div className="max-w-6xl mx-auto px-6 text-center" style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.75rem", fontWeight: 300, letterSpacing: "0.2em", textTransform: "uppercase" }}>
          * UK Finalists &nbsp; * &nbsp; Award-Winning Clinic &nbsp; * &nbsp; Advanced Laser Specialists *
        </div>
      </section>
      <section style={{ backgroundColor: "var(--cream)", padding: "90px 0" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", fontWeight: 400, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.75rem" }}>Our Services</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "var(--brown)" }}>Treatments We Offer</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: "rgba(163,74,33,0.15)" }}>
            {services.map((s) => (
              <div key={s.title} style={{ backgroundColor: "var(--cream)", padding: "40px 36px" }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 400, color: "var(--brown)", marginBottom: "0.6rem" }}>{s.title}</h3>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.85rem", fontWeight: 300, lineHeight: 1.8, color: "var(--brown-mid)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" style={{ color: "var(--terracotta)", fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", fontWeight: 400, letterSpacing: "0.16em", textTransform: "uppercase", textDecoration: "none", borderBottom: "1px solid var(--terracotta)", paddingBottom: "2px" }}>View All Treatments</Link>
          </div>
        </div>
      </section>
      <section style={{ backgroundColor: "var(--blush)", padding: "90px 0" }}>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div style={{ aspectRatio: "4/3", backgroundColor: "var(--cream)", border: "1px solid rgba(163,74,33,0.2)", overflow: "hidden" }}>
            <img src="https://static.wixstatic.com/media/4a612c_630316f5313c49bf9fa479d1d22545fb~mv2.jpeg" alt="Kiwi Beauty Clinic" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", fontWeight: 400, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.75rem" }}>About Us</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 400, color: "var(--brown)", marginBottom: "1.2rem", lineHeight: 1.2 }}>Precision, care & expertise</h2>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.95rem", fontWeight: 300, lineHeight: 1.9, color: "var(--brown-mid)", marginBottom: "2rem" }}>Hayley Scullion is a fully qualified and insured beauty specialist with years of experience delivering advanced treatments from her clinic in Waterlooville.</p>
            <Link href="/about" style={{ color: "var(--terracotta)", fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", fontWeight: 400, letterSpacing: "0.16em", textTransform: "uppercase", textDecoration: "none", borderBottom: "1px solid var(--terracotta)", paddingBottom: "2px" }}>Meet the Team</Link>
          </div>
        </div>
      </section>
      <section style={{ backgroundColor: "var(--terracotta)", padding: "80px 0", textAlign: "center" }}>
        <div className="max-w-2xl mx-auto px-6">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "#fff", marginBottom: "1rem" }}>Ready to book your treatment?</h2>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.95rem", fontWeight: 300, color: "rgba(255,255,255,0.85)", marginBottom: "2.5rem" }}>Book online in minutes - choose your treatment, pick a time, and we will take care of the rest.</p>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "#fff", color: "var(--terracotta)", fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", padding: "16px 40px", textDecoration: "none", display: "inline-block" }}>Book Online Now</a>
        </div>
      </section>
    </>
  );
}
