// AboutUs.jsx
import React from "react";
import { Users, Target, Lightbulb, Award } from "lucide-react";

// Importing images from assets folder
import abhinavImg from "../assets/CEO.jpeg";
import deepakImg from "../assets/COO.jpeg";
import santoshImg from "../assets/Advisor.jpeg";
import kanwalImg from "../assets/Director.jpeg";
import neerajImg from "../assets/Architect.jpeg";
import whoWeAreImg from "../assets/AboutUs_ref1.jpeg";

const AboutUs = () => {
  return (
    <div className="w-full bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[40vh] flex flex-col justify-center items-center bg-gradient-to-r from-teal-300 to-purple-500 text-white text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">About Us</h1>
        <p className="text-lg md:text-xl max-w-3xl">
          At <span className="font-semibold">ReconCraft</span>, we redefine how
          businesses innovate, grow, and thrive with cutting-edge technology,
          human-centered design, and customer-first strategies.
        </p>
      </section>

      {/* Who We Are */}
      <section className="py-20 px-6 md:px-20 bg-pink-50 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold text-indigo-700 mb-6">Who We Are</h2>
          <p className="text-lg leading-relaxed text-gray-700">
            After spending several years in the design, construction and allied industries in the real-estate eco-system, we understood the pain points of plot owners/ property buyers and investors. Our team comprises of professionals with decades of experience in product design, technology, architectural & civil along with interiors. It soon became obvious that it would make sense to help our clients see beyond the walls and floor plans and be there with them from the get-go.
            By blending strategy, creativity, and
            engineering, we deliver impactful solutions that transform
            industries worldwide.
          </p>
        </div>
        <div className="w-full h-80 rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105">
          <img
            src={whoWeAreImg}
            alt="Who We Are"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6 md:px-20 bg-teal-50 grid md:grid-cols-2 gap-10">
        {[{
          icon: <Target className="w-12 h-12 text-indigo-600 mb-4" />,
          title: "Our Mission",
          description:
            "To empower businesses with innovative solutions that drive growth, efficiency, and customer satisfaction.",
        },{
          icon: <Lightbulb className="w-12 h-12 text-indigo-600 mb-4" />,
          title: "Our Vision",
          description:
            "To become a global leader in enterprise solutions by helping organizations achieve operational excellence and customer delight.",
        }].map((item, idx) => (
          <div
            key={idx}
            className="p-8 bg-orange-200 shadow-lg rounded-2xl transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
          >
            {item.icon}
            <h3 className="text-2xl font-bold text-indigo-700 mb-4">{item.title}</h3>
            <p className="text-lg leading-relaxed text-gray-900">{item.description}</p>
          </div>
        ))}
      </section>

      {/* Core Values */}
      <section className="py-20 px-6 bg-pink-50 md:px-20">
        <h2 className="text-4xl font-bold text-indigo-700 mb-12 text-center">
          Our Core Values
        </h2>
        <div className="bg-yellow-200 grid md:grid-cols-3 gap-8">
          {[
            { icon: <Lightbulb className="w-10 h-10 text-indigo-600 mx-auto mb-4" />, title: "Innovation", description: "We embrace creativity and drive continuous improvement." },
            { icon: <Award className="w-10 h-10 text-indigo-600 mx-auto mb-4" />, title: "Integrity", description: "We believe in transparency, honesty, and accountability." },
            { icon: <Users className="w-10 h-10 text-indigo-600 mx-auto mb-4" />, title: "Excellence", description: "We strive to deliver the highest quality in everything we do." },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-6 bg-yellow-100 shadow-lg rounded-xl text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
            >
              {item.icon}
              <h3 className="font-bold text-xl mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6 md:px-20 bg-sky-50">
        <h2 className="text-4xl font-bold text-indigo-700 mb-12 text-center">
          Our Journey
        </h2>
        <div className="relative border-l-4 border-indigo-600 pl-6 space-y-12">
          {[
            { year: "2018 – The Beginning", desc: "ReconCraft was founded with a vision to redefine how businesses embrace technology." },
            { year: "2020 – Scaling Up", desc: "Expanded globally with key partnerships across multiple industries." },
            { year: "2023 – Industry Recognition", desc: "Recognized as one of the fastest-growing enterprise solution providers." },
          ].map((item, idx) => (
            <div key={idx}>
              <h3 className="text-xl font-semibold text-indigo-700">{item.year}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 px-6 bg-pink-50 md:px-20">
        <h2 className="text-4xl font-bold text-indigo-700 mb-12 text-center">
          Our Leadership Team
        </h2>

        {[[
          { img: abhinavImg, name: "Abhinav Mukherjee", role: "Founder & CEO", desc: "Alumnus of IIM Calcutta, B.E (E&T) from NMU with 15+ years into strategy consulting, manufacturing and plant operations, pricing, revenue generation, product design and development spanning real estate, electrical switchgear, fire safety and electronic security." },
          { img: deepakImg, name: "Deepak Jha", role: "Co-Founder & COO", desc: "Alumnus of Symbiosis, Pune. Growth leader with 15+ years in Business Development, People Mgmt, Strategic Account Mgmt, CRM, Project Planning and Execution spanning across Real Estate, Construction, Property Mgmt, Facility Mgmt, On Demand Utility Services, Retail etc." },
          { img: santoshImg, name: "Santosh Jha", role: "Advisor", desc: "Alumnus of FMS New Delhi, B.Arch from IIT Kharagpur with nearly 2 decades in asset management, advisory services, deal sourcing, investment analysis, due-diligence, land acquisition, liaising, project management and asset monetization." }
        ],[
          { img: kanwalImg, name: "Kanwal Jeet Sikka", role: "Director - Projects", desc: "B.E (Mechanical) from Kurukshetra University with 20+ years in the Real Estate project management, execution, consultancy, advisory and process excellence. Serial entrepreneur and angel investor." },
          { img: neerajImg, name: "Neeraj Prasad", role: "Principal Architect", desc: "B.Arch from IIT Roorkee. 3 decades of delivering innovative and sustainable solutions with in-depth knowledge in construction norms bringing highest professional standards in execution blending creativity, technical expertise and integrity earning reputation as a thought leader." }
        ]].map((row, rIdx) => (
          <div key={rIdx} className={`grid ${row.length===3 ? "md:grid-cols-3" : "md:grid-cols-2"} gap-10 mb-10 justify-center`}>
            {row.map((member, idx) => (
              <div key={idx} className="p-6 bg-sky-50 shadow-lg rounded-xl text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-28 h-28 mx-auto rounded-full mb-4 object-cover transform transition duration-300 hover:scale-110"
                />
                <h3 className="font-extrabold text-lg">{member.name}</h3>
                <p className="font-bold text-gray-500">{member.role}</p>
                <p className="text-gray-500 text-sm mt-2">{member.desc}</p>
              </div>
            ))}
          </div>
        ))}
      </section>

      {/* Call to Action */}
      <section className="py-10 px-6 md:px-20 text-center bg-indigo-500 text-white">
        <h2 className="text-4xl font-bold mb-6">Ready to Collaborate?</h2>
        <p className="text-lg mb-8">Let’s build something extraordinary together.</p>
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

export default AboutUs;
