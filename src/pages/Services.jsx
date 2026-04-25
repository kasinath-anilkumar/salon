import React from "react";
import { Scissors, Sparkles, Brush, Heart, Hand, Flower } from "lucide-react";

const services = [
  { title: "Haircut & Styling", icon: <Scissors size={20} /> },
  { title: "Hair Color & Highlights", icon: <Sparkles size={20} /> },
  { title: "Skin Treatments", icon: <Brush size={20} /> },
  { title: "Bridal Makeup", icon: <Heart size={20} /> },
  { title: "Manicure & Pedicure", icon: <Hand size={20} /> },
  { title: "Spa & Body Massage", icon: <Flower size={20} /> },
];

const Services = () => {
  return (
    <section className="relative py-4 overflow-hidden">
      {/* CONTENT */}
      <div className="relative  mx-auto px-6 lg:px-10">

        {/* HEADER */}
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
            Our Services
          </h2>

          <p className="text-gray-500 text-sm max-w-md">
            From hair to skincare, we offer everything you need to look and feel your best.
          </p>

          <button className="text-pink-500 text-sm mt-3 font-medium hover:underline">
            View All Services →
          </button>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 sm:p-6 flex flex-col items-center text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <div className="bg-pink-100 text-pink-500 p-3 rounded-full mb-3">
                {service.icon}
              </div>

              <p className="text-xs sm:text-sm font-medium text-gray-800 leading-snug">
                {service.title}
              </p>
            </div>
          ))}

        </div>

      </div>
      <hr className="border-gray-200 mt-10" />
    </section>
  );
};

export default Services;