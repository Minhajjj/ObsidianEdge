"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

const ALL_SERVICES = [
  { category: "Hair", name: "Structural Cut & Style", desc: "Precision tailoring of the hair architecture, including wash and blow dry.", price: "$120", duration: "60 mins", img: "/images/service-hair.jpg" },
  { category: "Hair", name: "Formulated Color", desc: "Full dimensional color processing with bond protection.", price: "$280", duration: "180 mins", img: "/images/work-2.jpg" },
  { category: "Skin", name: "Aesthetic Facial", desc: "Clinical grade exfoliation and barrier restoration.", price: "$150", duration: "60 mins", img: "/images/service-skin.jpg" },
  { category: "Nails", name: "Architectural Manicure", desc: "Hard gel overlay with precise shaping and cuticle detailing.", price: "$85", duration: "75 mins", img: "/images/service-nails.jpg" },
  { category: "Skin", name: "Chemical Peel", desc: "Targeted resurfacing for texture and pigmentation.", price: "$190", duration: "45 mins", img: "/images/reason-1.jpg" },
  { category: "Makeup", name: "Editorial Application", desc: "High-fashion photographic makeup application.", price: "$140", duration: "60 mins", img: "/images/reason-2.jpg" },
];

export default function ServiceGrid({ activeTab }: { activeTab: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const items = activeTab === "All" ? ALL_SERVICES : ALL_SERVICES.filter(s => s.category === activeTab);

  useEffect(() => {
    // Stagger fade on tab switch
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        opacity: 0,
        y: 10,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, [activeTab]);

  return (
    <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((service, i) => (
        <div 
          key={`${service.name}-${i}`} 
          className="service-card group flex flex-col bg-white border border-mist transition-colors duration-300 hover:border-teal"
        >
          {/* Image */}
          <div className="w-full h-[200px] overflow-hidden overflow-hidden bg-obsidian">
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              style={{ backgroundImage: `url('${service.img}')` }}
            />
          </div>

          <div className="flex flex-col p-6 flex-1">
            <h3 className="font-heading font-semibold text-obsidian text-[18px] mb-2">
              {service.name}
            </h3>
            <p className="font-body text-slate text-[13px] leading-relaxed mb-4 line-clamp-2">
              {service.desc}
            </p>
            
            <div className="mt-auto">
              <div className="flex items-center justify-between mb-6">
                <span className="font-heading font-bold text-obsidian text-[24px]">
                  {service.price}
                </span>
                <span className="font-body text-teal text-[12px] font-medium">
                  {service.duration}
                </span>
              </div>
              
              <Link 
                href="/booking" 
                className="w-full flex items-center justify-center bg-teal text-obsidian font-body font-medium text-[12px] uppercase tracking-wider h-10 transition-colors hover:bg-obsidian hover:text-teal"
              >
                Book
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
