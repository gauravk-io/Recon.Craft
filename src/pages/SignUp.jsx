import React from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock, Phone } from "lucide-react";

const SignUp = () => {
  return (
    <div className="w-full bg-red-100 text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[40vh] flex flex-col justify-center items-center bg-gradient-to-r from-teal-300 to-purple-500 text-white text-center px-6 shadow-lg">
        <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg mb-3">
          Create Your ReconCraft Account
        </h1>
        <p className="text-lg md:text-xl max-w-2xl opacity-90">
          Unlock personalized services, premium features, and seamless project tracking.
        </p>
      </section>

      {/* Signup Form Section */}
      <section className="py-20 px-6 md:px-12 flex justify-center">
        <motion.div
          className="w-full max-w-lg bg-sky-100 rounded-3xl shadow-2xl border border-gray-100 p-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-teal-500 to-purple-600 bg-clip-text text-transparent">
            Sign Up
          </h2>

          <form className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Full Name
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg p-3 focus-within:ring-2 focus-within:ring-purple-400 transition">
                <User className="w-5 h-5 text-purple-500 mr-2" />
                <input
                  type="text"
                  placeholder="Abc Xyz"
                  className="w-full outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Email
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg p-3 focus-within:ring-2 focus-within:ring-teal-400 transition">
                <Mail className="w-5 h-5 text-teal-500 mr-2" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Phone Number
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg p-3 focus-within:ring-2 focus-within:ring-purple-400 transition">
                <Phone className="w-5 h-5 text-purple-500 mr-2" />
                <input
                  type="tel"
                  placeholder="9876543210"
                  className="w-full outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Password
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg p-3 focus-within:ring-2 focus-within:ring-purple-400 transition">
                <Lock className="w-5 h-5 text-purple-500 mr-2" />
                <input
                  type="password"
                  placeholder="Enter Password"
                  className="w-full outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Confirm Password
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg p-3 focus-within:ring-2 focus-within:ring-teal-400 transition">
                <Lock className="w-5 h-5 text-teal-500 mr-2" />
                <input
                  type="password"
                  placeholder="Re-enter Password"
                  className="w-full outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="bg-gradient-to-r from-teal-400 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:from-purple-500 hover:to-teal-400 transition w-full"
            >
              Create Account
            </motion.button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="mx-3 text-gray-500 text-sm">or</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          {/* Social Sign Up */}
          <div className="flex gap-4 justify-center">
            <button className="w-1/2 py-3 rounded-lg border border-gray-300 hover:bg-gray-200 transition font-medium">
              Google
            </button>
            <button className="w-1/2 py-3 rounded-lg border border-gray-300 hover:bg-gray-200 transition font-medium">
              Facebook
            </button>
          </div>

          {/* Already have account */}
          <p className="text-center text-gray-800 mt-6">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-purple-600 font-semibold hover:underline"
            >
              Log In
            </a>
          </p>
        </motion.div>
      </section>
    </div>
  );
};

export default SignUp;
