import React from "react";

const offers = [
  {
    title: "Hair Coloring",
    discount: "20%",
    img: "https://media.istockphoto.com/id/613688976/photo/hairdresser-dyeing-hair-of-her-client.jpg?s=612x612&w=0&k=20&c=GE_bA8iE5ZyIhl3OcCNeEYWhpmvwN4D3qaKd-erhQWg=",
  },
  {
    title: "Facial",
    discount: "15%",
    img: "https://media.istockphoto.com/id/1399469980/photo/close-up-portrait-of-anorganic-facial-mask-application-at-spa-salon-facial-treatment-skin.jpg?s=612x612&w=0&k=20&c=ZvZi_bdGLicsykUtlrHgQe70ftZzd_xPKvq2vzfOyV0=",
  },
  {
    title: "Manicure & Pedicure",
    discount: "10%",
    img: "https://media.istockphoto.com/id/532105836/photo/female-feet-at-spa-salon-on-pedicure-procedure.jpg?s=612x612&w=0&k=20&c=NOexmTYkxtJrj43DDE3eeB49Kl6mXG5TScBCzgQla7c=",
  },
];

const Offers = () => {
  return (
    <section className="py-6">

      <div className="w-full mx-auto px-6 lg:px-10">

        {/* MAIN CONTAINER */}
        <div className="bg-[#fdf7f8] rounded-3xl p-8 lg:p-10 shadow-sm">

          <div className="grid lg:grid-cols-4 gap-8 items-center">

            {/* LEFT CONTENT */}
            <div>
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">
                Special Offers
              </h2>

              <div className="w-10 h-[2px] bg-pink-500 mb-4"></div>

              <p className="text-gray-500 text-sm mb-6 max-w-xs">
                Look stunning without breaking the bank. Check out our latest deals just for you!
              </p>

              <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg text-sm font-medium transition">
                View All Offers →
              </button>
            </div>

            {/* CARDS */}
            <div className="lg:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {offers.map((offer, index) => (
                <div
                  key={index}
                  className="flex bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300"
                >

                  {/* IMAGE */}
                  <img
                    src={offer.img}
                    alt={offer.title}
                    className="w-1/2 h-full object-cover"
                  />

                  {/* CONTENT */}
                  <div className="w-1/2 p-4 flex flex-col justify-center bg-pink-50">

                    {/* DISCOUNT */}
                    <div className="mb-2">
                      <p className="text-pink-500 text-xl font-semibold leading-none">
                        {offer.discount}
                      </p>
                      <span className="text-[10px] bg-pink-500 text-white px-2 py-[2px] rounded-full">
                        OFF
                      </span>
                    </div>

                    {/* TITLE */}
                    <h3 className="text-sm font-semibold text-gray-900">
                      {offer.title}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      All Services
                    </p>

                    <p className="text-[10px] text-gray-400 mt-2">
                      Valid till 31 May 2024
                    </p>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>
      <hr className="border-gray-200 mt-10" />

    </section>
  );
};

export default Offers;