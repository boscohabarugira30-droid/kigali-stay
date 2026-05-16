'use client';
// app/contact/page.js

import { motion } from 'framer-motion';
import Layout from '@/components/Layout';

export default function Contact() {
  return (
    <Layout>
      <section className="bg-[#060906] min-h-screen text-white flex flex-col justify-center px-6 py-24 md:py-36">
        <div className="max-w-4xl mx-auto w-full">
          
          {/* Header Section */}
          <div className="mb-16 md:mb-24">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-emerald-500 text-[10px] tracking-[0.55em] uppercase mb-4"
            >
              Get In Touch
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-bold leading-tight"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontFamily: "'Playfair Display', serif" }}
            >
              Connect With Us
            </motion.h1>
          </div>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 border-t border-white/5 pt-12">
            
            {/* Left Side: Contact Methods */}
            <div className="space-y-10">
              
              {/* Phone Number */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col gap-2"
              >
                <span className="text-white/30 text-[10px] tracking-[0.35em] uppercase">Phone</span>
                <a 
                  href="tel:+250780000000" 
                  className="text-xl md:text-2xl font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  +250 780 000 000
                </a>
              </motion.div>

              {/* Email Address */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col gap-2"
              >
                <span className="text-white/30 text-[10px] tracking-[0.35em] uppercase">Email</span>
                <a 
                  href="mailto:info@kigalihorizon.com" 
                  className="text-xl md:text-2xl font-medium hover:text-emerald-400 transition-colors break-words"
                >
                  info@kigalihorizon.com
                </a>
              </motion.div>

              {/* Physical Location */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col gap-2"
              >
                <span className="text-white/30 text-[10px] tracking-[0.35em] uppercase">Location</span>
                <p className="text-white/70 text-base leading-relaxed">
                  Gacuriro, Kigali<br />
                  Rwanda
                </p>
              </motion.div>

            </div>

            {/* Right Side: Social Connections */}
            <div className="flex flex-col justify-between gap-10">
              
              {/* Description */}
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-white/50 text-sm leading-relaxed max-w-sm"
              >
                Whether you are looking to reserve a premium suite or inquiring about investment opportunities, our team is available to assist you.
              </motion.p>

              {/* Professional Links */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap gap-6 pt-6 border-t border-white/5"
              >
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs tracking-[0.3em] uppercase text-white/60 hover:text-emerald-400 transition-colors"
                >
                  LinkedIn
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs tracking-[0.3em] uppercase text-white/60 hover:text-emerald-400 transition-colors"
                >
                  Instagram
                </a>
              </motion.div>

            </div>

          </div>

        </div>
      </section>
    </Layout>
  );
}