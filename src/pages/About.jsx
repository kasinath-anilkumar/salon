import React from "react";

const About = () => {
  return (
    <section className="py-3">

      <div className="w-full mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT IMAGES */}
          <div className="relative">

            <div className="grid grid-cols-2 gap-4">

              <img
                src="https://images.unsplash.com/photo-1629397685944-7073f5589754?q=80&w=1170&auto=format&fit=crop"
                alt="Salon"
                className="rounded-xl object-cover h-[220px] w-full shadow-md hover:scale-105 transition duration-500"
              />

              <img
                src="https://img.freepik.com/free-photo/female-master-doing-professional-make-up-young-woman_231208-3518.jpg"
                alt="Stylist"
                className="rounded-xl object-cover h-[220px] w-full shadow-md hover:scale-105 transition duration-500"
              />

            </div>

            {/* BADGE */}
            <div className="absolute bottom-[-20px] left-6 bg-pink-500 text-white px-6 py-4 rounded-xl shadow-lg">
              <p className="text-lg font-semibold">5+ Years</p>
              <p className="text-xs opacity-90">of Experience</p>
            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div>

            <p className="text-pink-500 text-sm font-medium mb-3">
              ABOUT US
            </p>

            <h2 className="text-5xl lg:text-7xlxl font-semibold text-gray-900 mb-5 leading-tight">
              Beauty Is Our Passion
            </h2>

            <p className="text-gray-600 text-sm mb-8 max-w-md">
              At Luxé Salon & Spa, we believe beauty is more than just looks — it’s about how you feel. 
              Our expert stylists and therapists are here to pamper you with personalized care and premium services.
            </p>

            {/* STATS */}
            <div className="flex gap-8 mb-8">

              <div>
                <p className="text-pink-500 text-xl font-semibold">5K+</p>
                <p className="text-gray-500 text-xs">Happy Clients</p>
              </div>

              <div>
                <p className="text-pink-500 text-xl font-semibold">20+</p>
                <p className="text-gray-500 text-xs">Expert Staff</p>
              </div>

              <div>
                <p className="text-pink-500 text-xl font-semibold">10+</p>
                <p className="text-gray-500 text-xs">Services</p>
              </div>

            </div>

            {/* BUTTON */}
            <button className="bg-black text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition">
              More About Us →
            </button>

          </div>

        </div>

      </div>
      <hr className="border-gray-200 mt-10" />

    </section>
  );
};

export default About;