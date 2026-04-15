"use client";

import { Dispatch, SetStateAction } from "react";
import { cn } from "@/lib/utils";

const TABS = ["All", "Hair", "Skin", "Nails", "Bridal", "Makeup"];

interface FilterTabsProps {
  activeTab: string;
  setActiveTab: Dispatch<SetStateAction<string>>;
}

export default function FilterTabs({ activeTab, setActiveTab }: FilterTabsProps) {
  return (
    <div className="sticky top-20 z-40 w-full bg-white border-b border-mist shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
      <div className="max-w-screen-2xl mx-auto px-6 h-14 flex items-center gap-8 overflow-x-auto no-scrollbar">
        {TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "relative font-body text-[12px] uppercase tracking-widest h-full flex items-center whitespace-nowrap transition-colors",
                isActive ? "text-obsidian font-medium" : "text-slate hover:text-obsidian"
              )}
            >
              {tab}
              {isActive && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-teal" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
