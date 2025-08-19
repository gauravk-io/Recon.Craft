import React from 'react';
import { Link } from 'react-router-dom';
import LogoImage from '../assets/Logo_ref3.png';

// ✅ Lucide icons
import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from 'lucide-react';

const Footer = () => (
  <footer className="bg-slate-800 text-gray-200 pt-6 pb-6 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

      {/* Brand + About */}
      <div className="space-y-4">
        <img src={LogoImage} alt="Recon Craft Logo" className="w-14 mx-auto sm:mx-0" />
        <p className="text-sm leading-relaxed">
          ReconCraft is all about <span className="font-semibold text-yellow-300">Building Smarter </span> 
          with Clarity, Efficiency & a Personal Touch.  
          We bring your vision to life with trust and innovation.
        </p>
        {/* Social Icons */}
        <div className="flex gap-4 mt-4">
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            <Facebook size={20} />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            <Linkedin size={20} />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            <Instagram size={20} />
          </a>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="text-lg text-yellow-300 font-semibold mb-3">Quick Links</h4>
        <ul className="space-y-2 text-sm">
          {['Home','About Us','Services','Projects','Process','Estimate','Testimonials','Contact'].map(item => (
            <li key={item}>
              <Link
                to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="hover:text-white transition-colors"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Services */}
      <div>
        <h4 className="text-lg text-yellow-300 font-semibold mb-3">Our Services</h4>
        <ul className="space-y-2 text-sm">
          <li>🏗 Residential Construction</li>
          <li>🏢 Commercial Projects</li>
          <li>🎨 Interior Design</li>
          <li>📐 Renovation & Remodeling</li>
          <li>🛠 Custom Home Solutions</li>
        </ul>
      </div>

      {/* Contact / Address */}
      <div>
        <h4 className="text-lg text-yellow-300 font-semibold mb-3">Contact Us</h4>
        <div className="space-y-2 text-sm">
          <p className="flex items-center gap-2"><Phone size={16}/> +91 99999 99999</p>
          <p className="flex items-center gap-2"><Mail size={16}/> info@reconcraft.com</p>
          <p className="flex items-start gap-2"><MapPin size={16}/> 1094, 2nd floor, Oahfeo Workspaces, Sec-46, Gurugram, Haryana, India</p>
        </div>

        {/* Newsletter */}
        <div className="mt-4">
          <p className="text-md mb-2 text-teal-400">Subscribe to our newsletter</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="px-3 py-2 text-sm w-full rounded-l-md border-none focus:ring-2 focus:ring-yellow-400 text-teal-900 text-bold placeholder-teal-700 bg-slate-200"
            />
            <button className="bg-yellow-500 text-slate-900 px-4 rounded-r-md text-sm font-semibold hover:bg-yellow-300">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="max-w-7xl mx-auto border-t border-gray-600 mt-10 pt-4 text-xs flex flex-col sm:flex-row justify-between items-center gap-2">
      <p>&copy; {new Date().getFullYear()} Recon Craft. All rights reserved.</p>
      <div className="flex gap-4">
        <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
        <Link to="/terms" className="hover:text-white">Terms of Use</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
