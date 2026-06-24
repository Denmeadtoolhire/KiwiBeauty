const BOOKING_URL = "https://kiwi-beauty.book.app/book-now";
export default function ContactPage() {
  return (
    <>
      <section style={{ backgroundColor: "var(--blush)", padding: "80px 0 60px", borderBottom: "1px solid rgba(163,74,33,0.15)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", fontWeight: 400, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.75rem" }}>Get in Touch</p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.4rem, 5vw, 4rem)", fontWeight: 400, color: "var(--brown)" }}>Contact Us</h1>
        </div>
      </section>
      <section style={{ backgroundColor: "var(--cream)", padding: "80px 0" }}>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 400, color: "var(--brown)", marginBottom: "2rem" }}>Find Us</h2>
            <div className="flex flex-col gap-8">
              <div>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.65rem", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.5rem" }}>Address</p>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.95rem", fontWeight: 300, lineHeight: 1.8, color: "var(--brown)" }}>8 Upper Bere Wood<br />Waterlooville<br />PO7 7HX</p>
              </div>
              <div>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.65rem", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.5rem" }}>Phone</p>
                <a href="tel:+447515021596" style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.95rem", fontWeight: 300, color: "var(--brown)", textDecoration: "none" }}>07515 021596</a>
              </div>
              <div>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.65rem", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.5rem" }}>Opening Hours</p>
                <table style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.88rem", fontWeight: 300, color: "var(--brown)", borderCollapse: "collapse" }}>
                  <tbody>
                    <tr><td style={{ paddingRight: "2rem", paddingBottom: "0.4rem", opacity: 0.7 }}>Monday - Friday</td><td>9:00am - 7:00pm</td></tr>
                    <tr><td style={{ paddingRight: "2rem", paddingBottom: "0.4rem", opacity: 0.7 }}>Saturday</td><td>9:00am - 5:00pm</td></tr>
                    <tr><td style={{ paddingRight: "2rem", opacity: 0.7 }}>Sunday</td><td>By appointment</td></tr>
                  </tbody>
                </table>
              </div>
              <div>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.65rem", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.75rem" }}>Online Booking</p>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "var(--terracotta)", color: "#fff", fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", fontWeight: 400, letterSpacing: "0.14em", textTransform: "uppercase", padding: "12px 28px", textDecoration: "none", display: "inline-block" }}>Book a Treatment</a>
              </div>
            </div>
          </div>
          <div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 400, color: "var(--brown)", marginBottom: "2rem" }}>Location</h2>
            <div style={{ width: "100%", aspectRatio: "4/3", border: "1px solid rgba(163,74,33,0.2)", overflow: "hidden" }}>
              <iframe title="Kiwi Beauty Clinic location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2502.1!2d-1.0350!3d50.8850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s8+Upper+Bere+Wood%2C+Waterlooville+PO7+7HX!5e0!3m2!1sen!2suk!4v0" width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", fontWeight: 300, color: "var(--brown-mid)", marginTop: "0.75rem", lineHeight: 1.7 }}>Home clinic in Waterlooville. Free street parking available nearby.</p>
          </div>
        </div>
      </section>
    </>
  );
}
