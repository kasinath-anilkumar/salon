import React from "react";
import { Phone, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative mt-20 bg-black text-white overflow-hidden">

      {/* 🌸 SOFT GLOW */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-pink-500 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-120px] right-[-100px] w-[300px] h-[300px] bg-pink-400 opacity-20 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-16">

        {/* 🔥 CTA */}
        <div className="bg-gradient-to-r from-pink-500 to-pink-400 rounded-2xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">

          <div>
            <p className="text-lg font-semibold">
              Ready for Your Transformation?
            </p>
            <p className="text-sm opacity-90">
              Book your appointment today — quick & easy.
            </p>
          </div>

          <a
            href="https://wa.me/919876543210"
            className="bg-white text-pink-500 px-6 py-3 rounded-lg font-medium text-sm hover:bg-black hover:text-white transition"
          >
            Book on WhatsApp
          </a>

        </div>

        {/* MAIN FOOTER */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* BRAND */}
          <div>
            <h3 className="text-2xl font-semibold mb-3">LUXÉ</h3>
            <p className="text-gray-400 text-sm max-w-sm">
              Premium salon & spa experience designed to bring out your confidence and beauty.
            </p>
          </div>

          {/* CONTACT */}
          <div className="space-y-4 text-sm">

            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-pink-400 mt-1" />
              <p className="text-gray-400">
                123, MG Road, Kochi, Kerala 682011
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} className="text-pink-400" />
              <p className="text-gray-400">+91 98765 43210</p>
            </div>

            <div className="flex items-center gap-3">
              <Clock size={18} className="text-pink-400" />
              <p className="text-gray-400">9:00 AM – 9:00 PM (All Days)</p>
            </div>

          </div>

          {/* QUICK LINKS */}
          <div className="text-sm">
            <p className="mb-4 font-medium">Quick Links</p>

            <div className="flex flex-col gap-2 text-gray-400">
              <a href="#" className="hover:text-pink-400 transition">Home</a>
              <a href="#" className="hover:text-pink-400 transition">Services</a>
              <a href="#" className="hover:text-pink-400 transition">Gallery</a>
              <a href="#" className="hover:text-pink-400 transition">Contact</a>
            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">

          <p>© {new Date().getFullYear()} Luxé Salon & Spa. All rights reserved.</p>

          <p>Designed with ❤️ for premium experience</p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;  