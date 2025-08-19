import React from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Basic Plan",
    price: "$99",
    features: ["3 Room Designs", "2 Revisions", "Email Support"],
  },
  {
    name: "Standard Plan",
    price: "$199",
    features: ["5 Room Designs", "Unlimited Revisions", "Phone & Email Support"],
  },
  {
    name: "Premium Plan",
    price: "$299",
    features: ["Full Home Design", "Unlimited Revisions", "Dedicated Designer"],
  },
];

const Plans = () => {
  return (
    <div className="bg-gray-100">
      {/* Top Section with gradient & illustration */}
      <div className="relative bg-gradient-to-r from-blue-600 to-blue-400 text-white py-20 px-6 sm:px-12 text-center overflow-hidden">
        {/* Decorative SVG circles */}
        <svg
          className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 opacity-20 w-72 h-72 sm:w-96 sm:h-96"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="100" cy="100" r="100" fill="white" />
        </svg>
        <svg
          className="absolute bottom-0 right-0 opacity-10 w-48 h-48 sm:w-72 sm:h-72"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="100" cy="100" r="100" fill="white" />
        </svg>

        <h2 className="text-4xl sm:text-5xl font-bold mb-4 relative z-10">
          Choose the Perfect Plan for Your Dream Home
        </h2>
        <p className="text-lg sm:text-xl max-w-2xl mx-auto relative z-10">
          Flexible design packages crafted to suit every style and budget.
        </p>
      </div>

      {/* Plan Cards Section with light pink background */}
      <div className="bg-pink-100 py-12 px-6 sm:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition cursor-pointer"
            >
              <h3 className="text-2xl sm:text-3xl font-semibold mb-4">{plan.name}</h3>
              <p className="text-3xl sm:text-4xl font-bold mb-4">{plan.price}</p>
              <ul className="mb-6 text-gray-600">
                {plan.features.map((feature, i) => (
                  <li key={i} className="py-1">
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="px-6 py-2 bg-blue-700 text-white rounded-full hover:bg-sky-300 transition">
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Plans;
