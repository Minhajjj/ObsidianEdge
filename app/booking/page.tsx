"use client";

import { useState } from "react";
import StepProgress from "@/components/booking/StepProgress";
import ServiceSelector from "@/components/booking/ServiceSelector";
import DateTimePicker from "@/components/booking/DateTimePicker";
import DetailsForm from "@/components/booking/DetailsForm";
import BookingSidebar from "@/components/booking/BookingSidebar";

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  
  return (
    <div className="flex flex-col w-full bg-white min-h-screen">
      
      {/* Hero Banner */}
      <section className="relative w-full h-[240px] bg-obsidian flex flex-col justify-end pb-8 px-6 md:px-12 mt-20 pt-16 border-b border-teal/20">
        <div className="max-w-screen-2xl mx-auto w-full relative z-10">
          <h1 className="font-heading font-bold text-white text-[48px] md:text-[64px] leading-none mb-2 tracking-tight">
            Book an Appointment
          </h1>
          <div className="font-body text-slate text-[13px] flex items-center gap-2">
            <span>Home</span>
            <span className="text-teal">›</span>
            <span className="text-white">Booking</span>
          </div>
        </div>
      </section>

      <div className="max-w-screen-2xl mx-auto w-full flex flex-col md:flex-row flex-1">
        
        {/* Main Content Area */}
        <div className="flex-1 w-full px-6 py-12 md:py-20 md:pr-24 flex flex-col">
          
          <StepProgress currentStep={step} />
          
          <div className="mt-16 flex-1">
            {step === 1 && (
              <ServiceSelector 
                selected={selectedService} 
                onSelect={(val) => setSelectedService(val)}
                onContinue={nextStep}
              />
            )}
            
            {step === 2 && (
              <DateTimePicker 
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                onSelectDate={setSelectedDate}
                onSelectTime={setSelectedTime}
                onContinue={nextStep}
              />
            )}

            {step === 3 && (
              <DetailsForm />
            )}
          </div>
        </div>

        {/* Sidebar */}
        <BookingSidebar />

      </div>
    </div>
  );
}
