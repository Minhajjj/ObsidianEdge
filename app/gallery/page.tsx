"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import FilterTabs from "@/components/services/FilterTabs";
import MasonryGallery from "@/components/gallery/MasonryGallery";
import InstagramStrip from "@/components/gallery/InstagramStrip";

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState("All");
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: "power3.out", transformOrigin: "left center", delay: 0.2 }
      );
    }
  }, []);

  return (
    <div className="flex flex-col w-full bg-white">
      {/* Slim Dark Banner Hero */}
      <section className="relative w-full h-[240px] bg-obsidian flex flex-col justify-end pb-8 px-6 md:px-12 mt-20 pt-16">
        <div className="max-w-screen-2xl mx-auto w-full relative z-10">
          <h1 className="font-heading font-bold text-white text-[48px] md:text-[64px] leading-none mb-2 tracking-tight">
            Our Work
          </h1>
          <div className="font-body text-slate text-[13px] flex items-center gap-2">
            <span>Home</span>
            <span className="text-teal">›</span>
            <span className="text-white">Gallery</span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-obsidian">
          <div ref={lineRef} className="w-full h-full bg-teal origin-left" />
        </div>
      </section>

      {/* Filter Tabs Reused */}
      <FilterTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Masonry Grid */}
      <div className="max-w-screen-2xl mx-auto w-full px-4 py-8">
         <MasonryGallery activeTab={activeTab} />
      </div>

      <InstagramStrip />
    </div>
  );
}
