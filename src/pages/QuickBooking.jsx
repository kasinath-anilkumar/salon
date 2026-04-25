import React, { useState } from "react";
import { Calendar, ChevronDown } from "lucide-react";

const QuickBookingHero = () => {
  const [service, setService] = useState("Haircut");
  const [date, setDate] = useState("");

  const handleBooking = () => {
    const message = `Hi, I want to book a ${service} appointment on ${date}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`);
  };

  return (
    <section className="py-14 sm:py-20">

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

    <div className="grid lg:grid-cols-2 gap-10 items-center">

      {/* IMAGE */}
      <div className="relative">
        <img
          src="https://img.freepik.com/free-photo/woman-holding-makeup-brushes-studio_23-2148113334.jpg"
          alt="Salon"
          className="w-full h-[260px] sm:h-[350px] object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
      </div>

      {/* CONTENT */}
      <div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 leading-tight mb-3">
          No Time to Waste? <br />
          <span className="text-pink-500">Book Instantly</span>
        </h2>

        <p className="text-gray-500 text-sm mb-6 max-w-md">
          Skip the calls. Choose your service and book in seconds via WhatsApp.
        </p>

        {/* 🔥 MOBILE = CARD, DESKTOP = STRIP */}
        <div className="bg-white border border-gray-100 rounded-2xl sm:rounded-full p-4 sm:p-2 shadow-md">

          <div className="flex flex-col sm:flex-row gap-3">

            {/* SERVICE */}
            <div className="relative flex-1">
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="appearance-none w-full bg-gray-50 sm:bg-transparent px-4 py-3 rounded-full text-sm focus:outline-none"
              >
                <option>Haircut</option>
                <option>Facial</option>
                <option>Hair Coloring</option>
                <option>Manicure</option>
              </select>

              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            </div>

            {/* DATE */}
            <div className="relative flex-1">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-gray-50 sm:bg-transparent px-4 py-3 rounded-full text-sm focus:outline-none"
              />
            </div>

            {/* BUTTON */}
            <button
              onClick={handleBooking}
              className="w-full sm:w-auto bg-gradient-to-r from-pink-500 to-pink-400 text-white px-6 py-3 rounded-full text-sm font-medium shadow hover:scale-[1.02] transition"
            >
              Book Now
            </button>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>
  );
};

export default QuickBookingHero;