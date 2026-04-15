"use client";

import { useEffect, useRef } from "react";
import { RiCheckLine } from "react-icons/ri";
import gsap from "gsap";

const SERVICES = [
  "Structural Cut", "Formulated Color", "Aesthetic Facial", "Architectural Manicure", "Chemical Peel", "Event Makeup"
];

interface ServiceSelectorProps {
  selected: string | null;
  onSelect: (val: string) => void;
  onContinue: () => void;
}

export default function ServiceSelector({ selected, onSelect, onContinue }: ServiceSelectorProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (selected && btnRef.current) {
      gsap.fromTo(btnRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
    }
  }, [selected]);

  return (
    <div className="flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="font-heading font-medium text-obsidian text-[24px] mb-8">
        1. Select a Service
      </h2>
      
      <div className="flex flex-wrap gap-4 mb-12">
        {SERVICES.map((srv, i) => {
          const isSelected = selected === srv;
          return (
            <button
              key={i}
              onClick={() => onSelect(srv)}
              className={`relative w-[160px] h-[80px] flex items-center justify-center font-heading font-medium text-[15px] transition-all bg-white
                ${isSelected 
                  ? "border-[2px] border-teal text-teal" 
                  : "border-[1px] border-obsidian text-obsidian hover:border-teal"
                }
              `}
            >
              {srv}
              {isSelected && (
                <div className="absolute top-1 right-1 text-teal">
                  <RiCheckLine size={18} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {selected && (
        <button
          ref={btnRef}
          onClick={onContinue}
          className="flex items-center justify-center w-[200px] h-[48px] bg-teal text-obsidian font-body font-medium text-[12px] uppercase tracking-wider transition-colors hover:bg-obsidian hover:text-teal"
        >
          Continue <span className="ml-2">→</span>
        </button>
      )}
    </div>
  );
}
