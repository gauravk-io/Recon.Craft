import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Import category preview images (first image of each category)
import Kitchen_ref1 from "../assets/Kitchen_ref1.jpeg";
import Bedroom_ref1 from "../assets/Bedroom_ref1.jpeg";
import Bathroom_ref1 from "../assets/Bathroom_ref1.jpeg";
import Living_ref1 from "../assets/Living_ref1.jpeg";
import Outdoor_ref1 from "../assets/Outdoor_ref1.png";

// Import all category images for sliders
import Kitchen_ref2 from "../assets/Kitchen_ref2.png";
import Kitchen_ref3 from "../assets/Kitchen_ref3.png";
import Kitchen_ref4 from "../assets/Kitchen_ref4.png";
import Kitchen_ref5 from "../assets/Kitchen_ref5.png";

import Bedroom_ref2 from "../assets/Bedroom_ref2.jpeg";
import Bedroom_ref3 from "../assets/Bedroom_ref3.jpeg";
import Bedroom_ref4 from "../assets/Bedroom_ref4.jpeg";
import Bedroom_ref5 from "../assets/Bedroom_ref5.jpeg";

import Bathroom_ref2 from "../assets/Bathroom_ref2.jpeg";
import Bathroom_ref3 from "../assets/Bathroom_ref3.jpeg";
import Bathroom_ref4 from "../assets/Bathroom_ref4.jpeg";
import Bathroom_ref5 from "../assets/Bathroom_ref5.jpeg";

import Living_ref2 from "../assets/Living_ref2.jpeg";
import Living_ref3 from "../assets/Living_ref3.jpeg";
import Living_ref4 from "../assets/Living_ref4.jpeg";
import Living_ref5 from "../assets/Living_ref5.jpeg";

import Outdoor_ref2 from "../assets/Outdoor_ref2.jpeg";
import Outdoor_ref3 from "../assets/Outdoor_ref3.jpeg";
import Outdoor_ref4 from "../assets/Outdoor_ref4.jpeg";
import Outdoor_ref5 from "../assets/Outdoor_ref5.jpeg";

// Category data
const categories = [
  {
    name: "Kitchen",
    description: "Sleek layouts with smart storage & premium finishes.",
    preview: Kitchen_ref1,
    images: [Kitchen_ref1, Kitchen_ref2, Kitchen_ref3, Kitchen_ref4, Kitchen_ref5],
  },
  {
    name: "Outdoor",
    description: "Beautiful open spaces to relax and connect with nature.",
    preview: Outdoor_ref1,
    images: [Outdoor_ref1, Outdoor_ref2, Outdoor_ref3, Outdoor_ref4, Outdoor_ref5],
  },
  {
    name: "Bathroom",
    description: "Modern designs with luxury fittings and comfort.",
    preview: Bathroom_ref1,
    images: [Bathroom_ref1, Bathroom_ref2, Bathroom_ref3, Bathroom_ref4, Bathroom_ref5],
  },
  {
    name: "Bedroom",
    description: "Cozy and elegant spaces for restful nights.",
    preview: Bedroom_ref1,
    images: [Bedroom_ref1, Bedroom_ref2, Bedroom_ref3, Bedroom_ref4, Bedroom_ref5],
  },
  {
    name: "Living",
    description: "Warm and inviting areas for family and guests.",
    preview: Living_ref1,
    images: [Living_ref1, Living_ref2, Living_ref3, Living_ref4, Living_ref5],
  },
];

const Lookbooks = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    if (selectedCategory) {
      setCurrentIndex(
        (prevIndex) =>
          (prevIndex - 1 + selectedCategory.images.length) %
          selectedCategory.images.length
      );
    }
  };

  const handleNext = () => {
    if (selectedCategory) {
      setCurrentIndex(
        (prevIndex) => (prevIndex + 1) % selectedCategory.images.length
      );
    }
  };

  return (
    <div className="bg-sky-100 p-8 rounded-2xl">
      <section className="py-12 px-6">
        {/* Top Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Design Inspirations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore curated design ideas to inspire your dream home.
          </p>
        </div>

        {/* First Row (3 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 place-items-center">
          {categories.slice(0, 3).map((category, idx) => (
            <div
              key={idx}
              className="bg-white shadow-lg rounded-2xl overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer w-full max-w-[22rem]"
            >
              <img
                src={category.preview}
                alt={category.name}
                className="w-full h-44 sm:h-52 md:h-56 lg:h-60 object-cover transform transition duration-300 hover:scale-110"
              />
              <div className="p-3 sm:p-4 text-center">
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {category.description}
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory(category);
                    setCurrentIndex(0);
                  }}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#174298] text-white rounded-full hover:bg-sky-300 hover:scale-105 transform transition text-sm sm:text-base"
                >
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Second Row (2 items centered) */}
        <div className="mt-6 flex flex-wrap justify-center gap-4 lg:gap-6">
          {categories.slice(3).map((category, idx) => (
            <div
              key={idx}
              className="bg-white shadow-lg rounded-2xl overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer w-full max-w-[22rem]"
            >
              <img
                src={category.preview}
                alt={category.name}
                className="w-full h-44 sm:h-52 md:h-56 lg:h-60 object-cover transform transition duration-300 hover:scale-110"
              />
              <div className="p-3 sm:p-4 text-center">
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {category.description}
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory(category);
                    setCurrentIndex(0);
                  }}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#174298] text-white rounded-full hover:bg-sky-300 hover:scale-105 transform transition text-sm sm:text-base"
                >
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Explore Slider (Modal) */}
        <AnimatePresence>
          {selectedCategory && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white rounded-2xl p-4 sm:p-6 relative w-[95%] sm:w-[90%] lg:w-[80%] xl:w-[70%] shadow-2xl"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                {/* Close Button */}
                <button
                  className="absolute top-4 right-4 text-gray-700 hover:text-red-500"
                  onClick={() => setSelectedCategory(null)}
                >
                  <X size={28} />
                </button>

                {/* Slider Content */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <button
                    className="p-2 sm:p-3 bg-gray-200 rounded-full hover:bg-gray-300"
                    onClick={handlePrev}
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <img
                    src={selectedCategory.images[currentIndex]}
                    alt={`${selectedCategory.name} design`}
                    className="max-h-[60vh] sm:max-h-[70vh] lg:max-h-[80vh] w-auto object-contain rounded-xl shadow-md"
                  />

                  <button
                    className="p-2 sm:p-3 bg-gray-200 rounded-full hover:bg-gray-300"
                    onClick={handleNext}
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>

                {/* Caption */}
                <p className="text-center mt-4 text-lg font-medium text-gray-700">
                  {selectedCategory.name} Style {currentIndex + 1}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};

export default Lookbooks;
