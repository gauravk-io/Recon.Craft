import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import LogoImage from '../assets/Logo_ref3.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoverLogo, setHoverLogo] = useState(false);
  const logoRef = useRef(null);
  const [center, setCenter] = useState({ x: 0, y: 0 });

  const navItems = [
    'Home',
    'About Us',
    'Services',
    'Projects',
    'Process',
    'Estimate',
    'Testimonials',
    'Contact',
  ];

  const orbitParticles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    radius: 50 + Math.random() * 30,
    size: 2 + Math.random() * 3,
    speed: 5 + Math.random() * 3,
    angleOffset: (i * 30) % 360,
  }));

  const sparkles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: 1 + Math.random() * 2,
    x: Math.random() * 200 - 100,
    y: Math.random() * 60 - 30,
    duration: 3 + Math.random() * 3,
  }));

  const shapes = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    size: 10 + Math.random() * 15,
    xOffset: (Math.random() * 120 + 100) * (i % 2 === 0 ? -1 : 1),
    yOffset: Math.random() * 40 - 20,
    rotate: Math.random() * 360,
    speed: 4 + Math.random() * 3,
  }));

  useEffect(() => {
    if (logoRef.current) {
      const rect = logoRef.current.getBoundingClientRect();
      setCenter({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    }
    const handleResize = () => {
      if (logoRef.current) {
        const rect = logoRef.current.getBoundingClientRect();
        setCenter({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [logoRef.current]);

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-700 text-gray-900 shadow-md relative overflow-hidden">
      {/* Background Glow & Floating Shapes */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none z-0">
        <motion.div
          className="w-70 h-42 rounded-full bg-gradient-to-r from-white via-sky-300 to-white opacity-50"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        />
        {shapes.map(s => (
          <motion.div
            key={s.id}
            className="absolute border border-white/80"
            style={{
              width: s.size * 2,
              height: s.size * 2,
              top: center.y + s.yOffset,
              left: center.x + s.xOffset,
              transform: `rotate(${s.rotate}deg)`,
            }}
            animate={{ rotate: [s.rotate, s.rotate + 360] }}
            transition={{ repeat: Infinity, duration: s.speed, ease: 'linear' }}
          />
        ))}
      </div>

      {/* Orbiting particles and sparkles */}
      <div className="absolute w-full h-full top-0 left-0 z-10 pointer-events-none">
        {orbitParticles.map(p => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-white"
            style={{
              width: p.size,
              height: p.size,
              top: center.y || 0,
              left: center.x || 0,
              marginLeft: -p.size / 2,
              marginTop: -p.size / 2,
              boxShadow: '0 0 6px rgba(255,255,255,0.5)',
            }}
            animate={{
              rotate: hoverLogo ? [0, 360] : 0,
              x: [0, p.radius * Math.cos((p.angleOffset * Math.PI) / 180)],
              y: [0, p.radius * Math.sin((p.angleOffset * Math.PI) / 180)],
            }}
            transition={{
              repeat: hoverLogo ? Infinity : 0,
              repeatType: 'loop',
              duration: p.speed,
              ease: 'linear',
            }}
          />
        ))}
        {sparkles.map(s => (
          <motion.div
            key={s.id}
            className="absolute rounded-full bg-white"
            style={{
              width: s.size,
              height: s.size,
              top: center.y || 0,
              left: center.x || 0,
              marginLeft: -s.size / 2,
              marginTop: -s.size / 2,
              opacity: 0.8,
            }}
            animate={{
              x: [s.x, s.x + Math.random() * 20 - 10, s.x],
              y: [s.y, s.y + Math.random() * 10 - 5, s.y],
              opacity: [0.8, 0.3, 0.8],
            }}
            transition={{
              repeat: Infinity,
              repeatType: 'loop',
              duration: s.duration,
              ease: 'easeInOut',
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Top: Logo + Text */}
      <div
        ref={logoRef}
        className="w-full px-5 py-4 border-b border-white/20 flex items-center justify-center gap-4 relative z-20"
        onMouseEnter={() => setHoverLogo(true)}
        onMouseLeave={() => setHoverLogo(false)}
      >
        <motion.img
          src={LogoImage}
          alt="Logo"
          className="w-10 h-16 md:w-20"
          animate={{ y: [0, -3, 0, 3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.05 }}
        />
        <div className="flex flex-col items-start">
          <motion.span
            className="text-4xl md:text-5xl font-extrabold text-yellow-300 tracking-wide drop-shadow-lg whitespace-nowrap"
            style={{ fontFamily: "'Monoton', cursive" }}
            animate={{ y: [0, -3, 0, 3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.05 }}
          >
            RECON
          </motion.span>
          <motion.span
            className="text-2xl md:text-3xl font-bold text-yellow-400 tracking-wider whitespace-nowrap"
            style={{ fontFamily: "'Pacifico', cursive" }}
            animate={{ y: [0, -2, 0, 2, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            Craft
          </motion.span>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="w-full px-5 py-3 bg-indigo-300 flex items-center justify-between text-sm font-medium relative z-20">
        {/* ✅ Desktop Menu */}
        <nav className="hidden md:flex flex-wrap gap-4">
          {navItems.map(item => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.1, textShadow: '0 0 6px rgba(0,0,0,0.2)' }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="relative"
            >
              <Link
                to={
                  item === 'Home'
                    ? '/'
                    : item === 'About Us'
                    ? '/about-us'
                    : `/${item.toLowerCase().replace(/\s+/g, '-')}`
                }
                className="relative text-black hover:text-gray-500 transition-colors"
              >
                {item}
              </Link>
              <motion.span
                className="absolute left-0 -bottom-1 w-full h-0.5 bg-black origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              />
            </motion.div>
          ))}
        </nav>

        {/* ✅ Desktop: Contact + Auth */}
        <div className="hidden md:flex items-center gap-3 flex-nowrap">
          <motion.a
            href="tel:+919876543210"
            className="text-black hover:text-gray-700 transition-colors text-sm whitespace-nowrap"
          >
            📞 +91 99999 99999
          </motion.a>

          <motion.a
            href="mailto:contact@reconcraft.com"
            className="text-black hover:text-gray-700 transition-colors text-sm whitespace-nowrap"
          >
            ✉️ info@reconcraft.com
          </motion.a>

          <Link
            to="/login"
            className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-lg font-bold hover:bg-yellow-200 transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-pink-400 text-gray-900 px-3 py-1 rounded-lg font-bold hover:bg-pink-200 transition"
          >
            Sign Up
          </Link>
        </div>

        {/* ✅ Mobile: Hamburger + Auth + Contact */}
        <div className="flex md:hidden items-start justify-between w-full">
          {/* Hamburger */}
          <button
            className="text-black mt-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Auth + Contact stacked */}
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-2">
              <Link
                to="/login"
                className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-lg font-bold text-xs"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-pink-400 text-gray-900 px-3 py-1 rounded-lg font-bold text-xs"
              >
                Sign Up
              </Link>
            </div>
            <div className="flex flex-col items-end text-xs text-black">
              <a href="tel:+9199999 99999">📞 +91 99999 99999</a>
              <a href="mailto:contact@reconcraft.com">✉️ info@reconcraft.com</a>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Removed separate mobile contact row */}

      {/* ✅ Mobile Menu (Nav Links Only) */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4 }}
            className="fixed top-0 right-0 h-full w-2/3 bg-[#174298] md:hidden shadow-lg z-40"
          >
            <div className="flex flex-col gap-6 p-6 text-sm font-medium">
              {navItems.map(item => (
                <Link
                  key={item}
                  to={
                    item === 'Home'
                      ? '/'
                      : item === 'About Us'
                      ? '/about-us'
                      : `/${item.toLowerCase().replace(/\s+/g, '-')}`
                  }
                  className="text-white hover:text-yellow-300 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
