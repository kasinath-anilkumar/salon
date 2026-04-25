import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header className="absolute top-0 left-0 w-full z-50 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">

          {/* LOGO */}
          <div className="text-white leading-tight">
            <h1 className="text-2xl font-semibold tracking-[0.2em]">
              LUXÉ
            </h1>
            <p className="text-[10px] tracking-[0.4em] opacity-70">
              SALON & SPA
            </p>
          </div>

          {/* NAV CENTER */}
          <nav className="hidden lg:flex items-center gap-8 text-white text-sm font-medium">
            <a className="relative text-pink-400">
              Home
              <span className="absolute left-0 -bottom-2 w-full h-[2px] bg-pink-400 rounded-full"></span>
            </a>
            <a className="hover:text-pink-400 transition">About Us</a>
            <a className="hover:text-pink-400 transition">Services</a>
            <a className="hover:text-pink-400 transition">Gallery</a>
            <a className="hover:text-pink-400 transition">Offers</a>
            <a className="hover:text-pink-400 transition">Reviews</a>
            <a className="hover:text-pink-400 transition">Contact</a>
          </nav>

          {/* RIGHT SIDE */}
          <div className="hidden lg:flex items-center gap-6">

            {/* PHONE */}
            <div className="flex items-center gap-2 text-white text-sm">
              <span className="text-pink-400 text-lg">📞</span>
              <span className="tracking-wide">+91 0000 0000 00</span>
            </div>

            {/* BUTTON */}
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium shadow-md transition">
              Book Now
            </button>
          </div>

          {/* MOBILE MENU ICON */}
          <div className="lg:hidden text-white">
            <button onClick={() => setOpen(true)}>
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-black z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* TOP */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <span className="text-white text-lg tracking-widest">MENU</span>
          <X
            className="text-white cursor-pointer"
            onClick={() => setOpen(false)}
          />
        </div>

        {/* LINKS */}
        <nav className="flex flex-col p-6 gap-5 text-white text-sm">
          <a>Home</a>
          <a>About Us</a>
          <a>Services</a>
          <a>Gallery</a>
          <a>Offers</a>
          <a>Reviews</a>
          <a>Contact</a>
        </nav>

        {/* CTA */}
        <div className="mt-auto p-6 space-y-3">
          <button className="w-full bg-pink-500 py-3 rounded-lg text-white font-medium">
            Book Appointment
          </button>

          <a
            href="https://wa.me/919876543210"
            className="block w-full text-center border border-white/20 py-3 rounded-lg text-white"
          >
            WhatsApp
          </a>
        </div>
      </div>

      {/* OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/60 z-40"
        />
      )}
    </>
  );
};

export default Header;