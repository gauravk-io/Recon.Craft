import React from "react";
import { Wrench, Calendar, FileText, Users } from "lucide-react";
import { motion } from "framer-motion";

// Process steps data
const processSteps = [
  {
    id: 1,
    title: "Consultation",
    description:
      "We discuss your vision, requirements, and budget to understand your dream home.",
    icon: <Users className="w-10 h-10 text-indigo-700" />,
  },
  {
    id: 2,
    title: "Planning & Design",
    description:
      "Our team creates detailed architectural and interior plans tailored to your needs.",
    icon: <FileText className="w-10 h-10 text-indigo-700" />,
  },
  {
    id: 3,
    title: "Construction",
    description:
      "We execute the project with precision, using premium materials and modern techniques.",
    icon: <Wrench className="w-10 h-10 text-indigo-700" />,
  },
  {
    id: 4,
    title: "Handover",
    description:
      "We finalize all details and hand over your dream home ready to move in.",
    icon: <Calendar className="w-10 h-10 text-indigo-700" />,
  },
];

// Animation variants
const stepVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 },
  }),
};

const Process = () => {
  return (
    <div className="w-full bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[40vh] flex flex-col justify-center items-center bg-gradient-to-r from-teal-300 to-purple-500 text-white text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Our Process</h1>
        <p className="text-lg md:text-xl max-w-3xl">
          We follow a simple, transparent, and efficient process to deliver your dream home.
        </p>
      </section>

      {/* Process Steps Timeline */}
      <section className="py-20 px-6 bg-red-100 md:px-20 relative">
        {/* Timeline line for large screens */}
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gray-400 z-0 transform -translate-y-1/2"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 bg-yellow-100 lg:grid-cols-4 gap-12 relative z-10">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.id}
              className="bg-sky-100 rounded-2xl shadow-lg p-8 flex flex-col items-center text-center transform transition duration-500 hover:scale-105 hover:shadow-2xl relative"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stepVariants}
            >
              {/* Step number badge */}
              <div className="absolute -top-6 flex justify-center items-center w-12 h-12 rounded-full bg-indigo-600 text-white font-bold text-lg shadow-md">
                {step.id}
              </div>

              {/* Icon circle */}
              <div className="mb-4 p-4 rounded-full bg-indigo-100">
                {step.icon}
              </div>

              <h3 className="text-xl font-semibold text-indigo-700 mb-2">{step.title}</h3>
              <p className="text-gray-700">{step.description}</p>

              {/* Connecting line for large screens */}
              {index !== processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 right-0 w-1/2 h-1 bg-sky-700 z-0 transform translate-x-full -translate-y-1/2"></div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-6 md:px-20 text-center bg-indigo-500 text-white">
        <h2 className="text-4xl font-bold mb-6">Ready to Build Your Dream Home?</h2>
        <p className="text-lg mb-8">Let’s create something extraordinary together.</p>
        <a
          href="/contact"
          className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold hover:bg-yellow-200 hover:scale-105 transform transition duration-300 inline-block"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
};

export default Process;
