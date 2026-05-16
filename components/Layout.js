'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-slate-900">
      {/* Premium Navbar */}
      <nav className="fixed w-full z-[100] bg-white/80 backdrop-blur-xl border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-xl font-bold tracking-tighter text-emerald-600">
            KIGALI<span className="text-slate-900 font-light text-sm uppercase ml-1 tracking-widest">Stay</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest">
            <Link href="/" className="hover:text-emerald-500 transition-colors">Explore</Link>
            <Link href="/contact" className="hover:text-emerald-500 transition-colors">Concierge</Link>
          </div>

          {/* Hamburger Icon */}
          <button onClick={() => setIsOpen(true)} className="p-2 -mr-2">
            <div className="w-6 h-0.5 bg-slate-900 mb-1.5" />
            <div className="w-6 h-0.5 bg-slate-900" />
          </button>
        </div>
      </nav>

      {/* Mobile Slide-in Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[110]"
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-[80%] max-w-sm bg-white z-[120] p-10 shadow-2xl"
            >
              <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 text-2xl">✕</button>
              <div className="flex flex-col gap-8 mt-12 text-2xl font-bold tracking-tight">
                <Link href="/" onClick={() => setIsOpen(false)}>Explore</Link>
                <Link href="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
                <Link href="/admin" onClick={() => setIsOpen(false)} className="text-emerald-600">Owner Portal</Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main>{children}</main>
    </div>
  );
}