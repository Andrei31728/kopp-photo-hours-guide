import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { business, navigation } from "@/lib/kopp";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = useRouterState({ select: (state) => state.location.pathname === "/" });
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <header
        className={`site-header ${isHome && !scrolled && !open ? "site-header-overlay" : ""}`}
      >
        <Link to="/" className="wordmark" aria-label="KOPP home" onClick={() => setOpen(false)}>
          KOPP<span>SPECIALTY COFFEE</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link className="nav-link" key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="location-label">
          <span className="location-dot" />
          BUCHAREST — COTROCENI
          <ArrowUpRight size={14} />
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </header>
      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <span className="eyebrow">BUCHAREST — COTROCENI</span>
        </nav>
      )}
    </>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <span>GOOD COFFEE. SLOWER MOMENTS.</span>
        <div className="footer-links">
          <a href={business.instagram} target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
          <Link to="/find-us">Location ↗</Link>
          <a href={`mailto:${business.email}`}>Contact ↗</a>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        KOPP
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} KOPP Specialty Coffee</span>
        <span>COTROCENI, BUCHAREST · ROMANIA</span>
      </div>
      <nav aria-label="Footer navigation" className="footer-links mt-7 justify-center text-[10px]">
        {navigation.map((item) => (
          <Link key={item.to} to={item.to}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="signature">
        <strong>NOMA</strong>
        <span>crafted with intention.</span>
      </div>
    </footer>
  );
}
