import React from "react";
import { Calendar, MessageCircle, Shield, Star, User } from "lucide-react";
import heroImg from "../assets/hero.jpg";

const Hero = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">

      {/* BACKGROUND IMAGE */}
      <img
        src={heroImg}
        alt="Salon"
        className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-right lg:object-center"
      />

      {/* OVERLAY (IMPORTANT FOR DESIGN) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20 sm:to-transparent"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 h-full flex items-center">

        <div className="max-w-xl text-white">

          {/* SMALL TEXT */}
          <p className="text-pink-400 text-sm tracking-widest mb-4">
            LOOK GOOD. FEEL CONFIDENT.
          </p>

          {/* MAIN HEADING */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">
            Reveal Your Best <br />
            <span className="text-pink-400">Look With Us</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="text-gray-300 mb-8 text-sm md:text-base">
            Experience premium salon & spa services designed to bring out the most confident, beautiful you.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap items-center gap-4 mb-10 pt-20 lg:pt-0">

            <button className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-lg text-white font-medium transition cursor-pointer">
              <Calendar size={18} />
              Book Appointment
            </button>

            <a
              href="https://wa.me/91 00 00 00 0000"
              className="flex items-center gap-2 border border-white/30 px-6 py-3 rounded-lg text-white hover:bg-green-500 transition cursor-pointer"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
          </div>

          {/* FEATURES */}
          <div className="flex flex-wrap gap-6 text-sm">

            <div className="flex items-center gap-2">
              <Star className="text-pink-400" size={18} />
              <div>
                <p className="font-medium">Premium Products</p>
                <p className="text-gray-400 text-xs">Top Quality</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <User className="text-pink-400" size={18} />
              <div>
                <p className="font-medium">Expert Stylists</p>
                <p className="text-gray-400 text-xs">Well Trained</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Shield className="text-pink-400" size={18} />
              <div>
                <p className="font-medium">Hygiene First</p>
                <p className="text-gray-400 text-xs">100% Clean</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* RIGHT SIDE FLOATING ACTIONS (DESKTOP ONLY) */}
      <div className="hidden lg:flex flex-col gap-4 absolute right-6 top-1/2 -translate-y-1/2 z-20">

        <button className="bg-black/60 backdrop-blur-md border border-white/10 text-white px-4 py-3 rounded-lg text-sm hover:bg-pink-500 transition">
          Book Appointment
        </button>

        <a
          href="https://wa.me/919876543210"
          className="bg-black/60 backdrop-blur-md border border-white/10 text-white px-4 py-3 rounded-lg text-sm hover:bg-green-500 transition"
        >
          WhatsApp Us
        </a>

        <button className="bg-black/60 backdrop-blur-md border border-white/10 text-white px-4 py-3 rounded-lg text-sm hover:bg-blue-400">
          Call Now
        </button>

        <button className="bg-black/60 backdrop-blur-md border border-white/10 text-white px-4 py-3 rounded-lg text-sm hover:bg-blue-400">
          Directions
        </button>

      </div>

    </section>
  );
};

export default Hero;
