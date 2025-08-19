import React from "react";
import { Link } from "react-router-dom"; // ✅ Import Link

const Hero = () => {
  return (
    <section className="w-full bg-sky-100 text-gray-800 py-16 px-5">
      <div className="max-w-5xl mx-auto">
        {/* Light pink box starts here */}
        <div className="bg-white rounded-xl shadow-md p-10 text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-black-600 tracking-tight">
            Build Smarter with Recon Craft
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
            Expert design and construction with clarity, efficiency, and a
            personal touch—every step of the way.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            {/* ✅ Changed from <a> to <Link> */}
            <Link
              to="/estimate"
              className="bg-teal-500 text-white font-semibold px-6 py-3 rounded-full hover:bg-teal-800 hover:scale-105 transform transition duration-300"
            >
              Request a Quote
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
            <div className="bg-red-400 p-4 rounded-lg shadow-sm transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
              <h3 className="text-2xl font-bold text-gray-800">89+</h3>
              <p className="text-gray-900">Homes Delivered</p>
            </div>
            <div className="bg-red-400 p-4 rounded-lg shadow-sm transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
              <h3 className="text-2xl font-bold text-gray-800">59+</h3>
              <p className="text-gray-900">Active Projects</p>
            </div>
            <div className="bg-red-400 p-4 rounded-lg shadow-sm transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
              <h3 className="text-2xl font-bold text-gray-800">35+</h3>
              <p className="text-gray-900">Architects & Engineers</p>
            </div>
          </div>
        </div>
        {/* Light pink box ends here */}
      </div>
    </section>
  );
};

export default Hero;
