// About.jsx
import React from "react";
import { motion } from "framer-motion";

const About = () => {
  const coreValues = [
    {
      icon: "🏗️",
      color: "text-teal-600",
      title: "Turnkey Home Solutions",
      description:
        "From design to delivery, we handle everything under one roof—ensuring a seamless experience.",
    },
    {
      icon: "📊",
      color: "text-yellow-500",
      title: "Transparent Pricing",
      description:
        "No hidden costs. Every quote is detailed, honest, and easy to understand.",
    },
    {
      icon: "🎨",
      color: "text-pink-500",
      title: "Personalized Design",
      description:
        "Every home is unique. We tailor your space to reflect your taste, lifestyle, and budget.",
    },
    {
      icon: "⏱️",
      color: "text-blue-500",
      title: "On-Time Delivery",
      description:
        "We set realistic timelines—and stick to them. No surprises. Just results.",
    },
  ];

  return (
    <section className="bg-pink-50 py-16 px-6" id="about">
      <div className="max-w-5xl mx-auto">
        <div className="bg-teal-100 rounded-xl shadow-md p-10 text-center">
          <h2 className="text-4xl font-extrabold text-teal-600 mb-6 tracking-tight">
            Why ReconCraft?
          </h2>
          <p className="text-lg text-gray-700 mb-10 max-w-3xl mx-auto">
            At Recon, we believe building your dream home should be exciting—not exhausting. 
            Inspired by the values of the thought that "Home is Heaven", we simplify custom home construction by combining 
            transparent processes, expert teams, and a commitment to on-time delivery.
          </p>

          {/* Core Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
            {coreValues.map((value, idx) => (
              <motion.div
                key={idx}
                className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md cursor-pointer"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 15px 25px rgba(0, 0, 0, 0.3)",
                  y: -5,
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className={`text-3xl ${value.color}`}>{value.icon}</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
