import React from "react";
import { Link } from "react-router-dom";
import { HeartPulse, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="cp-footer mt-auto">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div className="lg:col-span-2">
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#7A1E3A] text-[#FFF9F7]"><HeartPulse className="h-6 w-6"/></span>
            <span><span className="block text-2xl font-bold text-white">CarePlus Clinic</span><span className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#E8C6CE]">Your health, our priority</span></span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#E8C6CE]">A connected clinic experience that makes it easier to discover care, request appointments and keep your health information organised.</p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#D4A85F]">Explore</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[#F8EDEF]">
            <Link className="hover:text-[#D4A85F]" to="/about">About CarePlus</Link>
            <Link className="hover:text-[#D4A85F]" to="/doctors">Our Doctors</Link>
            <Link className="hover:text-[#D4A85F]" to="/contact">Contact & Support</Link>
            <Link className="hover:text-[#D4A85F]" to="/login">Patient Sign In</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#D4A85F]">Contact</h3>
          <div className="mt-4 space-y-3 text-sm text-[#F8EDEF]">
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#D4A85F]"/> +254 700 123 456</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#D4A85F]"/> support@careplus.clinic</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#D4A85F]"/> Nairobi, Kenya</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-[#DDBFC7] sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <span>© {new Date().getFullYear()} CarePlus Clinic. All rights reserved.</span>
          <span>Compassionate care. Connected healthcare.</span>
        </div>
      </div>
    </footer>
  );
}
