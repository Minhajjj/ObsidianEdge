"use client";

import { forwardRef } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { cn } from "@/lib/utils";

const FAQS = [
  { q: "What defines an engineered structural cut?", a: "We approach hair geometrically. Every angle is calculated based on your bone structure and hair density to ensure the shape holds naturally without excessive styling." },
  { q: "Do you offer consultations prior to booking?", a: "Yes. In fact, a full consultation is mandatory for all new clients and color transformations to ensure precision in the final execution." },
  { q: "What products are used in your treatments?", a: "We strictly utilize clinical-grade, un-perfumed formulations focusing on molecular hair repair and skin barrier restoration." },
  { q: "What is your cancellation policy?", a: "We require 24 hours notice for any adjustments or cancellations. Late cancellations are subject to a 50% charge of the reserved service amount." },
];

export default function FAQStrip() {
  return (
    <Accordion.Root type="single" collapsible className="w-full">
      {FAQS.map((faq, i) => (
        <Accordion.Item 
          key={i} 
          value={`item-${i}`}
          className="border-b border-obsidian focus-within:relative focus-within:z-10 group"
        >
          <Accordion.Header className="flex">
            <Accordion.Trigger className={cn(
               "flex flex-1 items-center justify-between py-6 font-heading font-medium text-[16px] transition-colors text-left",
               "data-[state=open]:text-teal text-obsidian hover:text-teal"
            )}>
              {faq.q}
              <div className="relative w-4 h-4 ml-6 shrink-0 transition-transform duration-300 data-[state=open]:rotate-45">
                {/* Horizontal line for '+' */}
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-teal -translate-y-1/2" />
                {/* Vertical line for '+' */}
                <div className="absolute top-0 left-1/2 w-[2px] h-full bg-teal -translate-x-1/2 transition-opacity duration-300 group-data-[state=open]:opacity-0" />
              </div>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden font-body text-slate text-[14px] leading-relaxed data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="pb-6 pr-12">
              {faq.a}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
