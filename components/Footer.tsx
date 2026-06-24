import Link from "next/link";
const BOOKING_URL = "https://kiwi-beauty.book.app/book-now";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--brown)", color: "var(--cream)" }} className="mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 400, marginBottom: "0.75rem", color: "var(--blush)" }}>Kiwi Beauty Clinic</h3>
          <p style={{ fontSize: "0.85rem", lineHeight: 1.8, opacity: 0.8 }}>8 Upper Bere Wood<br />Waterlooville<br />PO7 7HX</p>
          <a href="tel:+447515021596" style={{ fontSize: "0.85rem", opacity: 0.8, display: "block", marginTop: "0.5rem" }}>07515 021596</a>
        </div>
        <div>
          <h4 style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", fontWeight: 400, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "1rem", color: "var(--blush)" }}>Opening Hours</h4>
          <ul style={{ fontSize: "0.82rem", lineHeight: 2, opacity: 0.8, listStyle: "none", padding: 0 }}>
            <li>Monday - Friday &nbsp; 9am - 7pm</li>
            <li>Saturday &nbsp; 9am - 5pm</li>
            <li>Sunday &nbsp; By appointment</li>
          </ul>
        </div>
        <div>
          <h4 style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", fontWeight: 400, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "1rem", color: "var(--blush)" }}>Quick Links</h4>
          <ul style={{ fontSize: "0.82rem", lineHeight: 2.2, listStyle: "none", padding: 0 }}>
            {[{href:"/services",label:"Treatments"},{href:"/pricelist",label:"Price List"},{href:"/about",label:"Meet the Team"},{href:"/contact",label:"Contact"}].map((l) => (
              <li key={l.href}><Link href={l.href} style={{ opacity: 0.8, textDecoration: "none", color: "inherit" }}>{l.label}</Link></li>
            ))}
            <li><a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--blush)", textDecoration: "none" }}>Book Online</a></li>
          </ul>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: "0.72rem", opacity: 0.5 }} className="max-w-6xl mx-auto px-6 py-4 text-center">
        &copy; {new Date().getFullYear()} Kiwi Beauty Clinic. All rights reserved.
      </div>
    </footer>
  );
}
