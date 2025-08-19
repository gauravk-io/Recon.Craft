import React from "react";
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Estimate = () => {
  return (
    <div className="w-full bg-pink-100 text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[40vh] flex flex-col justify-center items-center bg-gradient-to-r from-teal-300 to-purple-500 text-white text-center px-6">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-4xl md:text-5xl font-bold mb-4"
        >
          Get Your Estimate
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative text-lg md:text-xl max-w-2xl"
        >
          Fill out the form and we will get back to you with a personalized estimate for your project.
        </motion.p>
      </section>

      {/* Section Separator */}
      <div className="w-full -mt-8">
        <svg viewBox="0 0 1440 40" className="w-full h-10">
          <path fill="#f9fafb" d="M0,32L48,26.7C96,21,192,11,288,5.3C384,0,480,0,576,10.7C672,21,768,43,864,42.7C960,43,1056,21,1152,10.7C1248,0,1344,0,1392,0L1440,0L1440,40L1392,40C1344,40,1248,40,1152,40C1056,40,960,40,864,40C768,40,672,40,576,40C480,40,384,40,288,40C192,40,96,40,48,40L0,40Z"></path>
        </svg>
      </div>

      {/* Contact Info Section */}
      <motion.section
        className="py-12 px-6 md:px-20 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
      >
        {[
          { icon: <MapPin className="w-10 h-10 text-purple-500 mb-2" />, title: "Address", desc: "123 ReconCraft Street, City, Country" },
          { icon: <Phone className="w-10 h-10 text-purple-500 mb-2" />, title: "Phone", desc: "+91 12345 67890" },
          { icon: <Mail className="w-10 h-10 text-purple-500 mb-2" />, title: "Email", desc: "info@reconcraft.com" },
          { icon: <Clock className="w-10 h-10 text-purple-500 mb-2" />, title: "Working Hours", desc: "Mon - Sat: 9:00 AM - 6:00 PM" },
        ].map((item, index) => (
          <motion.div
            key={index}
            className="bg-sky-100 p-6 rounded-xl shadow-lg flex flex-col items-center text-center hover:scale-105 transition-transform"
            variants={itemVariants}
          >
            {item.icon}
            <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
            <p>{item.desc}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* Estimate Form Section */}
      <motion.section
        className="py-16 px-6 bg-yellow-200 md:px-20 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div className="bg-gradient-to-r from-purple-200 to-teal-100 p-10 md:p-12 rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-bold mb-8 text-center text-purple-600">
            Request an Estimate
          </h2>
          <form className="space-y-6">
            <div>
              <label className="block mb-2 font-medium">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 outline-none transition"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Email</label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 outline-none transition"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Project Details</label>
              <textarea
                placeholder="Describe your project"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 outline-none transition"
                rows={5}
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-gradient-to-r from-teal-400 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-500 hover:to-teal-400 transition w-full md:w-auto"
            >
              Submit
            </button>
          </form>
        </motion.div>
      </motion.section>

      {/* Footer Section */}
      <motion.footer
        className="bg-indigo-500 text-white mt-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-32">
          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-yellow-300 text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="hover:underline">Home</a></li>
              <li><a href="/about" className="hover:underline">About Us</a></li>
              <li><a href="/estimate" className="hover:underline">Services</a></li>
              <li><a href="/contact" className="hover:underline">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-yellow-300 text-xl mb-4">Contact</h3>
            <p className="flex items-center gap-2"><MapPin />1094, 2nd floor, Oahfeo Workspaces, Sec-46, Gurugram, Haryana, India </p>
            <p className="flex items-center gap-2 mt-2"><Phone /> +91 99999 99999</p>
            <p className="flex items-center gap-2 mt-2"><Mail /> info@reconcraft.com</p>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-bold text-yellow-300 text-xl mb-4">Follow Us</h3>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:opacity-40"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="hover:opacity-40"><Facebook className="w-6 h-6" /></a>
              <a href="#" className="hover:opacity-40"><Linkedin className="w-6 h-6" /></a>
            </div>
          </div>
        </div>

        <div className="text-center py-4 border-t border-white/20">
          &copy; {new Date().getFullYear()} ReconCraft. All rights reserved.
        </div>
      </motion.footer>
    </div>
  );
};

export default Estimate;
