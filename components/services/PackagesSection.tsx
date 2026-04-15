"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { RiCheckLine } from "react-icons/ri";
import gsap from "gsap";

const PACKAGES = [
  {
    name: "Standard",
    price: "$250",
    features: ["Consultation & Architecture Check", "Precision Cut", "Deep Conditioning Treatment", "Hot Towel Finish"],
    popular: false,
  },
  {
    name: "Obsidian Signature",
    price: "$480",
    features: ["Advanced Structural Analysis", "Precision Cut", "Formulated Color / Gloss", "Aesthetic Mini Facial", "Take-home Regimen Kit"],
    popular: true,
  },
  {
    name: "Executive",
    price: "$350",
    features: ["Priority Booking Access", "Structural Cut & Style", "Architectural Manicure", "Scalp Detox Treatment"],
    popular: false,
  }
];

export default function PackagesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pkg-card", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-mist py-24 px-6 md:px-12">
      <div className="max-w-screen-xl mx-auto flex flex-col items-center">
        <h2 className="font-heading font-bold text-obsidian text-[40px] md:text-[56px] leading-[1] mb-16 tracking-tight">
          Curated Packages
        </h2>

        <div className="w-full grid grid-cols-1 md:grid-cols-3 items-center gap-6 lg:gap-0">
          {PACKAGES.map((pkg, i) => {
            const isCenter = pkg.popular;
            return (
              <div 
                key={i} 
                className={`pkg-card relative flex flex-col border border-obsidian transition-transform duration-300 ${
                  isCenter ? "bg-obsidian text-white py-14 lg:py-16 z-10 lg:scale-[1.05]" : "bg-white text-obsidian py-10 lg:py-12"
                } px-8`}
              >
                {/* Most Popular Badge */}
                {isCenter && (
                  <div className="absolute top-0 right-0 bg-teal text-obsidian font-display text-[11px] tracking-widest px-4 py-1.5 translate-x-1 -translate-y-1 z-20">
                    MOST POPULAR
                  </div>
                )}

                <h3 className="font-heading font-bold text-[24px] mb-4">
                  {pkg.name}
                </h3>
                
                <div className="flex items-end gap-2 border-b border-white/20 mb-6 pb-6">
                  <span className={`font-display text-[64px] leading-[0.8] ${isCenter ? 'text-teal' : 'text-obsidian'}`}>
                    {pkg.price}
                  </span>
                  <span className="font-body text-[12px] uppercase tracking-widest opacity-60 mb-1">
                    per session
                  </span>
                </div>

                <div className="flex flex-col gap-4 mb-10 flex-1">
                  {pkg.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3">
                      <RiCheckLine className={`shrink-0 text-[18px] mt-[2px] ${isCenter ? 'text-teal' : 'text-obsidian'}`} />
                      <span className="font-body text-[13px] leading-snug opacity-80">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <Link 
                  href="/booking" 
                  className={`flex items-center justify-center w-full h-[48px] font-body font-medium text-[12px] uppercase tracking-wider transition-colors ${
                    isCenter 
                      ? "bg-teal text-obsidian hover:bg-white hover:text-obsidian" 
                      : "bg-obsidian text-white hover:bg-teal hover:text-obsidian"
                  }`}
                >
                  Select Package
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
