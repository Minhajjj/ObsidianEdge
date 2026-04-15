import Hero from "@/components/home/Hero";
import StatsStrip from "@/components/home/StatsStrip";
import ServicesPreview from "@/components/home/ServicesPreview";
import FeaturedWork from "@/components/home/FeaturedWork";
import WhyUs from "@/components/home/WhyUs";
import TestimonialBanner from "@/components/home/TestimonialBanner";
import BookingCTA from "@/components/home/BookingCTA";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <StatsStrip />
      <ServicesPreview />
      <FeaturedWork />
      <WhyUs />
      <TestimonialBanner />
      <BookingCTA />
    </div>
  );
}
