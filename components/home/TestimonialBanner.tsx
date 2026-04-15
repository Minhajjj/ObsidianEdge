"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function TestimonialBanner() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Custom split word helper for standard GSAP since no SplitText
  const quoteText = "I walked in looking for a haircut. I walked out with an identity. The precision here is unmatched.";
  const words = quoteText.split(" ");

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Quote mark animation
      gsap.fromTo(
        ".quote-mark",
        { y: -40, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          }
        }
      );

      // Words stagger fade-in
      gsap.fromTo(
        ".quote-word",
        { opacity: 0, y: 10 },
        { 
          opacity: 1, 
          y: 0, 
          stagger: 0.05, 
          duration: 0.8, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-warmblack py-32 px-6 relative overflow-hidden flex flex-col items-center justify-center min-h-[500px]">
      
      {/* Decorative Quote Mark */}
      <div className="quote-mark absolute top-0 left-4 md:left-24 font-display text-teal text-[240px] leading-[0.7] opacity-80 select-none pointer-events-none">
        "
      </div>

      {/* Quote Content */}
      <div className="relative z-10 max-w-[720px] text-center flex flex-col items-center">
        <h3 className="font-heading font-light italic text-white text-[24px] md:text-[32px] leading-relaxed mb-8">
          {words.map((word, i) => (
            <span key={i} className="quote-word inline-block mr-[0.3em]">
              {word}
            </span>
          ))}
        </h3>
        
        <div className="font-body text-slate text-[12px] uppercase tracking-[0.2em]">
          MARCUS H. &middot; ARCHITECT
        </div>
      </div>
      
    </section>
  );
}
