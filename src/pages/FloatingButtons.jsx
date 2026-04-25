import React from "react";
import { Phone, MessageCircle } from "lucide-react";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">

      {/* WHATSAPP */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 rounded-full bg-green-500 text-white shadow-lg hover:scale-110 hover:bg-green-600 transition duration-300"
      >
        <MessageCircle size={22} />
      </a>

      {/* CALL */}
      <a
        href="tel:+919876543210"
        className="flex items-center justify-center w-12 h-12 rounded-full bg-pink-500 text-white shadow-lg hover:scale-110 hover:bg-pink-600 transition duration-300"
      >
        <Phone size={20} />
      </a>

    </div>
  );
};

export default FloatingButtons;