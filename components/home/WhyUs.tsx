"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const REASONS = [
  { num: "01", title: "Master Techniques.", desc: "We approach hair and skin with unparalleled expertise. Every cut, color, and treatment is customized to elevate your natural aesthetics.", img: "/images/reason-1.jpg" },
  { num: "02", title: "The Studio.", desc: "A curated, minimalist environment built for ultimate relaxation and focus. Step into a space dedicated entirely to your look.", img: "/images/reason-2.jpg" },
  { num: "03", title: "Elite Stylists.", desc: "Our team consists of specialists, highly trained in specific beauty disciplines to guarantee flawless execution in every single service.", img: "/images/reason-3.jpg" },
];

export default function WhyUs() {
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      rowsRef.current.forEach((row, i) => {
        if (!row) return;
        const textBlock = row.querySelector('.why-text');
        const imgBlock = row.querySelector('.why-img');
        const isEven = i % 2 === 0;

        gsap.fromTo(
          textBlock,
          { x: isEven ? -60 : 60, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 75%" } }
        );

        gsap.fromTo(
          imgBlock,
          { scale: 1.05, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: row, start: "top 75%" } }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full bg-white flex flex-col pt-12">
      {REASONS.map((reason, i) => {
        const isEven = i % 2 === 0;
        return (
          <div 
            key={i} 
            ref={(el) => { rowsRef.current[i] = el; }}
            className={`w-full flex border-b border-mist flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
          >
            {/* Image Half */}
            <div className="w-full md:w-1/2 h-[300px] md:h-[500px] bg-mist overflow-hidden relative">
              <div 
                className="why-img absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${reason.img}')` }}
              />
            </div>
            
            {/* Text Half */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-12 md:p-24 relative overflow-hidden bg-white">
              <div className="why-text relative z-10 max-w-[400px]">
                <div className="absolute -top-12 -left-12 font-display text-mist text-[120px] leading-none select-none -z-10 tracking-widest">
                  {reason.num}
                </div>
                <h3 className="font-heading font-semibold text-obsidian text-[32px] leading-tight mb-4">
                  {reason.title}
                </h3>
                <p className="font-body text-slate text-[15px] leading-relaxed mb-8">
                  {reason.desc}
                </p>
                <div className="w-12 h-[2px] bg-teal" />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
