const BOOKING_URL = "https://kiwi-beauty.book.app/book-now";
const priceGroups = [
  { category: "Eyes & Brows", items: [
    { name: "Lash Lift & Tint", price: "55" },
    { name: "Brow Lamination", price: "45" },
    { name: "Brow Lamination & Tint", price: "55" },
    { name: "Henna Brows", price: "35" },
    { name: "Lash Tint", price: "15" },
    { name: "Brow Tint", price: "10" },
    { name: "Brow Shape (wax)", price: "12" },
    { name: "Brow Shape & Tint", price: "20" },
  ]},
  { category: "Waxing", items: [
    { name: "Lip or Chin", price: "10" },
    { name: "Half Leg", price: "22" },
    { name: "Full Leg", price: "35" },
    { name: "Underarm", price: "15" },
    { name: "Bikini Line", price: "20" },
    { name: "Hollywood / Brazilian", price: "35" },
    { name: "Full Arm", price: "28" },
  ]},
  { category: "Facial Treatments", items: [
    { name: "Dermaplaning", price: "60" },
    { name: "Carbon Peel Facial", price: "80" },
    { name: "Chemical Peel", price: "70" },
    { name: "Microneedling (face)", price: "120" },
    { name: "Radio Frequency Facial", price: "75" },
  ]},
  { category: "Semi-Permanent Makeup", items: [
    { name: "Microblading (incl. top-up)", price: "280" },
    { name: "Powder / Ombre Brows (incl. top-up)", price: "280" },
    { name: "Permanent Eyeliner (per eye)", price: "150" },
    { name: "Colour Boost (12-18 months)", price: "120" },
    { name: "Removal (per session)", price: "80" },
  ]},
  { category: "Massage", items: [
    { name: "Deep Tissue (30 min)", price: "40" },
    { name: "Deep Tissue (60 min)", price: "60" },
    { name: "Hot Stone (60 min)", price: "65" },
  ]},
  { category: "Laser Treatments", items: [
    { name: "Laser Hair Removal - consultation", price: "Free" },
    { name: "Laser Hair Removal - small area", price: "From 40" },
    { name: "Laser Hair Removal - medium area", price: "From 70" },
    { name: "Laser Hair Removal - large area", price: "From 100" },
    { name: "Pigmentation Removal", price: "From 60" },
    { name: "Spider Vein Removal", price: "From 60" },
    { name: "Tattoo Removal (per session)", price: "From 60" },
    { name: "Redness Reduction", price: "From 60" },
  ]},
  { category: "Skin Lesion Removal", items: [
    { name: "Skin Tag (1-3)", price: "60" },
    { name: "Skin Tag (additional, each)", price: "10" },
    { name: "Mole Removal (per mole)", price: "80" },
    { name: "Wart / Verruca", price: "60" },
    { name: "Xanthelasma", price: "80" },
  ]},
  { category: "Gel Nails", items: [
    { name: "Gel Manicure", price: "35" },
    { name: "Gel Pedicure", price: "40" },
    { name: "Gel Mani & Pedi", price: "65" },
    { name: "Gel Removal (with new treatment)", price: "Free" },
    { name: "Gel Removal (only)", price: "10" },
  ]},
];
export default function PriceListPage() {
  return (
    <>
      <section style={{ backgroundColor: "var(--blush)", padding: "80px 0 60px", borderBottom: "1px solid rgba(163,74,33,0.15)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.7rem", fontWeight: 400, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--terracotta)", marginBottom: "0.75rem" }}>Kiwi Beauty Clinic</p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.4rem, 5vw, 4rem)", fontWeight: 400, color: "var(--brown)", marginBottom: "1rem" }}>Price List</h1>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.9rem", fontWeight: 300, lineHeight: 1.8, color: "var(--brown-mid)", maxWidth: "520px" }}>Prices are a guide - some treatments are priced at consultation. Laser pricing is per session; packages available.</p>
        </div>
      </section>
      <section style={{ backgroundColor: "var(--cream)", padding: "70px 0" }}>
        <div className="max-w-5xl mx-auto px-6 flex flex-col gap-14">
          {priceGroups.map((group) => (
            <div key={group.category}>
              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1rem" }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 400, color: "var(--brown)", whiteSpace: "nowrap" }}>{group.category}</h2>
                <div style={{ flexGrow: 1, height: "1px", backgroundColor: "rgba(163,74,33,0.2)" }} />
              </div>
              <div style={{ borderTop: "1px solid rgba(163,74,33,0.15)" }}>
                {group.items.map((item, i) => (
                  <div key={item.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 0", borderBottom: "1px solid rgba(163,74,33,0.1)", backgroundColor: i % 2 === 0 ? "transparent" : "rgba(242,229,228,0.3)" }}>
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.9rem", fontWeight: 300, color: "var(--brown)", paddingLeft: "4px" }}>{item.name}</span>
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", fontWeight: 400, color: "var(--terracotta)", paddingRight: "4px" }}>{item.price.startsWith("F") ? item.price : `£${item.price}`}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-5xl mx-auto px-6 mt-10 text-center" style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", fontWeight: 300, color: "var(--brown-mid)", lineHeight: 1.8 }}>Prices correct at time of publication. Please contact us to confirm current pricing before booking.</div>
      </section>
      <section style={{ backgroundColor: "var(--terracotta)", padding: "70px 0", textAlign: "center" }}>
        <div className="max-w-xl mx-auto px-6">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.2rem", fontWeight: 400, color: "#fff", marginBottom: "1rem" }}>Ready to book?</h2>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "#fff", color: "var(--terracotta)", fontFamily: "'Jost', sans-serif", fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", padding: "14px 36px", textDecoration: "none", display: "inline-block" }}>Book Online</a>
        </div>
      </section>
    </>
  );
}
