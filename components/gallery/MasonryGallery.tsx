"use client";

import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { RiZoomInLine, RiArrowLeftSLine, RiArrowRightSLine, RiCloseLine } from "react-icons/ri";
import gsap from "gsap";

const IMAGES = [
  { src: "/images/gallery-1.jpg", category: "Hair" },
  { src: "/images/gallery-2.jpg", category: "Color" },
  { src: "/images/gallery-3.jpg", category: "Skin" },
  { src: "/images/gallery-4.jpg", category: "Nails" },
  { src: "/images/gallery-5.jpg", category: "Bridal" },
  { src: "/images/gallery-6.jpg", category: "Hair" },
  { src: "/images/work-1.jpg", category: "Hair" },
  { src: "/images/work-2.jpg", category: "Color" },
  { src: "/images/work-3.jpg", category: "Skin" },
  { src: "/images/reason-1.jpg", category: "Skin" },
];

export default function MasonryGallery({ activeTab }: { activeTab: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const displayedImages = activeTab === "All" 
    ? IMAGES 
    : IMAGES.filter(img => activeTab === img.category || (activeTab === "Makeup" && false));

  useEffect(() => {
    // Scroll reveal animation
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.masonry-item');
      if (items.length) {
        gsap.fromTo(items, 
          { clipPath: "inset(100% 0 0 0)" },
          { 
            clipPath: "inset(0 0 0 0)", 
            duration: 0.8, 
            stagger: 0.1, 
            ease: "power3.out",
            clearProps: "all" 
          }
        );
      }
    }, containerRef);
    return () => ctx.revert();
  }, [activeTab]);

  const handleNext = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % displayedImages.length);
    }
  };

  const handlePrev = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + displayedImages.length) % displayedImages.length);
    }
  };

  return (
    <div ref={containerRef}>
      <div className="columns-1 sm:columns-2 md:columns-3 xl:columns-4 gap-2 space-y-2">
        {displayedImages.map((img, i) => (
          <div 
            key={`${img.src}-${i}`} 
            className="masonry-item relative group w-full break-inside-avoid cursor-pointer bg-obsidian overflow-hidden"
            onClick={() => setSelectedIdx(i)}
            style={{ clipPath: "inset(100% 0 0 0)" }}
          >
            {/* Using standard img for masonry auto-height sizing */}
            <img 
              src={img.src} 
              alt="Gallery item"
              className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity"
            />
            
            <div className="absolute inset-0 bg-teal opacity-0 group-hover:opacity-25 transition-opacity duration-300 pointer-events-none" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none transform group-hover:scale-110">
              <RiZoomInLine className="text-white" size={32} />
            </div>
          </div>
        ))}
      </div>

      <Dialog.Root open={selectedIdx !== null} onOpenChange={(open) => !open && setSelectedIdx(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-obsidian/95 z-[100] backdrop-blur-sm animate-in fade-in duration-200" />
          <Dialog.Content className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-12 focus:outline-none animate-in zoom-in-95 duration-200">
            
            <button 
              onClick={() => setSelectedIdx(null)}
              className="absolute top-6 right-6 text-teal hover:text-white p-2 transition-colors z-[120]"
            >
              <RiCloseLine size={36} />
            </button>

            {displayedImages.map((img, i) => (
              <div 
                key={`modal-${i}`} 
                className={`absolute w-full h-full p-12 md:p-24 flex items-center justify-center transition-opacity duration-300 ${selectedIdx === i ? 'opacity-100 relative z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none delay-0'}`}
              >
                <img 
                  src={img.src} 
                  alt="Gallery large view" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}

            {displayedImages.length > 1 && (
              <>
                <button 
                  onClick={handlePrev}
                  className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-4 transition-colors z-[120]"
                >
                  <RiArrowLeftSLine size={48} />
                </button>
                <button 
                  onClick={handleNext}
                  className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-4 transition-colors z-[120]"
                >
                  <RiArrowRightSLine size={48} />
                </button>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

    </div>
  );
}
