"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 2400, suffix: "+", label: "CLIENTS SERVED" },
  { value: 15, suffix: "", label: "EXPERT STYLISTS" },
  { value: 98, suffix: "%", label: "CLIENT SATISFACTION" },
];

export default function StatsStrip() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      numberRefs.current.forEach((el, index) => {
        if (!el) return;
        const targetValue = STATS[index].value;
        
        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: targetValue,
            duration: 1.5,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none none"
            },
            onUpdate: function() {
              // Append suffix manually during update since snap removes it
              if (el) {
                el.innerText = Math.ceil(Number(this.targets()[0].innerText)) + STATS[index].suffix;
              }
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-white border-b border-mist">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row">
        {STATS.map((stat, i) => (
          <div 
            key={i} 
            className="flex-1 flex flex-col items-center justify-center py-16 px-6 border-b md:border-b-0 md:border-r border-mist last:border-0"
          >
            <div className="font-display text-teal text-[80px] md:text-[96px] leading-none mb-2 overflow-hidden flex">
              <div ref={(el) => { numberRefs.current[i] = el; }}>0</div>
            </div>
            <div className="font-body text-slate text-[12px] uppercase tracking-widest">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
