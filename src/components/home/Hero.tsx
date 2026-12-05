"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ImageFallback } from '@/components/ui/ImageFallback';

export const Hero = () => {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-4 pb-16">
      <div className="max-w-[1380px] mx-auto bg-brand-black rounded-[40px] overflow-hidden p-8 md:p-12 lg:p-20 relative shadow-2xl shadow-black/20">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
          
          {/* Left Side */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-brand-blue border border-white/10 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Next-Gen Advertising & Print
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-[76px] font-medium leading-[1.1] tracking-tight text-white">
              Make your brand <br/>
              <span className="relative inline-block">
                <span className="relative z-10 text-brand-blue font-serif italic pr-4">impossible</span>
                <svg className="absolute w-full h-4 -bottom-1 left-0 text-brand-blue opacity-50 z-0" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,10 C30,20 70,0 100,10" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
              to ignore
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
              We design, print, and fabricate high-impact physical advertising products that transform spaces and elevate enterprise brands.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link 
                href="/get-a-quote"
                className="bg-brand-blue text-white font-bold rounded-full px-8 py-4 inline-flex items-center justify-center gap-2 hover:bg-white hover:text-brand-navy transition-all shadow-lg shadow-brand-blue/30"
              >
                <span>Get Instant Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                href="/services"
                className="bg-white/10 hover:bg-white/20 text-white font-bold rounded-full px-8 py-4 inline-flex items-center justify-center border border-white/15 transition-all"
              >
                Explore Services
              </Link>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 pt-2">
              <div className="flex items-center gap-2 text-sm text-gray-300 font-medium">
                <div className="w-5 h-5 rounded-full bg-brand-blue flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                High Precision Printing
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300 font-medium">
                <div className="w-5 h-5 rounded-full bg-brand-blue flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                Fast Turnaround Execution
              </div>
            </div>
          </motion.div>
          
          {/* Right Side */}
          <div className="relative h-[500px] lg:h-[600px] w-full mt-8 lg:mt-0 flex justify-center lg:justify-end">
            
            {/* Main Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute right-0 top-0 w-[90%] h-[90%] bg-gray-200 rounded-[32px] overflow-hidden border-4 border-brand-black shadow-2xl"
            >
              <ImageFallback 
                src="/images/hero-showcase.jpg" 
                alt="Advertising and printing showcase" 
                className="w-full h-full object-cover"
                decoding="async"
                loading="eager"
              />
            </motion.div>

            {/* Floating Top Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute top-10 left-0 bg-white/10 backdrop-blur-md border border-white/20 p-3 px-5 rounded-full flex items-center gap-3 shadow-xl"
            >
              <div className="w-6 h-6 rounded-full bg-brand-blue flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <span className="text-white font-semibold text-sm">99% Success Rate</span>
            </motion.div>

            {/* Floating Bottom Card 1 */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute bottom-10 left-0 lg:-left-10 bg-white p-6 rounded-[24px] shadow-2xl border border-gray-100 max-w-[200px]"
            >
              <div className="text-4xl font-bold text-brand-navy mb-1">349+</div>
              <p className="text-xs text-gray-500 font-medium leading-tight mb-4">More than 349+ satisfied client received incredible</p>
              <div className="flex -space-x-3">
                <ImageFallback src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100" fallbackSrc="/images/avatar-placeholder.svg" alt="Client 1" loading="lazy" decoding="async" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                <ImageFallback src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" fallbackSrc="/images/avatar-placeholder.svg" alt="Client 2" loading="lazy" decoding="async" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                <ImageFallback src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100" fallbackSrc="/images/avatar-placeholder.svg" alt="Client 3" loading="lazy" decoding="async" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                <div className="w-8 h-8 rounded-full border-2 border-white bg-brand-light flex items-center justify-center text-xs font-bold text-brand-navy">+</div>
              </div>
            </motion.div>

            {/* Floating Bottom Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute bottom-0 right-10 bg-white p-6 rounded-[24px] shadow-2xl border border-gray-100 w-[220px]"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-bold text-brand-navy">Statistic Growth</span>
                <span className="text-xs text-gray-400">Day v</span>
              </div>
              <div className="flex items-end justify-between h-20 gap-2">
                <div className="w-full bg-brand-blue/20 rounded-t-sm h-[30%]"></div>
                <div className="w-full bg-brand-blue rounded-t-sm h-[80%]"></div>
                <div className="w-full bg-brand-blue/20 rounded-t-sm h-[50%]"></div>
                <div className="w-full bg-brand-blue/20 rounded-t-sm h-[40%]"></div>
                <div className="w-full bg-brand-blue/20 rounded-t-sm h-[70%]"></div>
                <div className="w-full bg-brand-blue/20 rounded-t-sm h-[90%]"></div>
                <div className="w-full bg-brand-blue/20 rounded-t-sm h-[60%]"></div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};
