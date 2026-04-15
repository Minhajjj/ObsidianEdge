"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const transitionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!transitionRef.current) return;
    
    // Instead of Right-to-Left, we'll do an elegant Bottom-to-Top sweep.
    // It starts covering the screen (y: 0), sweeps up off-screen (y: -100%).
    gsap.fromTo(
      transitionRef.current,
      { y: "0%" },
      { 
        y: "-100%", 
        duration: 0.9, 
        ease: "power4.inOut",
        onComplete: () => {
          gsap.set(transitionRef.current, { y: "100%" }); // Re-arm for next navigation
        }
      }
    );
  }, [pathname]);

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-white">
      <div className="w-full relative z-0">{children}</div>

      <div
        ref={transitionRef}
        className="fixed inset-0 z-[100] bg-obsidian border-t-8 border-teal flex items-center justify-center pointer-events-none"
        style={{ transform: "translateY(100%)" }}
      >
         <div className="text-mist font-heading text-[24px] tracking-[0.2em] uppercase opacity-50">
           Obsidian Edge
         </div>
      </div>
    </div>
  );
}
