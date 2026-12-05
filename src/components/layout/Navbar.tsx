"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '@/image/global-logo.png';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Dropdown states
  const [servicesOpen, setServicesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const digitalServices = [
    "Flex Printing", "Star Flex Printing", "Vinyl Printing", 
    "Eco-Solvent Printing", "UV Eco Printing", "High-Resolution Digital Printing"
  ];
  
  const displayServices = [
    "Standee Printing", "Roll-Up Standees", "Outdoor Branding", 
    "Shop Branding", "Event Branding", "Hoarding & Banner Printing"
  ];

  const createSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 lg:px-8 ${isScrolled ? 'pt-4' : 'pt-6'}`}
    >
      <div className={`max-w-[1380px] mx-auto bg-white/95 backdrop-blur-md rounded-full border border-gray-200 transition-all duration-300 ${isScrolled ? 'shadow-lg shadow-black/5 py-3 px-6' : 'shadow-sm py-4 px-8'}`}>
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 z-50">
            <Image src={logoImg} alt="Global Logo" width={120} height={40} className="h-10 w-auto object-contain" priority />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-6">
            <Link href="/" className="text-sm font-bold text-brand-navy hover:text-brand-blue transition-colors">Home</Link>
            <Link href="/about" className="text-sm font-bold text-gray-500 hover:text-brand-blue transition-colors">About Us</Link>
            
            {/* Services Dropdown (Mega Menu) */}
            <div 
              className="relative group h-full flex items-center"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-bold text-gray-500 hover:text-brand-blue transition-colors py-2">
                Services <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-[500px] bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 p-6 flex gap-6"
                  >
                    <div className="flex-1">
                      <div className="text-brand-navy font-bold text-xs uppercase tracking-wider mb-3 px-4">Digital Printing</div>
                      <ul className="space-y-1">
                        {digitalServices.map(service => (
                          <li key={service}>
                            <Link href={`/services/${createSlug(service)}`} className="block px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-brand-blue rounded-xl transition-colors">
                              {service}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="w-px bg-gray-100"></div>
                    <div className="flex-1">
                      <div className="text-brand-navy font-bold text-xs uppercase tracking-wider mb-3 px-4">Display & Branding</div>
                      <ul className="space-y-1">
                        {displayServices.map(service => (
                          <li key={service}>
                            <Link href={`/services/${createSlug(service)}`} className="block px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-brand-blue rounded-xl transition-colors">
                              {service}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/industries" className="text-sm font-bold text-gray-500 hover:text-brand-blue transition-colors">Industries</Link>
            
            {/* Our Work Dropdown */}
            <div 
              className="relative group h-full flex items-center"
              onMouseEnter={() => setCompanyOpen(true)}
              onMouseLeave={() => setCompanyOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-bold text-gray-500 hover:text-brand-blue transition-colors py-2">
                Our Work <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <AnimatePresence>
                {companyOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 p-4"
                  >
                    <ul className="space-y-1">
                      <li><Link href="/machines" className="block px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-brand-blue rounded-xl transition-colors">Our Machines</Link></li>
                      <li><Link href="/projects" className="block px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-brand-blue rounded-xl transition-colors">Our Projects</Link></li>
                      <li><Link href="/testimonials" className="block px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-brand-blue rounded-xl transition-colors">Testimonials</Link></li>
                      <li><Link href="/clients" className="block px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-brand-blue rounded-xl transition-colors">Our Clients</Link></li>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/blog" className="text-sm font-bold text-gray-500 hover:text-brand-blue transition-colors">Blog</Link>
            <Link href="/contact" className="text-sm font-bold text-gray-500 hover:text-brand-blue transition-colors">Contact</Link>
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link href="/get-a-quote" className="hidden lg:flex text-sm font-bold bg-brand-blue text-white rounded-full px-6 py-2.5 hover:bg-brand-navy transition-all hover:scale-105 shadow-md shadow-brand-blue/20">
              Get A Quote
            </Link>
            
            <button 
              className="xl:hidden text-brand-navy z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-40 xl:hidden flex flex-col pt-28 px-6 pb-8 overflow-y-auto"
          >
            <nav className="flex flex-col gap-6 text-xl font-bold mb-8">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
              <div className="space-y-4">
                <div className="text-brand-blue font-bold">Services</div>
                <div className="pl-4 space-y-6">
                  <div>
                    <div className="text-brand-navy font-bold text-sm uppercase tracking-wider mb-3">Digital Printing</div>
                    <div className="grid grid-cols-1 gap-2 text-base font-semibold text-gray-500">
                      {digitalServices.map(s => <Link key={s} href={`/services/${createSlug(s)}`} onClick={() => setMobileMenuOpen(false)}>{s}</Link>)}
                    </div>
                  </div>
                  <div>
                    <div className="text-brand-navy font-bold text-sm uppercase tracking-wider mb-3">Display & Branding</div>
                    <div className="grid grid-cols-1 gap-2 text-base font-semibold text-gray-500">
                      {displayServices.map(s => <Link key={s} href={`/services/${createSlug(s)}`} onClick={() => setMobileMenuOpen(false)}>{s}</Link>)}
                    </div>
                  </div>
                </div>
              </div>
              <Link href="/industries" onClick={() => setMobileMenuOpen(false)}>Industries</Link>
              <Link href="/machines" onClick={() => setMobileMenuOpen(false)}>Our Machines</Link>
              <Link href="/projects" onClick={() => setMobileMenuOpen(false)}>Our Projects</Link>
              <Link href="/testimonials" onClick={() => setMobileMenuOpen(false)}>Testimonials</Link>
              <Link href="/clients" onClick={() => setMobileMenuOpen(false)}>Our Clients</Link>
              <Link href="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            </nav>
            <div className="mt-auto pt-8 border-t border-gray-100">
              <Link href="/get-a-quote" className="flex justify-center text-lg font-bold bg-brand-navy text-white rounded-full py-4" onClick={() => setMobileMenuOpen(false)}>
                Get A Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
