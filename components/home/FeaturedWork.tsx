"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

const GALLERY = [
  { src: "/images/work-1.jpg", label: "STRUCTURAL CUT", style: "col-span-2 row-span-1 aspect-[2/1] md:aspect-auto" }, // Landscape, large
  { src: "/images/work-2.jpg", label: "TAILORED COLOR", style: "col-span-1 row-span-2 aspect-[1/2] md:aspect-auto" }, // Portrait, tall
  { src: "/images/work-3.jpg", label: "AESTHETICS", style: "col-span-1 row-span-1 aspect-square" }, // Square
  { src: "/images/work-4.jpg", label: "FORM & FUNCTION", style: "col-span-1 row-span-1 aspect-square" }, // Square
];

export default function FeaturedWork() {
  const imagesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imagesRef.current, {
        clipPath: "inset(0 100% 0 0)",
        duration: 1.0,
        stagger: 0.15,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: imagesRef.current[0],
          start: "top 85%",
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full bg-white pt-24 pb-16 overflow-hidden">
      
      {/* Intentionally Cropped Heading */}
      <h2 className="font-heading font-bold text-obsidian text-[80px] md:text-[140px] leading-[0.8] tracking-tighter whitespace-nowrap mb-12 translate-x-12 cursor-default select-none opacity-90">
        OUR WORK OUR WORK OUR WORK
      </h2>

      {/* Asymmetric Grid */}
      <div className="w-full px-4 md:px-12 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1 md:gap-1 md:auto-rows-[300px]">
          {GALLERY.map((item, i) => (
            <div 
              key={i}
              ref={(el) => { imagesRef.current[i] = el; }}
              className={`relative group bg-mist overflow-hidden ${item.style}`}
              style={{ clipPath: "inset(0 0% 0 0)" }}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                style={{ backgroundImage: `url('${item.src}')` }}
              />
              {/* Teal Overlay on hover */}
              <div className="absolute inset-0 bg-teal opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
              {/* Small Label */}
              <div className="absolute bottom-4 left-4 bg-obsidian text-white font-body text-[10px] md:text-[11px] uppercase tracking-widest px-3 py-1.5 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* View Full Gallery Link */}
        <div className="mt-8 text-right">
          <Link 
            href="/gallery" 
            className="inline-flex items-center text-obsidian font-heading font-medium text-[16px] group transition-colors hover:text-teal"
          >
            View Full Gallery
            <span className="text-teal ml-2 transform transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
