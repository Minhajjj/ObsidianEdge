"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiMenu4Line, RiCloseLine } from "react-icons/ri";
import gsap from "gsap";
import { cn } from "@/lib/utils";

const LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Booking", href: "/booking" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen && overlayRef.current) {
      gsap.to(overlayRef.current, {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.5,
        ease: "power3.inOut"
      });
      gsap.fromTo(
        linksRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, delay: 0.3, ease: "power2.out" }
      );
    } else if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        clipPath: "inset(0 0% 100% 0)",
        duration: 0.5,
        ease: "power3.inOut"
      });
    }
  }, [mobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 w-full z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/90 backdrop-blur-sm border-b border-black/[0.08] shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
            : "bg-white border-b border-mist"
        )}
      >
        <div className="max-w-screen-2xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 font-heading font-semibold text-lg text-obsidian tracking-tight">
            <span>OBSIDIAN</span>
            <span className="text-teal font-light mx-[2px]">|</span>
            <span>EDGE</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
            {LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative font-body text-[13px] uppercase tracking-widest py-2 transition-colors",
                    isActive ? "text-obsidian font-medium" : "text-slate hover:text-obsidian group"
                  )}
                >
                  {link.name}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 w-full h-[2px] bg-teal origin-left transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/booking"
              className="hidden md:inline-flex items-center justify-center bg-teal text-obsidian font-body font-medium text-[12px] uppercase tracking-wider px-6 h-10 transition-colors duration-200 hover:bg-obsidian hover:text-teal"
            >
              Book Now
            </Link>
            <button
              className="md:hidden text-obsidian p-2"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Menu"
            >
              <RiMenu4Line size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[60] bg-obsidian flex flex-col items-center justify-center"
        style={{ clipPath: "inset(0 0% 100% 0)" }}
      >
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="absolute top-6 right-6 text-teal p-2"
          aria-label="Close Menu"
        >
          <RiCloseLine size={32} />
        </button>
        <div className="flex flex-col items-center gap-8">
          {LINKS.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              ref={(el) => { linksRef.current[i] = el; }}
              className="group relative text-white font-heading text-[64px] tracking-tight hover:text-mist transition-colors"
            >
              {link.name}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-teal scale-x-0 origin-center transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
