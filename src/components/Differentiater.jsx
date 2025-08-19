import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, Star, Heart } from "lucide-react";

const differentiators = [
  {
    icon: <Star size={32} className="text-blue-500" />,
    title: "Expert Designers",
    description: "Work with top designers to bring your dream home to life.",
  },
  {
    icon: <CheckCircle size={32} className="text-green-500" />,
    title: "Tailored Plans",
    description: "Customized design packages to suit your style and budget.",
  },
  {
    icon: <Heart size={32} className="text-pink-500" />,
    title: "Customer Satisfaction",
    description: "Our top priority is creating spaces you’ll love.",
  },
];

const Differentiator = () => {
  return (
    <div className="relative bg-gradient-to-b from-pink-50 to-white py-20 px-6 sm:px-12 overflow-hidden">
      {/* Decorative SVG shapes */}
      <svg
        className="absolute top-0 left-0 w-72 h-72 opacity-10 -translate-x-1/4 -translate-y-1/4"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="100" cy="100" r="100" fill="#fbb6ce" />
      </svg>
      <svg
        className="absolute bottom-0 right-0 w-64 h-64 opacity-10 translate-x-1/4 translate-y-1/4"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="100" cy="100" r="100" fill="#93c5fd" />
      </svg>

      {/* Top Section */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
          What Makes Us Different
        </h2>
        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
          We combine creativity, quality, and personal touch to transform your space.
        </p>
      </div>

      {/* Differentiator Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10">
        {differentiators.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-red-200 shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition cursor-pointer"
          >
            <div className="flex justify-center mb-4">{item.icon}</div>
            <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Differentiator;
