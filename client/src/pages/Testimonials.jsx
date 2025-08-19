import React from "react";
import { User } from "lucide-react";

// Testimonials data with avatar URLs
const testimonials = [
  { id: 1, name: "Jyoti Dubey", designation: "Homeowner", message: "ReconCraft built my villa exactly as I imagined. Their attention to detail is unmatched!", photo: "https://ui-avatars.com/api/?name=Jyoti+Dubey&background=4F46E5&color=fff" },
  { id: 2, name: "Sumit Walangar", designation: "Interior Designer", message: "Working with ReconCraft was smooth and professional. The project was delivered on time with excellent quality.", photo: "https://ui-avatars.com/api/?name=Sumit+Walangar&background=4F46E5&color=fff" },
  { id: 3, name: "Manoj Sharma", designation: "Investor", message: "I’ve invested in multiple ReconCraft projects. Their design and execution are consistently top-notch.", photo: "https://ui-avatars.com/api/?name=Manoj+Sharma&background=4F46E5&color=fff" },
  { id: 4, name: "Eeli Jhunjunwala", designation: "Homeowner", message: "The villa design exceeded my expectations. Every corner reflects elegance and functionality.", photo: "https://ui-avatars.com/api/?name=Eeli+Jhunjunwala&background=4F46E5&color=fff" },
  { id: 5, name: "Dhruv Bhatnagar", designation: "Real Estate Agent", message: "ReconCraft’s projects are highly recommended. Their commitment to quality and customer satisfaction is impressive.", photo: "https://ui-avatars.com/api/?name=Dhruv+Bhatnagar&background=4F46E5&color=fff" },
];

const Testimonial = () => {
  return (
    <div className="w-full bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] flex flex-col justify-center items-center bg-gradient-to-r from-teal-300 to-purple-500 text-white text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">What Our Clients Say</h1>
        <p className="text-lg md:text-xl max-w-3xl">
          Hear from our satisfied clients who trusted ReconCraft to create their dream homes.
        </p>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 px-6 bg-red-100 md:px-20">
        <div className="flex flex-wrap justify-center gap-12">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-sky-100 rounded-xl shadow-lg p-6 flex flex-col items-center text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl w-full sm:w-80"
            >
              <div className="w-24 h-24 mb-4 rounded-full overflow-hidden border-4 border-indigo-700">
                {testimonial.photo ? (
                  <img
                    src={testimonial.photo}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-full h-full text-indigo-700 p-4" />
                )}
              </div>
              <h3 className="text-xl font-semibold text-indigo-700">{testimonial.name}</h3>
              <p className="text-gray-500 mb-4">{testimonial.designation}</p>
              <p className="text-gray-700">{testimonial.message}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-10 px-6 md:px-20 text-center bg-indigo-500 text-white">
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

export default Testimonial;
