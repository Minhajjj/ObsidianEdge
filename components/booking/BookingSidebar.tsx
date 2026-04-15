"use client";

import { RiWhatsappLine, RiMapPin2Line, RiTimeLine } from "react-icons/ri";

export default function BookingSidebar() {
  return (
    <aside className="hidden md:flex w-[300px] shrink-0 bg-warmblack text-white flex-col p-10 h-min sticky top-24 self-start mt-12 border-t-4 border-teal">
      
      <div className="mb-10">
        <h3 className="font-heading font-medium text-teal text-[16px] uppercase tracking-widest mb-6 border-b border-mist/20 pb-4">
          Contact Info
        </h3>
        
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4 text-slate">
            <RiMapPin2Line size={20} className="shrink-0 mt-0.5 text-white" />
            <div className="font-body text-[13px] leading-relaxed">
              123 Architectural Way<br/>
              Berlin, 10115<br/>
              Germany
            </div>
          </div>

          <div className="flex items-start gap-4 text-slate">
            <RiTimeLine size={20} className="shrink-0 mt-0.5 text-white" />
            <div className="font-body text-[13px] leading-relaxed">
              Tue - Fri: 10:00 - 19:00<br/>
              Sat: 09:00 - 16:00<br/>
              Sun - Mon: Closed
            </div>
          </div>
        </div>
      </div>

      <div className="mb-10">
        <a 
          href="#"
          className="flex items-center gap-3 font-body text-[13px] uppercase tracking-widest text-teal hover:text-white transition-colors"
        >
          <RiWhatsappLine size={24} />
          <span>Quick Book via WhatsApp</span>
        </a>
      </div>

      <div>
        <h3 className="font-heading font-medium text-mist text-[12px] uppercase tracking-widest mb-4">
          Cancellation Policy
        </h3>
        <p className="font-body text-[12px] text-slate leading-relaxed">
          We require 24 hours notice for any adjustments or cancellations. Late cancellations are subject to a 50% charge of the reserved service amount.
        </p>
      </div>

    </aside>
  );
}
