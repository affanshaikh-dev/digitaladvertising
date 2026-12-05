"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export const About = () => {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1000px] mx-auto text-center">
        
        <motion.h2 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.03 }
            }
          }}
          className="text-4xl md:text-5xl lg:text-[56px] font-medium leading-[1.2] text-brand-navy mb-20 tracking-tight flex flex-wrap justify-center gap-x-[0.3em]"
        >
          {"Our flexible team has a wide range of skills, which lets us look at projects from a complete point of view that combines creativity and usefulness.".split(" ").map((word, i) => (
            <motion.span 
              key={i} 
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 100 } }
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center text-left pt-10 border-t border-gray-100">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-2 md:col-span-1"
          >
            <h3 className="text-xl font-bold text-brand-navy mb-4 pr-4">Bring in targeted visitors and increase sales.</h3>
            <Link href="/contact" className="inline-block text-sm font-semibold text-brand-navy border border-gray-300 rounded-full px-5 py-2 hover:bg-brand-navy hover:text-white transition-all">
              Contact Us
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-5xl lg:text-6xl font-light text-brand-navy mb-2 flex items-start">
              15<span className="text-brand-blue text-4xl mt-1 font-bold">+</span>
            </div>
            <div className="text-gray-500 font-medium text-sm">Year Experience</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="text-5xl lg:text-6xl font-light text-brand-navy mb-2 flex items-start">
              10K<span className="text-brand-blue text-4xl mt-1 font-bold">+</span>
            </div>
            <div className="text-gray-500 font-medium text-sm">Total Projects</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="text-5xl lg:text-6xl font-light text-brand-navy mb-2 flex items-start">
              50<span className="text-brand-blue text-4xl mt-1 font-bold">+</span>
            </div>
            <div className="text-gray-500 font-medium text-sm">Professional Team</div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
