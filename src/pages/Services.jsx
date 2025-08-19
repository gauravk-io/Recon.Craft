import React from "react";
import { Wrench, Cpu, Rocket, Cloud, Shield, Headphones } from "lucide-react";
import ReconWhy1 from "../assets/Recon_Why1.jpg"; // ✅ Add your local image here

const Services = () => {
  const services = [
    {
      title: "AI-Powered Automation",
      description:
        "Leverage artificial intelligence to automate repetitive tasks, boost efficiency, and unlock new opportunities.",
      icon: <Cpu className="w-12 h-12 text-indigo-600 mb-4" />,
    },
    {
      title: "Custom Software Development",
      description:
        "From ideation to deployment, we build tailored software solutions that solve your business challenges.",
      icon: <Wrench className="w-12 h-12 text-indigo-600 mb-4" />,
    },
    {
      title: "Cloud Solutions",
      description:
        "Scalable, secure, and cost-effective cloud services designed to grow alongside your business.",
      icon: <Cloud className="w-12 h-12 text-indigo-600 mb-4" />,
    },
    {
      title: "Product Engineering",
      description:
        "End-to-end product design and development with agile practices and innovative technologies.",
      icon: <Rocket className="w-12 h-12 text-indigo-600 mb-4" />,
    },
    {
      title: "Cybersecurity",
      description:
        "Protect your digital assets with enterprise-grade security strategies and continuous monitoring.",
      icon: <Shield className="w-12 h-12 text-indigo-600 mb-4" />,
    },
    {
      title: "24/7 Support & Maintenance",
      description:
        "We ensure your systems remain up-to-date, optimized, and running smoothly, around the clock.",
      icon: <Headphones className="w-12 h-12 text-indigo-600 mb-4" />,
    },
  ];

  return (
    <div className="w-full bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[40vh] flex flex-col justify-center items-center bg-gradient-to-r from-teal-300 to-purple-500 text-white text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Our Services</h1>
        <p className="text-lg md:text-xl max-w-3xl">
          At <span className="font-semibold">ReconCraft</span>, we deliver
          world-class solutions that combine innovation, technology, and human
          expertise to help businesses scale faster.
        </p>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 md:px-20 bg-pink-50">
        <h2 className="text-4xl font-bold text-indigo-700 mb-12 text-center">
          What We Offer
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 bg-sky-100 shadow-lg rounded-2xl text-center hover:scale-105 transition transform duration-300"
            >
              <div className="flex justify-center">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 md:px-20 bg-teal-100 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold text-indigo-700 mb-6">
            Why Choose ReconCraft?
          </h2>
          <p className="text-lg leading-relaxed text-gray-700">
            Our team blends innovation, strategy, and execution to deliver
            high-impact results. With a client-first mindset, we ensure every
            project aligns with your vision and drives measurable business
            outcomes.
          </p>
        </div>
        <div className="w-full h-80 rounded-2xl shadow-lg overflow-hidden">
          <img
            src={ReconWhy1} // ✅ Updated with local image
            alt="Why Choose Us"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-10 px-6 md:px-20 text-center bg-indigo-500 text-white">
        <h2 className="text-4xl font-bold mb-6">Let’s Build the Future Together</h2>
        <p className="text-lg mb-8">
          Discover how our services can accelerate your business growth.
        </p>
        <a
          href="/contact"
          className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold hover:bg-yellow-200 transition"
        >
          Get in Touch
        </a>
      </section>
    </div>
  );
};

export default Services;
