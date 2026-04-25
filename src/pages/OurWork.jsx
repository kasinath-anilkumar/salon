import React from "react";
import { Play } from "lucide-react";

const works = [
  { img: "https://media.istockphoto.com/id/1810851008/photo/stunning-indian-bride-dressed-in-traditional-bridal-lehenga-with-heavy-gold-jewellery-and.jpg" },
  { img: "https://media.istockphoto.com/id/1414417436/photo/back-view-of-woman-with-long-beautiful-blond-hair.jpg" },
  { img: "https://media.istockphoto.com/id/1061221722/photo/young-beautiful-model-with-long-wavy-well-groomed-hair.jpg" },
  { img: "https://media.istockphoto.com/id/1159037549/photo/beautiful-brown-haired-girl-with-a-perfectly-curls-hair-and-classic-make-up-beauty-face-and.jpg" },
  { img: "https://media.istockphoto.com/id/583844392/photo/beautiful-woman-with-healthy-long-hair-keep-it-in-hand.jpg" },
  {
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
    video: true,
  },
];

const OurWork = () => {
  return (
    <section className="py-10 sm:py-16">

      <div className="mx-auto px-4 sm:px-6 lg:px-10">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900">
            Our Work
          </h2>

          <button className="text-pink-500 text-xs sm:text-sm font-medium">
            View Gallery →
          </button>
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* GALLERY */}
          <div className="lg:col-span-2">

            {/* MOBILE → GRID */}
            <div className="grid grid-cols-3 gap-3 sm:hidden">

              {works.slice(0, 3).map((item, index) => (
                <div
                  key={index}
                  className="relative h-[110px] rounded-xl overflow-hidden"
                >
                  <img
                    src={item.img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

            </div>

            {/* DESKTOP → SCROLL */}
            <div className="hidden sm:flex gap-4 overflow-x-auto no-scrollbar">

              {works.map((item, index) => (
                <div
                  key={index}
                  className="relative min-w-[150px] h-[170px] rounded-xl overflow-hidden group"
                >
                  <img
                    src={item.img}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  {item.video && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <div className="bg-white rounded-full p-3">
                        <Play size={18} />
                      </div>
                    </div>
                  )}
                </div>
              ))}

            </div>

          </div>

          {/* TESTIMONIAL */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm">

            <div className="text-pink-500 mb-3 text-sm sm:text-base">
              ★★★★★
            </div>

            <p className="text-gray-600 text-sm mb-5">
              Absolutely loved the experience! The staff is super friendly and very professional. Highly recommended!
            </p>

            <div className="flex items-center gap-3">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt=""
                className="w-9 h-9 rounded-full"
              />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Priya Sharma
                </p>
                <p className="text-xs text-gray-400">
                  Verified Client
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* CTA */}
        <div className="mt-10 sm:mt-14 bg-gradient-to-r from-pink-500 to-pink-400 rounded-2xl px-5 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">

          <div className="text-white">
            <p className="text-base sm:text-lg font-semibold">
              Book Your Appointment Now!
            </p>
            <p className="text-xs sm:text-sm opacity-90">
              Walk-ins Welcome | Open 9:00 AM – 9:00 PM (All Days)
            </p>
          </div>

          <button className="bg-white text-pink-500 px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-black hover:text-white transition">
            Book on WhatsApp
          </button>

        </div>

      </div>
      <hr className="border-gray-200 mt-10" />

    </section>
  );
};

export default OurWork;