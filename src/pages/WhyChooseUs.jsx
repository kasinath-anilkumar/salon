import React from "react";
import { ShieldCheck, Star, Users, Sparkles } from "lucide-react";

const features = [
  {
    icon: <Star size={20} />,
    title: "5+ Years Experience",
    desc: "Trusted by thousands of happy clients",
  },
  {
    icon: <Users size={20} />,
    title: "Expert Stylists",
    desc: "Highly trained professionals",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "100% Hygienic",
    desc: "Clean & safe environment",
  },
  {
    icon: <Sparkles size={20} />,
    title: "Premium Products",
    desc: "Only top-quality brands used",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16">

      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-pink-500 text-sm mb-2">WHY CHOOSE US</p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900">
            Experience the Difference
          </h2>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">

          {features.map((item, index) => (
            <div
              key={index}
              className="group bg-white/80 backdrop-blur-md border border-gray-100 rounded-2xl p-5 sm:p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >

              {/* ICON */}
              <div className="w-12 h-12 mx-auto flex items-center justify-center rounded-full bg-pink-100 text-pink-500 mb-4 group-hover:scale-110 transition">
                {item.icon}
              </div>

              {/* TITLE */}
              <p className="text-sm font-semibold text-gray-900 mb-1">
                {item.title}
              </p>

              {/* DESC */}
              <p className="text-xs text-gray-500 leading-relaxed">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;