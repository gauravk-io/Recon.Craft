import React, { useState } from "react";
import { motion } from "framer-motion";
import blogImg1 from "../assets/Blog1_ref1.jpg"; 
import blogImg3 from "../assets/Blog3_ref1.jpeg"; 

const blogs = [
  {
    title: "Top 5 Home Design Trends",
    description: "Discover the latest trends that will make your home stylish and modern.",
    image: blogImg1,
    link: "#",
  },
  {
    title: "Maximizing Small Spaces",
    description: "Learn how to make the most of your small apartment or home.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    link: "#",
  },
  {
    title: "Sustainable Home Interiors",
    description: "Eco-friendly design ideas for a greener and beautiful home.",
    image: blogImg3,
    link: "#",
  },
];

const BlogHighlights = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e, cardRef) => {
    const rect = cardRef.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  };

  return (
    <div className="relative bg-sky-100 py-20 px-6 sm:px-12 overflow-hidden">
      {/* Top Section */}
      <div className="relative z-10 text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-3">
          Our Latest Blog Highlights
        </h2>
        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
          Stay inspired with tips, ideas, and trends for your dream home.
        </p>
      </div>

      {/* Blog Cards */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mt-6">
        {blogs.map((blog, idx) => {
          let cardRef = null;
          return (
            <motion.div
              key={idx}
              ref={(el) => (cardRef = el)}
              onMouseMove={(e) => handleMouseMove(e, cardRef)}
              className="relative bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Dynamic Glow Overlay */}
              <motion.div
                className="absolute -inset-4 rounded-2xl z-0 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(59,130,246,0.2), transparent 80%)`,
                }}
                animate={{ opacity: [0, 1, 0.3] }}
                transition={{ duration: 0.5 }}
              />

              {/* Image with zoom */}
              <motion.img
                src={blog.image}
                alt={blog.title}
                className="relative z-10 w-full h-44 sm:h-48 object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ type: "spring", stiffness: 200 }}
              />

              <div className="p-4 sm:p-5 text-center relative z-10">
                <motion.h3
                  className="text-xl sm:text-2xl font-semibold mb-2 text-gray-800 relative overflow-hidden"
                  whileHover={{ color: "#2563eb" }}
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 transform -translate-x-full"
                    animate={{ translateX: ["-100%", "100%"] }}
                    transition={{
                      repeat: Infinity,
                      repeatType: "loop",
                      duration: 2,
                      ease: "linear",
                    }}
                  />
                  <span className="relative">{blog.title}</span>
                </motion.h3>

                <p className="text-gray-600 mb-6 text-sm sm:text-base">{blog.description}</p>

                <motion.a
                  href={blog.link}
                  className="inline-block px-4 sm:px-6 py-2 bg-blue-700 text-white rounded-full overflow-hidden relative z-10 text-sm sm:text-base shadow-md"
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "#2563eb",
                    boxShadow: "0px 8px 20px rgba(37, 99, 235, 0.5)",
                  }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 transform -translate-x-full"
                    animate={{ translateX: ["-100%", "100%"] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "loop",
                      ease: "linear",
                    }}
                  />
                  <span className="relative z-10">Read More</span>
                </motion.a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default BlogHighlights;
