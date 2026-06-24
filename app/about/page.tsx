const BOOKING_URL = "https://kiwi-beauty.book.app/book-now";
export default function AboutPage() {
  return (
    <>
      <section style={{ backgroundColor: "var(--blush)", padding: "80px 0 60px", borderBottom: "1px solid rgba(163,74,33,0.15)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", fontWeight: 400, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.75rem" }}>The People Behind the Clinic</p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.4rem, 5vw, 4rem)", fontWeight: 400, color: "var(--brown)" }}>Meet the Team</h1>
        </div>
      </section>
      <section style={{ backgroundColor: "var(--cream)", padding: "80px 0" }}>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
          <div style={{ aspectRatio: "3/4", overflow: "hidden", border: "1px solid rgba(163,74,33,0.2)" }}>
            <img src="https://static.wixstatic.com/media/4a612c_51fa08fb8ca042cdb10691814d4e7906~mv2.jpg" alt="Hayley Scullion" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ paddingTop: "1rem" }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 400, color: "var(--brown)", marginBottom: "0.3rem" }}>Hayley Scullion</h2>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "2rem" }}>Founder & Lead Therapist</p>
            <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.95rem", fontWeight: 300, lineHeight: 1.9, color: "var(--brown-mid)", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <p>Hayley is a fully qualified, insured and experienced beauty therapist specialising in advanced treatments including laser therapy, semi-permanent makeup, skin lesion removal and a wide range of facial and body treatments.</p>
              <p>With a passion for delivering exceptional results, Hayley has built Kiwi Beauty Clinic into one of Waterlooville most trusted clinics - recognised nationally as UK finalists in beauty excellence.</p>
              <p>Every client receives a personalised consultation to ensure their treatment plan is safe, effective and tailored to their individual needs and goals.</p>
            </div>
            <div style={{ marginTop: "2.5rem", padding: "20px 24px", backgroundColor: "var(--blush)", borderLeft: "3px solid var(--terracotta)" }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", fontStyle: "italic", color: "var(--brown)", lineHeight: 1.6 }}>"I want every client to leave feeling confident, cared-for, and delighted with their results."</p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.75rem", fontWeight: 400, color: "var(--terracotta)", marginTop: "0.5rem" }}>- Hayley Scullion</p>
            </div>
          </div>
        </div>
      </section>
      <section style={{ backgroundColor: "var(--terracotta)", padding: "70px 0", textAlign: "center" }}>
        <div className="max-w-xl mx-auto px-6">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.2rem", fontWeight: 400, color: "#fff", marginBottom: "1rem" }}>Come and meet us</h2>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "#fff", color: "var(--terracotta)", fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", padding: "14px 36px", textDecoration: "none", display: "inline-block" }}>Book Online</a>
        </div>
      </section>
    </>
  );
}
