"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ImageFallback } from '@/components/ui/ImageFallback';

export const GetAQuote = () => {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1380px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-brand-blue rounded-[40px] overflow-hidden relative flex flex-col md:flex-row items-center justify-between p-12 md:p-20 shadow-2xl shadow-brand-blue/20"
        >
          {/* Background Graphic / Mesh */}
          <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-[50%] -right-[10%] w-[80%] h-[200%] bg-white/10 rotate-12 blur-3xl rounded-full mix-blend-overlay"></div>
          </div>

          <div className="relative z-10 max-w-2xl mb-12 md:mb-0">
            <span className="text-white/80 font-bold uppercase tracking-wider text-sm mb-3 block">
              Let's Work Together
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-[60px] font-medium text-white leading-tight mb-8 tracking-tight">
              Ready to make your brand impossible to ignore?
            </h2>
            <div className="flex flex-wrap items-center gap-4">
              <Link 
                href="/get-a-quote"
                className="inline-flex items-center gap-3 bg-white text-brand-navy rounded-full px-8 py-4 font-bold hover:scale-105 transition-transform shadow-lg shadow-black/10"
              >
                Request a Quote <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="/contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full px-7 py-4 font-bold transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="relative z-10 hidden md:block">
            {/* Creative Avatar / Image cluster */}
            <div className="relative w-64 h-64 rounded-full bg-white/20 backdrop-blur-sm border-8 border-white/10 flex items-center justify-center overflow-hidden">
               <ImageFallback src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" fallbackSrc="/images/avatar-placeholder.svg" alt="Team member" className="w-full h-full object-cover" />
            </div>
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-10 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</div>
              <div>
                <div className="text-sm font-bold text-brand-navy">Available Now</div>
                <div className="text-xs text-gray-500">Replies in 1hr</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
