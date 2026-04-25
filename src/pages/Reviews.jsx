import React from "react";

const reviews = [
  {
    name: "Priya Sharma",
    text: "Absolutely loved the experience! The staff is super friendly and very professional.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Anjali Nair",
    text: "Best salon experience I've had in Kochi. Highly recommended for bridal services!",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Meera Joseph",
    text: "Very clean, hygienic and premium service. Worth every rupee.",
    img: "https://randomuser.me/api/portraits/women/32.jpg",
  },
];

const Reviews = () => {
  return (
    <section className="py-4">

      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-pink-500 text-sm mb-2">TESTIMONIALS</p>

          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
            What Our Clients Say
          </h2>
        </div>

        {/* REVIEW SCROLLER */}
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="min-w-[280px] sm:min-w-[350px] snap-center bg-white/80 backdrop-blur-md border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition duration-300 cursor-pointer"
            >

              {/* STARS */}
              <div className="text-pink-500 mb-4">★★★★★</div>

              {/* TEXT */}
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                “{review.text}”
              </p>

              {/* USER */}
              <div className="flex items-center gap-3 cursor-pointer">

                <img
                  src={review.img}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover"
                />

                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {review.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    Verified Client
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>

        {/* FLOATING AVATARS (unique touch) */}
        <div className="flex justify-center mt-4 -space-x-3 ">

          {reviews.map((r, i) => (
            <img
              key={i}
              src={r.img}
              alt=""
              className="w-10 h-10 rounded-full border-2 border-white shadow cursor-pointer"
            />
          ))}

        </div>

      </div>
      <hr className="border-gray-200 mt-10" />

    </section>
  );
};

export default Reviews;