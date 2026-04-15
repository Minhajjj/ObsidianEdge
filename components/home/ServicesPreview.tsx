"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { RiArrowRightUpLine } from "react-icons/ri";
import gsap from "gsap";

const SERVICES = [
  { num: "01", name: "Precision Cuts", desc: "Architectural line work and tailoring." },
  { num: "02", name: "Color Theory", desc: "Formulated palettes for the bold." },
  { num: "03", name: "Skin Care", desc: "Clinical grade aesthetic treatments." },
  { num: "04", name: "Nail Design", desc: "Minimalist geometry and structure." },
];

export default function ServicesPreview() {
  const rowsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    // Reveal rows on scroll inward
    const ctx = gsap.context(() => {
      gsap.from(rowsRef.current, {
        opacity: 0,
        x: 40,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: rowsRef.current[0],
          start: "top 85%",
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full bg-mist py-24 px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row gap-12 md:gap-0">
        
        {/* Left Column Fixed (Sticky on desktop to allow scrolling alongside rows) */}
        <div className="w-full md:w-[320px] shrink-0 md:sticky md:top-32 self-start mb-8 md:mb-0">
          <h2 className="font-heading font-bold text-obsidian text-[56px] md:text-[72px] leading-[1] mb-6 tracking-tight">
            What<br />We<br />Do
          </h2>
          <p className="font-body font-light text-slate text-[14px] leading-relaxed mb-8 max-w-[240px]">
            Focused on the style, deliberate in the execution. World-class grooming and beauty.
          </p>
          <Link 
            href="/services" 
            className="inline-flex items-center text-teal font-body font-semibold text-[12px] uppercase tracking-widest group"
          >
            View All Services
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2">→</span>
          </Link>
        </div>

        {/* Right Area Rows */}
        <div className="flex-1 flex flex-col border-t border-obsidian/20">
          {SERVICES.map((service, i) => (
            <Link
              key={i}
              href={`/services`}
              ref={(el) => { rowsRef.current[i] = el; }}
              className="group relative flex items-center justify-between h-24 md:h-[100px] border-b border-obsidian/20 overflow-hidden px-4 md:px-8 transition-colors"
            >
              {/* Hover Background Sweep */}
              <div className="absolute inset-0 bg-obsidian origin-left scale-x-0 transition-transform duration-400 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-x-100 z-0" />
              
              <div className="relative z-10 flex items-center gap-6 md:gap-12 w-full">
                <span className="font-display text-[40px] md:text-[48px] text-slate group-hover:text-mist transition-colors duration-300">
                  {service.num}
                </span>
                <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-8 flex-1">
                  <h3 className="font-heading font-semibold text-obsidian text-[24px] md:text-[28px] group-hover:text-white transition-colors duration-300 shrink-0">
                    {service.name}
                  </h3>
                  <p className="font-body text-slate text-[13px] md:text-[14px] group-hover:text-slate-300 transition-colors duration-300 truncate">
                    {service.desc}
                  </p>
                </div>
                <div className="text-teal shrink-0 transform transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
                  <RiArrowRightUpLine size={28} />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
