"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { RiScissorsFill } from "react-icons/ri";
import { GiComb } from "react-icons/gi";
import { LuSprayCan } from "react-icons/lu";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intial setup
      gsap.set(".hero-img", { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" });
      gsap.set(".hero-char", { y: 100, opacity: 0 });
      gsap.set(".hero-fade", { opacity: 0, x: -20 });

      // Orchestrate the new cinematic animation
      const tl = gsap.timeline({ delay: 0.2 });

      tl.to(".hero-img", { 
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", 
          duration: 1.6, 
          ease: "power4.inOut" 
        })
        .to(".hero-img-inner", { 
          scale: 1, 
          duration: 1.6, 
          ease: "power4.inOut" 
        }, "<") // Sync background scale down with clip-path
        .to(".hero-char", { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          stagger: 0.04, 
          ease: "power3.out" 
        }, "-=1.0")
        .to(".hero-fade", { 
          opacity: 1, 
          x: 0, 
          duration: 0.8, 
          stagger: 0.1, 
          ease: "power2.out" 
        }, "-=0.6");

      // Optional subtle parallax on scroll
      gsap.to(".hero-img", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Simple string splitter for the mix-blend text
  const splitText = (text: string) => {
    return text.split("").map((char, i) => (
      <span key={i} className="hero-char inline-block">{char === " " ? "\u00A0" : char}</span>
    ));
  };

  return (
    <section ref={sectionRef} className="relative w-full h-screen min-h-[700px] bg-mist flex items-center overflow-hidden">
      
      {/* 
        RIGHT SIDE IMAGE PANEL
        This behaves as a sharp, architectural floating element. 
        It sits on the right side of the screen.
      */}
      <div className="hero-img absolute right-0 md:right-12 top-[10vh] md:top-[15vh] bottom-[10vh] md:bottom-[15vh] w-full md:w-[55vw] overflow-hidden z-10">
        {/* We use an inner div to scale the image down as the clip-path opens for a premium feel */}
        <div 
          className="hero-img-inner absolute inset-0 bg-cover bg-center origin-center scale-110"
          style={{ backgroundImage: "url('/images/hero.jpg')" }}
        />
        {/* Subtle dark tint so the white text pops harder when overlapping */}
        <div className="absolute inset-0 bg-obsidian/20" />
      </div>

      {/* MIX-BLEND DIFFERENCE TYPOGRAPHY WITH ICONS */}
      <div className="absolute left-6 md:left-12 top-[40%] md:top-1/2 -translate-y-1/2 z-20 w-full pointer-events-none mix-blend-difference">
        <h1 className="font-heading font-black text-white text-[12vw] leading-[0.85] tracking-tighter uppercase flex flex-col items-start overflow-visible">
          <div className="overflow-hidden flex items-center">
            {splitText("Pr")}
            <GiComb className="hero-char inline-block mx-1 transform -rotate-90 scale-x-[-1]" size={"10vw"} />
            <RiScissorsFill className="hero-char inline-block mx-2 md:mx-6 transform -rotate-90 text-teal" size={"9vw"} />
            {splitText("cision")}
          </div>
          <div className="overflow-hidden flex items-center">
            <GiComb className="hero-char inline-block mr-2 md:mr-6 transform rotate-180" size={"9vw"} />
            {splitText("Hair")}
            <LuSprayCan className="hero-char inline-block mx-2 md:mx-6 transform rotate-12" size={"9vw"} />
            {splitText("Craft")}
          </div>
        </h1>
      </div>

      {/* 
        LOWER LEFT CONTENT
        This sits underneath the giant text on the left side.
      */}
      {/* LOWER LEFT BUTTONS */}
      <div className="absolute left-6 sm:left-16 md:left-24 bottom-[5vh] md:bottom-[10vh] z-30 flex flex-col gap-6 max-w-[460px]">
        <div className="flex flex-col sm:flex-row gap-4 mt-2">
          <Link 
            href="/booking" 
            className="hero-fade w-[200px] h-[52px] flex items-center justify-center bg-teal text-obsidian font-body font-bold text-[12px] uppercase tracking-widest transition-colors hover:bg-white shadow-lg"
          >
            Book Appointment
          </Link>
          <Link 
            href="/services" 
            className="hero-fade w-[200px] h-[52px] flex items-center justify-center bg-obsidian text-white font-body font-bold text-[12px] uppercase tracking-widest transition-all hover:bg-obsidian/80 shadow-lg border border-white/20"
          >
            Explore Services
          </Link>
        </div>
      </div>

    </section>
  );
}
