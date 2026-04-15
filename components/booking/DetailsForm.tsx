"use client";

import { useState } from "react";

export default function DetailsForm() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[600px] py-12">
        <h2 className="font-heading font-medium text-teal text-[32px] mb-4">
          Booking Confirmed.
        </h2>
        <p className="font-body text-slate text-[15px] leading-relaxed">
          Your architectural consultation and service run sheet has been scheduled. Expect an email confirmation shortly detailing preparation instructions.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[500px]">
      <h2 className="font-heading font-medium text-obsidian text-[24px] mb-8">
        3. Your Details
      </h2>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-10">
        
        {/* Floating Label Input - Name */}
        <div className="relative w-full group">
          <input 
            type="text" 
            id="name"
            required
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            className="peer w-full h-12 bg-transparent border-b border-obsidian focus:border-teal text-obsidian font-body text-[15px] outline-none transition-colors"
            placeholder=" "
          />
          <label 
            htmlFor="name" 
            className="absolute left-0 top-3 text-slate font-body text-[15px] transition-all duration-300 pointer-events-none 
            peer-focus:-top-4 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-teal
            peer-[-moz-placeholder-shown]:top-3 peer-[-moz-placeholder-shown]:text-[15px]
            peer-empty:top-3 peer-empty:text-[15px]
            peer-placeholder-shown:top-3 peer-placeholder-shown:text-[15px]
            top-[-16px] text-[11px] uppercase tracking-widest text-obsidian"
          >
            Full Name
          </label>
        </div>

        {/* Floating Label Input - Phone */}
        <div className="relative w-full group">
          <input 
            type="tel" 
            id="phone"
            required
            value={formData.phone}
            onChange={e => setFormData({ ...formData, phone: e.target.value })}
            className="peer w-full h-12 bg-transparent border-b border-obsidian focus:border-teal text-obsidian font-body text-[15px] outline-none transition-colors"
            placeholder=" "
          />
          <label 
            htmlFor="phone" 
            className="absolute left-0 top-3 text-slate font-body text-[15px] transition-all duration-300 pointer-events-none 
            peer-focus:-top-4 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-teal
            peer-placeholder-shown:top-3 peer-placeholder-shown:text-[15px]
            top-[-16px] text-[11px] uppercase tracking-widest text-obsidian"
          >
            Phone Number
          </label>
        </div>

        {/* Floating Label Input - Email */}
        <div className="relative w-full group">
          <input 
            type="email" 
            id="email"
            required
            value={formData.email}
            onChange={e => setFormData({ ...formData, email: e.target.value })}
            className="peer w-full h-12 bg-transparent border-b border-obsidian focus:border-teal text-obsidian font-body text-[15px] outline-none transition-colors"
            placeholder=" "
          />
          <label 
            htmlFor="email" 
            className="absolute left-0 top-3 text-slate font-body text-[15px] transition-all duration-300 pointer-events-none 
            peer-focus:-top-4 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-teal
            peer-placeholder-shown:top-3 peer-placeholder-shown:text-[15px]
            top-[-16px] text-[11px] uppercase tracking-widest text-obsidian"
          >
            Email Address
          </label>
        </div>

        {/* Floating Label Input - Notes */}
        <div className="relative w-full group mt-4">
          <textarea 
            id="notes"
            value={formData.notes}
            onChange={e => setFormData({ ...formData, notes: e.target.value })}
            className="peer w-full h-24 bg-transparent border-b border-obsidian focus:border-teal text-obsidian font-body text-[15px] outline-none transition-colors resize-none pt-2"
            placeholder=" "
          />
          <label 
            htmlFor="notes" 
            className="absolute left-0 top-3 text-slate font-body text-[15px] transition-all duration-300 pointer-events-none 
            peer-focus:-top-6 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-teal
            peer-placeholder-shown:top-3 peer-placeholder-shown:text-[15px]
            top-[-24px] text-[11px] uppercase tracking-widest text-obsidian"
          >
            Notes (Optional)
          </label>
        </div>

        <button
          type="submit"
          className="mt-6 flex items-center justify-center w-full h-[56px] bg-teal text-obsidian font-display text-[20px] uppercase tracking-wider transition-colors hover:bg-obsidian hover:text-teal"
        >
          Confirm Booking
        </button>

      </form>
    </div>
  );
}
