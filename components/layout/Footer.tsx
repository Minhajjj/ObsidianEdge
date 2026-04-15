import Link from "next/link";
import { RiInstagramLine, RiFacebookLine, RiTiktokLine, RiMapPin2Line, RiPhoneLine, RiMailLine } from "react-icons/ri";

export default function Footer() {
  return (
    <footer className="bg-warmblack text-white border-t border-mist/20">
      <div className="max-w-screen-2xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          {/* Col 1 */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="font-heading font-semibold text-2xl tracking-tight">
              OBSIDIAN EDGE
            </Link>
            <p className="font-body font-light text-[13px] text-slate max-w-[200px]">
              Precision hair, skin, and nail services tailored for the modern aesthetic.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate hover:text-teal transition-colors">
                <RiInstagramLine size={24} />
              </a>
              <a href="#" className="text-slate hover:text-teal transition-colors">
                <RiFacebookLine size={24} />
              </a>
              <a href="#" className="text-slate hover:text-teal transition-colors">
                <RiTiktokLine size={24} />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-semibold text-sm uppercase tracking-widest mb-2">Quick Links</h4>
            <Link href="/services" className="font-body text-[13px] text-slate hover:text-white transition-colors">Services</Link>
            <Link href="/gallery" className="font-body text-[13px] text-slate hover:text-white transition-colors">Gallery</Link>
            <Link href="/booking" className="font-body text-[13px] text-slate hover:text-white transition-colors">Book Appointment</Link>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-semibold text-sm uppercase tracking-widest mb-2">Services</h4>
            <Link href="/services#hair" className="font-body text-[13px] text-slate hover:text-white transition-colors">Hair</Link>
            <Link href="/services#skin" className="font-body text-[13px] text-slate hover:text-white transition-colors">Skin</Link>
            <Link href="/services#nails" className="font-body text-[13px] text-slate hover:text-white transition-colors">Nails</Link>
            <Link href="/services#bridal" className="font-body text-[13px] text-slate hover:text-white transition-colors">Bridal & Events</Link>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-semibold text-sm uppercase tracking-widest mb-2">Contact</h4>
            <div className="flex items-start gap-3">
              <RiMapPin2Line className="text-teal shrink-0 mt-0.5" size={18} />
              <span className="font-body text-[13px] text-slate">123 Architectural Way<br/>Berlin, 10115</span>
            </div>
            <div className="flex items-center gap-3">
              <RiPhoneLine className="text-teal shrink-0" size={18} />
              <span className="font-body text-[13px] text-slate">+49 30 1234 5678</span>
            </div>
            <div className="flex items-center gap-3">
              <RiMailLine className="text-teal shrink-0" size={18} />
              <span className="font-body text-[13px] text-slate">info@obsidianedge.com</span>
            </div>
          </div>

        </div>
      </div>

      <div className="border-t border-mist/20">
        <div className="max-w-screen-2xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-[12px] text-slate">
            &copy; {new Date().getFullYear()} Obsidian Edge. All rights reserved.
          </p>
          <div className="flex items-center gap-4 font-body text-[12px] text-slate">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span>&middot;</span>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
