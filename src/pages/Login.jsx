import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please fill in all fields");
      return;
    }

    const storedUser = localStorage.getItem("reconcraft_user");
    
    if (!storedUser) {
      alert("No account found. Please sign up first.");
      return;
    }

    const userData = JSON.parse(storedUser);

    if (userData.email === formData.email && userData.password === formData.password) {
      localStorage.setItem("reconcraft_logged_in", "true");
      alert("Login successful!");
      navigate("/");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="w-full bg-red-100 text-gray-900">
      <section className="relative w-full h-[40vh] flex flex-col justify-center items-center bg-gradient-to-r from-teal-300 to-purple-500 text-white text-center px-6 shadow-lg">
        <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg mb-3">
          Welcome Back to ReconCraft
        </h1>
        <p className="text-lg md:text-xl max-w-2xl opacity-90">
          Login to access your account, manage projects, and explore premium features.
        </p>
      </section>

      <section className="py-20 px-6 md:px-12 flex justify-center">
        <motion.div
          className="w-full max-w-lg bg-sky-100 rounded-3xl shadow-2xl border border-gray-100 p-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-teal-500 to-purple-600 bg-clip-text text-transparent">
            Log In
          </h2>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Email
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg p-3 focus-within:ring-2 focus-within:ring-teal-400 transition">
                <Mail className="w-5 h-5 text-teal-500 mr-2" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full outline-none bg-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Password
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg p-3 focus-within:ring-2 focus-within:ring-purple-400 transition">
                <Lock className="w-5 h-5 text-purple-500 mr-2" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter Password"
                  className="w-full outline-none bg-transparent"
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="bg-gradient-to-r from-teal-400 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:from-purple-500 hover:to-teal-400 transition w-full"
            >
              Log In
            </motion.button>
          </form>

          <div className="my-6 flex items-center">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="mx-3 text-gray-500 text-sm">or</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          <div className="flex gap-4 justify-center">
            <button className="w-1/2 py-3 rounded-lg border border-gray-300 hover:bg-gray-200 transition font-medium">
              Google
            </button>
            <button className="w-1/2 py-3 rounded-lg border border-gray-300 hover:bg-gray-200 transition font-medium">
              Facebook
            </button>
          </div>

          <p className="text-center text-gray-800 mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-purple-600 font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </motion.div>
      </section>
    </div>
  );
};

export default Login;
