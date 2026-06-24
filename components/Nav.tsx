"use client";
import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Meet the Team" },
  { href: "/services", label: "Treatments" },
  { href: "/pricelist", label: "Price List" },
  { href: "/contact", label: "Contact" },
];
const BOOKING_URL = "https://kiwi-beauty.book.app/book-now";

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header style={{ backgroundColor: "var(--blush)" }} className="sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex flex-col leading-none">
          <span style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--brown)", fontSize: "1.5rem", fontWeight: 400, letterSpacing: "0.04em" }}>Kiwi Beauty Clinic</span>
          <span style={{ fontFamily: "'Jost', sans-serif", color: "var(--terracotta)", fontSize: "0.65rem", fontWeight: 300, letterSpacing: "0.2em", textTransform: "uppercase" }}>Waterlooville</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} style={{ fontFamily: "'Jost', sans-serif", color: "var(--brown)", fontSize: "0.8rem", fontWeight: 400, letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none" }} className="hover:text-[var(--terracotta)] transition-colors">{l.label}</Link>
          ))}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "var(--terracotta)", color: "#fff", fontFamily: "'Jost', sans-serif", fontSize: "0.75rem", fontWeight: 400, letterSpacing: "0.14em", textTransform: "uppercase", padding: "10px 22px", textDecoration: "none" }}>Book Now</a>
        </nav>
        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span style={{ backgroundColor: "var(--brown)" }} className={`block w-6 h-0.5 transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span style={{ backgroundColor: "var(--brown)" }} className={`block w-6 h-0.5 transition-all ${open ? "opacity-0" : ""}`} />
          <span style={{ backgroundColor: "var(--brown)" }} className={`block w-6 h-0.5 transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>
      {open && (
        <div style={{ backgroundColor: "var(--blush)", borderTop: "1px solid var(--terracotta)" }} className="md:hidden px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ fontFamily: "'Jost', sans-serif", color: "var(--brown)", fontSize: "0.85rem", fontWeight: 400, letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none" }}>{l.label}</Link>
          ))}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "var(--terracotta)", color: "#fff", fontFamily: "'Jost', sans-serif", fontSize: "0.75rem", fontWeight: 400, letterSpacing: "0.14em", textTransform: "uppercase", padding: "12px 22px", textAlign: "center", textDecoration: "none" }}>Book Now</a>
        </div>
      )}
    </header>
  );
}
