"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const SERVICE_LINKS = [
  { name: "All Services & Process", href: "/services" },
  { name: "International Recruitment", href: "/services/international-recruitment" },
  { name: "Turnkey Solutions", href: "/services/turnkey-solutions" },
  { name: "Construction Recruitment", href: "/services/construction-recruitment" },
  { name: "Europe Staffing", href: "/services/europe-staffing" },
  { name: "Deputation Manpower", href: "/services/deputation-manpower" },
  { name: "National Recruitment", href: "/services/national-recruitment" },
];

const INDUSTRY_LINKS = [
  { name: "All Industries", href: "/industries" },
  { name: "Construction", href: "/industries/construction" },
  { name: "Facilities Management", href: "/industries/facilities-management" },
  { name: "Engineering", href: "/industries/engineering" },
  { name: "Security", href: "/industries/security" },
];

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const isExact = (href: string) => pathname === href;
  const isSection = (prefix: string) =>
    pathname === prefix || pathname.startsWith(`${prefix}/`);
  const desktopLinkClass = (active: boolean) =>
    `py-2 rounded-[4px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] focus-visible:ring-offset-2 ${
      active
        ? "text-[#185D33] underline decoration-2 underline-offset-8"
        : "text-[#1A1D1A] hover:text-[#185D33]"
    }`;
  const [mobileSection, setMobileSection] = useState<"services" | "industries" | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return () => {
      document.body.style.overflow = "";
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setMobileSection(null);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const closeMenu = () => {
    setMobileOpen(false);
    setMobileSection(null);
  };

  return (
    <>
      {/* Top utility strip (desktop only; scrolls away naturally while navbar stays sticky) */}
      <div
        id="site-topbar"
        className="hidden lg:block w-full bg-[#F7F5F0] border-b border-[#E2DDD3] text-xs text-[#4E544F] font-sans"
      >
        <div className="max-w-[1200px] mx-auto px-8 py-1.5 flex items-center justify-between">
          <span>Headquartered in Dubai since 2001 · Serving the Gulf &amp; Europe</span>
          <div className="flex items-center gap-4">
            <a
              href="tel:+97145808141"
              className="hover:text-[#185D33] transition-colors tabular-nums"
            >
              Dubai HQ: +971 4 580 8141
            </a>
            <span aria-hidden="true" className="text-[#E2DDD3]">|</span>
            <a
              href="https://wa.me/971559996543"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#185D33] transition-colors tabular-nums"
            >
              WhatsApp: +971 55 999 6543
            </a>
            <span aria-hidden="true" className="text-[#E2DDD3]">|</span>
            <a
              href="mailto:info@alzahrahr.com"
              className="hover:text-[#185D33] transition-colors"
            >
              info@alzahrahr.com
            </a>
          </div>
        </div>
      </div>

      <header
        id="site-navbar"
        className={`sticky top-0 z-40 w-full bg-white border-b border-[#E2DDD3] text-[#1A1D1A] font-sans transition-shadow duration-150 ${
          scrolled ? "shadow-[0_2px_10px_rgba(26,29,26,0.06)]" : ""
        }`}
      >

      {/* Main bar */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={closeMenu}
          className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] rounded-[4px]"
          aria-label="Al Zahra Human Resource Consultancy — Home"
        >
          <Image
            src="/Zahra Logo Header.png"
            alt="Al Zahra Human Resource Consultancy logo"
            width={1621}
            height={400}
            priority
            className="h-9 sm:h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm font-semibold">
          <Link href="/" className={desktopLinkClass(isExact("/"))}>
            Home
          </Link>
          <Link href="/about" className={desktopLinkClass(isExact("/about"))}>
            About
          </Link>

          <div className="relative group">
            <Link
              href="/services"
              className={`inline-flex items-center gap-1 ${desktopLinkClass(isSection("/services"))}`}
            >
              <span>Services</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity duration-150 absolute top-full start-0 pt-2 w-64 z-50">
              <div className="bg-white border border-[#E2DDD3] rounded-[8px] p-2 shadow-[0_8px_20px_rgba(26,29,26,0.08)]">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-3 py-2 text-sm font-medium rounded-[4px] transition-colors ${
                      isExact(item.href)
                        ? "bg-[#EFF4F0] text-[#185D33] font-semibold"
                        : "text-[#1A1D1A] hover:bg-[#F7F5F0] hover:text-[#185D33]"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative group">
            <Link
              href="/industries"
              className={`inline-flex items-center gap-1 ${desktopLinkClass(isSection("/industries"))}`}
            >
              <span>Industries</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity duration-150 absolute top-full start-0 pt-2 w-56 z-50">
              <div className="bg-white border border-[#E2DDD3] rounded-[8px] p-2 shadow-[0_8px_20px_rgba(26,29,26,0.08)]">
                {INDUSTRY_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-3 py-2 text-sm font-medium rounded-[4px] transition-colors ${
                      isExact(item.href)
                        ? "bg-[#EFF4F0] text-[#185D33] font-semibold"
                        : "text-[#1A1D1A] hover:bg-[#F7F5F0] hover:text-[#185D33]"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/our-clients" className={desktopLinkClass(isExact("/our-clients"))}>
            Clients
          </Link>
          <Link href="/where-we-source-serve" className={desktopLinkClass(isExact("/where-we-source-serve"))}>
            Network
          </Link>
          <Link href="/careers" className={desktopLinkClass(isExact("/careers"))}>
            Careers
          </Link>
          <Link href="/partner" className={desktopLinkClass(isExact("/partner"))}>
            Partner
          </Link>
        </nav>

        {/* Desktop CTA + Mobile CTA & Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/contact"
            onClick={closeMenu}
            className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[44px] px-3 sm:px-5 py-2 rounded-[4px] bg-[#185D33] text-white text-xs sm:text-sm font-semibold hover:bg-[#114425] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33] focus-visible:ring-offset-2"
          >
            Request Manpower
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#E2DDD3] text-[#1A1D1A] hover:border-[#185D33] hover:text-[#185D33] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185D33]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 bg-[#F7F5F0] border-t border-[#E2DDD3] overflow-y-auto px-4 py-6 z-40"
        >
          <div className="flex flex-col divide-y divide-[#E2DDD3] bg-white border border-[#E2DDD3] rounded-[8px]">
            <Link href="/" onClick={closeMenu} className="px-4 py-3.5 font-semibold text-[#1A1D1A]">
              Home
            </Link>
            <Link href="/about" onClick={closeMenu} className="px-4 py-3.5 font-semibold text-[#1A1D1A]">
              About
            </Link>

            <div>
              <button
                type="button"
                aria-expanded={mobileSection === "services"}
                onClick={() => setMobileSection(mobileSection === "services" ? null : "services")}
                className="w-full px-4 py-3.5 flex items-center justify-between font-semibold text-[#1A1D1A]"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSection === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "services" && (
                <div className="bg-[#F7F5F0] px-4 py-2 space-y-1 border-t border-[#E2DDD3]">
                  {SERVICE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className="block py-2 text-sm font-medium text-[#4E544F] hover:text-[#185D33]"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                aria-expanded={mobileSection === "industries"}
                onClick={() => setMobileSection(mobileSection === "industries" ? null : "industries")}
                className="w-full px-4 py-3.5 flex items-center justify-between font-semibold text-[#1A1D1A]"
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSection === "industries" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "industries" && (
                <div className="bg-[#F7F5F0] px-4 py-2 space-y-1 border-t border-[#E2DDD3]">
                  {INDUSTRY_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className="block py-2 text-sm font-medium text-[#4E544F] hover:text-[#185D33]"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/our-clients" onClick={closeMenu} className="px-4 py-3.5 font-semibold text-[#1A1D1A]">
              Our Clients &amp; Partners
            </Link>
            <Link href="/where-we-source-serve" onClick={closeMenu} className="px-4 py-3.5 font-semibold text-[#1A1D1A]">
              Where We Source &amp; Serve
            </Link>
            <Link href="/careers" onClick={closeMenu} className="px-4 py-3.5 font-semibold text-[#1A1D1A]">
              Careers
            </Link>
            <Link href="/partner" onClick={closeMenu} className="px-4 py-3.5 font-semibold text-[#1A1D1A]">
              Partner
            </Link>
            <Link href="/contact" onClick={closeMenu} className="px-4 py-3.5 font-semibold text-[#185D33]">
              Contact (Request Manpower)
            </Link>
          </div>
        </nav>
      )}
    </header>
    </>
  );
}
