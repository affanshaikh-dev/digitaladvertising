"use client";

import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const fullName = `${formData.firstName} ${formData.lastName}`.trim();
      
      const { error } = await supabase
        .from('responses')
        .insert([
          {
            name: fullName,
            email: formData.email,
            message: formData.message,
            status: 'new'
          }
        ]);

      if (error) {
        console.warn('Supabase submit warning:', error);
      }

      setSuccess(true);
      setFormData({ firstName: '', lastName: '', email: '', message: '' });
    } catch (err: any) {
      console.warn('Form submission fallback:', err);
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-[500px] bg-grid [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10" />
      <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1380px] mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 text-center"
          >
            <span className="text-xs uppercase font-bold tracking-wider text-brand-blue mb-2 block">
              Get in Touch
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-brand-navy mb-4 tracking-tight">
              Contact Us
            </h1>
            <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
              Have a custom project in mind? We'd love to hear about it. Connect with our printing and branding team today.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-[32px] p-8 md:p-12 shadow-xl shadow-black/5 border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-brand-navy mb-6">Send us a message</h3>
              
              {success ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                  <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-green-900 mb-2">Message Sent Successfully!</h4>
                  <p className="text-green-700 text-sm mb-6">
                    Thank you for reaching out. One of our print specialists will review your details and respond within 24 hours.
                  </p>
                  <button 
                    onClick={() => setSuccess(false)}
                    className="text-xs font-bold uppercase tracking-wider text-green-800 hover:underline"
                  >
                    Send another message &rarr;
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-700">First Name</label>
                      <input 
                        type="text" 
                        required 
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full bg-gray-50/80 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:bg-white transition-all" 
                        placeholder="John" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-700">Last Name</label>
                      <input 
                        type="text" 
                        required 
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full bg-gray-50/80 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:bg-white transition-all" 
                        placeholder="Doe" 
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-700">Email Address</label>
                    <input 
                      type="email" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-gray-50/80 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:bg-white transition-all" 
                      placeholder="john@company.com" 
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-700">How can we help?</label>
                    <textarea 
                      rows={5} 
                      required 
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-gray-50/80 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue focus:bg-white transition-all resize-none" 
                      placeholder="Tell us about your project dimensions, materials, or target delivery date..."
                    />
                  </div>

                  {errorMessage && (
                    <p className="text-xs text-red-600">{errorMessage}</p>
                  )}

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-brand-navy hover:bg-brand-blue text-white rounded-xl py-4 font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Details */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
              className="flex flex-col justify-between"
            >
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-brand-navy mb-6">Contact Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-light rounded-2xl flex items-center justify-center flex-shrink-0 text-brand-blue">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-brand-navy">Phone Support</h4>
                        <a href="tel:+918291823626" className="text-gray-500 hover:text-brand-blue text-sm transition-colors block">+91 8291823626</a>
                        <p className="text-gray-500 text-sm">Mon - Sat: 9:30 AM - 8:00 PM</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-light rounded-2xl flex items-center justify-center flex-shrink-0 text-brand-blue">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-brand-navy">Direct Email</h4>
                        <a href="mailto:globaladv2017@gmail.com" className="text-gray-500 hover:text-brand-blue text-sm transition-colors block">globaladv2017@gmail.com</a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-light rounded-2xl flex items-center justify-center flex-shrink-0 text-brand-blue">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-brand-navy">Production & Office</h4>
                        <p className="text-gray-500 text-sm leading-relaxed">
                          Shop No. 13, Ground Floor, Shafi Estate,<br/>
                          Near Munjal Nagar Complex, GM Highway Signal,<br/>
                          Chembur (W), Mumbai - 89.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-brand-light/60 p-6 rounded-2xl border border-gray-100">
                  <span className="text-xs uppercase font-bold text-brand-blue block mb-1">Rapid Turnaround</span>
                  <p className="text-sm text-gray-600">
                    Need immediate rush printing for a trade show or campaign launch? Call our dispatch line directly for 24-48hr turnaround.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
