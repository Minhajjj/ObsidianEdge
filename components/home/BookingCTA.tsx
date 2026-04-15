"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

export default function BookingCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".cta-left", { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } });
      gsap.fromTo(".cta-right", { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-obsidian py-24 px-6 md:px-12 border-t border-b border-black">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden pb-8 md:pb-0">
        
        {/* Decorative Divider */}
        <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-[300px] bg-teal transform -rotate-45 opacity-50 pointer-events-none" />

        {/* Left Side */}
        <div className="cta-left flex-1 w-full md:pr-12 text-center md:text-left">
          <h2 className="font-heading font-bold text-white text-[40px] md:text-[52px] leading-[1.1] tracking-tight mb-4">
            Ready for Your<br />Next Look?
          </h2>
          <p className="font-body font-light text-slate-300 text-[16px]">
            Walk-in or book ahead — we're ready.
          </p>
        </div>

        {/* Right Side */}
        <div className="cta-right flex-1 w-full flex md:justify-end justify-center z-10 block">
          <Link 
            href="/booking"
            className="group relative flex items-center justify-center w-full max-w-[280px] md:w-[240px] h-[64px] bg-teal text-obsidian overflow-hidden transition-colors"
          >
            {/* Background Invert on Hover */}
            <div className="absolute inset-0 bg-obsidian border border-teal origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 z-0" />
            
            <span className="relative z-10 font-heading font-semibold text-[18px] group-hover:text-teal transition-colors duration-300 flex items-center">
              Book Now
              <span className="ml-2 transform group-hover:translate-x-2 transition-transform duration-300">→</span>
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
