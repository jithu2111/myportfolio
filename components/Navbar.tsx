'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Expertise', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md border-b border-secondary/10 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 relative flex justify-between items-center">

          {/* Desktop Left: Logo */}
          <div className="flex items-center z-10">
            <a href="#" className="group font-display font-bold text-2xl tracking-tighter flex items-center gap-1 text-dark">
              PRAJEETH<span className="text-accent text-4xl leading-none mb-2">.</span>
            </a>
          </div>

          {/* Desktop Center: Links */}
          <div className="hidden md:flex gap-12 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold uppercase tracking-widest text-secondary hover:text-accent transition-colors relative group"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Right: Action */}
          <div className="hidden md:flex justify-end items-center">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}
              className="px-6 py-2 text-sm font-bold border-2 border-dark text-dark hover:bg-dark hover:text-white transition-all"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-dark z-50"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-30 bg-white flex flex-col items-center justify-center gap-8 md:hidden"
        >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-display font-bold text-dark hover:text-accent"
              >
                {link.name}
              </a>
            ))}
             <button
              onClick={() => {
                  setMobileMenuOpen(false);
                  document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'});
              }}
              className="mt-8 px-8 py-4 font-bold bg-accent text-white shadow-lg shadow-accent/30"
            >
              Let's Talk
            </button>
        </motion.div>
      )}
    </>
  );
};

export default Navbar;