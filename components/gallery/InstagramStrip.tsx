"use client";

import { RiInstagramLine } from "react-icons/ri";

const IG_IMAGES = [
  "/images/gallery-1.jpg",
  "/images/work-3.jpg",
  "/images/gallery-3.jpg",
  "/images/reason-1.jpg",
  "/images/gallery-5.jpg",
  "/images/work-4.jpg",
];

export default function InstagramStrip() {
  return (
    <section className="w-full flex flex-col items-center pb-24">
      {/* 6 Square Images Flush Row */}
      <div className="w-full flex w-full h-[60vw] md:h-[16.666vw] max-h-[300px]">
        {IG_IMAGES.map((src, i) => (
          <div key={i} className="group relative flex-1 h-full bg-obsidian overflow-hidden cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              style={{ backgroundImage: `url('${src}')` }}
            />
            <div className="absolute inset-0 bg-teal opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none transform group-hover:scale-110">
              <RiInstagramLine className="text-white" size={32} />
            </div>
          </div>
        ))}
      </div>

      <a 
        href="#"
        className="mt-12 font-body text-teal text-[13px] uppercase tracking-widest hover:text-obsidian transition-colors"
      >
        Follow Us on Instagram
      </a>
    </section>
  );
}
