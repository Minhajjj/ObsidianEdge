"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const TIMES = ["10:00 AM", "10:30 AM", "11:00 AM", "12:30 PM", "01:00 PM", "02:30 PM", "03:00 PM", "04:30 PM"];

interface DateTimePickerProps {
  selectedDate: number | null;
  selectedTime: string | null;
  onSelectDate: (d: number) => void;
  onSelectTime: (t: string) => void;
  onContinue: () => void;
}

export default function DateTimePicker({
  selectedDate, selectedTime, onSelectDate, onSelectTime, onContinue
}: DateTimePickerProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  // Simple mock month generation
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const startOffset = 3; // Shift start day to Thursday artificially

  useEffect(() => {
    if (selectedDate && selectedTime && btnRef.current) {
      gsap.fromTo(btnRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
    }
  }, [selectedDate, selectedTime]);

  return (
    <div className="flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="font-heading font-medium text-obsidian text-[24px] mb-8">
        2. Pick Date & Time
      </h2>
      
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-12">
        {/* Calendar Grid */}
        <div className="w-full max-w-[320px]">
          <h3 className="font-body font-medium text-obsidian text-[14px] uppercase tracking-widest mb-6">
            November 2026
          </h3>
          <div className="grid grid-cols-7 gap-y-4 gap-x-2 text-center mb-4 text-[12px] font-body text-slate uppercase">
            <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
          </div>
          <div className="grid grid-cols-7 gap-y-2 gap-x-2">
            {Array.from({ length: startOffset }).map((_, i) => <div key={`empty-${i}`} />)}
            {daysInMonth.map(day => {
              const isSelected = selectedDate === day;
              return (
                <button
                  key={day}
                  onClick={() => onSelectDate(day)}
                  className={`w-10 h-10 flex items-center justify-center font-body text-[14px] transition-colors
                    ${isSelected ? "bg-teal text-white rounded-full font-medium" : "text-obsidian hover:bg-mist rounded-full"}
                  `}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots (Visible if Date Selected) */}
        <div className={`w-full max-w-[400px] transition-opacity duration-300 ${selectedDate ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
           <h3 className="font-body font-medium text-obsidian text-[14px] uppercase tracking-widest mb-6 border-b border-mist pb-4">
             Available Times
           </h3>
           <div className="flex flex-wrap gap-3">
             {TIMES.map(time => {
               const isSelected = selectedTime === time;
               return (
                 <button
                   key={time}
                   onClick={() => onSelectTime(time)}
                   className={`px-5 py-3 border font-body text-[13px] font-medium transition-colors
                     ${isSelected ? "bg-teal border-teal text-white" : "border-mist text-obsidian hover:border-teal"}
                   `}
                 >
                   {time}
                 </button>
               );
             })}
           </div>
        </div>
      </div>

      {selectedDate && selectedTime && (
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
