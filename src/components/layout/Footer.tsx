import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import logoImg from '@/image/global-logo.png';

export const Footer = () => {
  return (
    <footer className="bg-[var(--color-brand-navy)] text-white pt-20 pb-8">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Image src={logoImg} alt="Global Logo" width={150} height={50} className="h-12 w-auto object-contain brightness-0 invert" />
            </Link>
            <p className="text-gray-400 max-w-sm mb-6">
              From large-format printing to complete branding solutions, Global Advertising helps businesses create powerful physical experiences that get noticed.
            </p>
            <div className="space-y-2 text-sm text-gray-400 mb-8 max-w-sm">
              <p>Shop No. 13, Ground Floor, Shafi Estate, Near Munjal Nagar Complex, GM Highway Signal, Chembur (W), Mumbai - 89.</p>
              <p>
                <a href="tel:+918291823626" className="hover:text-white transition-colors">+91 8291823626</a>
                {' · '}
                <a href="mailto:globaladv2017@gmail.com" className="hover:text-white transition-colors">globaladv2017@gmail.com</a>
              </p>
            </div>
            <div className="flex gap-4">
              {/* Social icons placeholder */}
              <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-[var(--color-brand-blue)] hover:border-[var(--color-brand-blue)] transition-colors cursor-pointer">
                <span className="sr-only">Facebook</span>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </div>
              <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-[var(--color-brand-blue)] hover:border-[var(--color-brand-blue)] transition-colors cursor-pointer">
                <span className="sr-only">Instagram</span>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </div>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-6">COMPANY</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/machines" className="text-gray-400 hover:text-white transition-colors">Our Machines</Link></li>
              <li><Link href="/projects" className="text-gray-400 hover:text-white transition-colors">Our Projects</Link></li>
              <li><Link href="/clients" className="text-gray-400 hover:text-white transition-colors">Our Clients</Link></li>
              <li><Link href="/testimonials" className="text-gray-400 hover:text-white transition-colors">Testimonials</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">SERVICES</h4>
            <ul className="space-y-4">
              <li><Link href="/services/flex-printing" className="text-gray-400 hover:text-white transition-colors">Flex Printing</Link></li>
              <li><Link href="/services/vinyl-printing" className="text-gray-400 hover:text-white transition-colors">Vinyl Printing</Link></li>
              <li><Link href="/services/eco-solvent-printing" className="text-gray-400 hover:text-white transition-colors">Eco-Solvent Printing</Link></li>
              <li><Link href="/services/outdoor-branding" className="text-gray-400 hover:text-white transition-colors">Outdoor Branding</Link></li>
              <li><Link href="/services/shop-branding" className="text-gray-400 hover:text-white transition-colors">Shop Branding</Link></li>
              <li><Link href="/services/standee-printing" className="text-gray-400 hover:text-white transition-colors">Standee & Displays</Link></li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-bold text-lg mb-6">INDUSTRIES</h4>
            <ul className="space-y-4">
              <li><Link href="/industries/real-estate" className="text-gray-400 hover:text-white transition-colors">Real Estate</Link></li>
              <li><Link href="/industries/retail" className="text-gray-400 hover:text-white transition-colors">Retail</Link></li>
              <li><Link href="/industries/events" className="text-gray-400 hover:text-white transition-colors">Events</Link></li>
              <li><Link href="/industries/corporate" className="text-gray-400 hover:text-white transition-colors">Corporate</Link></li>
              <li><Link href="/industries/restaurants" className="text-gray-400 hover:text-white transition-colors">Restaurants</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Global Advertising. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-gray-500 hover:text-white text-sm transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
