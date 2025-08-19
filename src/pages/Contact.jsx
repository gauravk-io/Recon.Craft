import React from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="w-full bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[40vh] flex flex-col justify-center items-center bg-gradient-to-r from-teal-300 to-purple-500 text-white text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Contact Us</h1>
        <p className="text-lg md:text-xl max-w-2xl">
          We’d love to hear from you. Let’s connect and build something extraordinary together.
        </p>
      </section>

      {/* Map + Contact Info (Two Column Layout) */}
      <section className="w-full grid md:grid-cols-2 gap-0 min-h-[500px]">
        {/* Google Map */}
        <div className="w-full h-[500px]">
          <iframe
             title="Oahfeo Workspaces, Sector 46, Gurugram"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.425251888408!2d77.050354!3d28.465874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19b4d1234567%3A0xabcdef123456789!2sOahfeo%20Workspaces%2C%20Sec-46%2C%20Gurugram!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
  className="w-full h-full border-0"
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col justify-center bg-pink-50 p-10">
          <h2 className="text-4xl font-bold text-indigo-700 mb-8">Get in Touch</h2>
          <ul className="space-y-6 text-lg">
            <li className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-indigo-600" />
              <span>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:info@reconcraft.com"
                  className="text-indigo-700 hover:underline"
                >
                  info@reconcraft.com
                </a>
              </span>
            </li>
            <li className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-indigo-600" />
              <span>
                <strong>Phone:</strong>{" "}
                <a
                  href="tel:+919999999999"
                  className="text-indigo-700 hover:underline"
                >
                  +91 99999 99999
                </a>
              </span>
            </li>
            <li className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-indigo-600" />
              <span>
                <strong>Address:</strong> 1094, 2nd floor, Oahfeo Workspaces, Sec-46, Gurugram, Haryana, India
              </span>
            </li>
            <li className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-indigo-600" />
              <span>
                <strong>Business Hours:</strong> Mon – Fri, 9:00 AM – 6:00 PM
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="w-full py-16 px-6 bg-gradient-to-r from-purple-200 to-teal-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-indigo-700 mb-6">Send Us a Message</h2>
          <p className="text-lg text-gray-600 mb-10">
            Have a question or idea? Fill out the form below and we’ll get back to you soon.
          </p>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
            <input
              type="tel"
              placeholder="Your Mobile Number"
              className="p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
            <input
              type="text"
              placeholder="Your City"
              className="p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
            <input
              type="text"
              placeholder="Subject"
              className="p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none md:col-span-2"
              required
            />
            <textarea
              placeholder="Your Message (optional)"
              rows="5"
              className="p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none md:col-span-2"
              required
            ></textarea>
            <button
              type="submit"
              className="md:col-span-2 bg-gradient-to-r from-teal-400 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-indigo-500 text-white py-10 ">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-10 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-bold mb-4">ReconCraft</h3>
            <p className="text-sm opacity-90">
              Building extraordinary digital experiences with creativity and innovation.
            </p>
          </div>
          <div>
            <h4 className="text-xl text-yellow-300 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="hover:underline">Home</a></li>
              <li><a href="/about-us" className="hover:underline">About Us</a></li>
              <li><a href="/contact" className="hover:underline">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl text-yellow-300 font-semibold mb-4">Contact Info</h4>
            <p>Email: info@reconcraft.com</p>
            <p>Phone: +91 99999 99999</p>
            <p>Address: 1094, 2nd floor, Oahfeo Workspaces, Sec-46, Gurugram, Haryana, India</p>
          </div>
        </div>
        <div className="border-t border-white/30 mt-4 pt-4 text-center text-sm opacity-80">
          © {new Date().getFullYear()} ReconCraft. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Contact;
