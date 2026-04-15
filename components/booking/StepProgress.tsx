"use client";

import * as Progress from "@radix-ui/react-progress";
import { RiCheckLine } from "react-icons/ri";

export default function StepProgress({ currentStep }: { currentStep: number }) {
  const steps = [
    { num: 1, label: "Select Service" },
    { num: 2, label: "Date & Time" },
    { num: 3, label: "Your Details" },
  ];

  const progressValue = ((currentStep - 1) / 2) * 100;

  return (
    <div className="w-full max-w-[600px] relative mt-4">
      {/* Background Line */}
      <div className="absolute top-[15px] left-4 right-4 h-[2px] bg-mist z-0" />
      
      {/* Fill Line */}
      <div className="absolute top-[15px] left-4 right-4 h-[2px] z-0 overflow-hidden">
         <Progress.Root value={progressValue} className="w-full h-full relative">
           <Progress.Indicator 
             className="w-full h-full bg-teal transition-transform duration-500 ease-in-out" 
             style={{ transform: `translateX(-${100 - progressValue}%)` }} 
           />
         </Progress.Root>
      </div>

      {/* Step Circles */}
      <div className="relative z-10 flex justify-between">
        {steps.map((step, i) => {
          const isComplete = currentStep > step.num;
          const isActive = currentStep === step.num;
          const isPending = currentStep < step.num;

          return (
            <div key={i} className="flex flex-col items-center gap-3">
              <div 
                className={`w-[32px] h-[32px] flex items-center justify-center border font-display text-[14px] transition-colors duration-500
                  ${isComplete ? 'bg-obsidian border-obsidian text-white' : ''}
                  ${isActive ? 'bg-teal border-teal text-white' : ''}
                  ${isPending ? 'bg-mist border-obsidian text-obsidian' : ''}
                `}
              >
                {isComplete ? <RiCheckLine size={18} /> : step.num}
              </div>
              <span className={`font-body text-[11px] uppercase tracking-widest ${isActive ? 'text-obsidian font-medium' : 'text-slate'}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
