import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Shared Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // ✅ imported footer

// Sections for Home Page
import Hero from "./components/Hero";
import About from "./components/About";
import Lookbooks from "./components/Lookbooks";
import Plans from "./components/Plans";
import Differentiater from "./components/Differentiater"; 
import BlogHighlights from "./components/Blogs";

// Individual Pages
import AboutUs from "./pages/AboutUs"; 
import Contact from "./pages/Contact";
import Services from "./pages/Services"; 
import Process from "./pages/Process";
import Estimate from "./pages/Estimate"; 
import Testimonials from "./pages/Testimonials"; 
import Projects from "./pages/Project";
import SignUp from "./pages/SignUp"; 
import Login from "./pages/Login"; 
import Privacy from "./pages/Privacy"; 
import TermsUse from "./pages/TermsUse";// ✅ new privacy page

const App = () => {
  return (
    <Router>
      {/* Navbar visible on all pages */}
      <Navbar />

      <Routes>
        {/* ✅ Home Page with Footer */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Differentiater />
              <Lookbooks />
              <Plans />
              <BlogHighlights />
              <Footer /> {/* Footer ONLY here */}
            </>
          }
        />

        {/* Other pages WITHOUT Footer */}
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/process" element={<Process />} />
        <Route path="/estimate" element={<Estimate />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/signup" element={<SignUp />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/privacy-policy" element={<Privacy />} /> {/* Privacy page */}
        <Route path="/terms" element={<TermsUse />} /> {/* Terms of Use page */}

        {/* Fallback route */}
      </Routes>
    </Router>
  );
};

export default App;
