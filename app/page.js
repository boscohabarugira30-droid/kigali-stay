'use client';
// app/page.js
// ─────────────────────────────────────────────────────────────────
// HOME PAGE — Kigali Horizon Premium Residences
// ─────────────────────────────────────────────────────────────────

import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Layout from '@/components/Layout';
import { getProperties } from '@/data/properties';

// CHANGE THIS TO YOUR ACTUAL BUSINESS EMAIL AND PHONE NUMBER
const OWNER_EMAIL = "your-email@example.com"; 
const OWNER_PHONE = "+250788000000"; 

/* ================================================================
   SCROLL PROGRESS BAR
================================================================ */
function ScrollScrubBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <motion.div style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-400 via-lime-300 to-emerald-500 z-[9999] origin-left" />
  );
}

/* ================================================================
   PARALLAX IMAGE
================================================================ */
function ParallaxImg({ src, alt, speed = 0.25, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img src={src} alt={alt} style={{ y }}
        className="w-full h-full object-cover scale-[1.35] will-change-transform" />
    </div>
  );
}

/* ================================================================
   SCRUB CINEMATIC SECTION — 5 scenes
================================================================ */
function ScrubSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const scenes = [
    {
      img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000',
      label: '01 — Architecture',
      h: 'Built for\nEternity',
      sub: `Inspired by Rwanda's seven hills and uncompromising ambition.`
    },
    {
      img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2000',
      label: '02 — Interiors',
      h: 'Crafted\nSpaces',
      sub: `Hand-woven Rwandan textiles. Stone floors. Light as a material.`
    },
    {
      img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2000',
      label: '03 — Wellness',
      h: 'Restore &\nRecharge',
      sub: `Infinity pools that mirror Lake Kivu. Botanical rituals from Nyungwe.`
    },
    {
      img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2000',
      label: '04 — Dining',
      h: 'Taste\nKigali',
      sub: `Farm-to-table celebrating Rwanda's volcanic soil and highland flavors.`
    },
    {
      img: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=80&w=2000',
      label: '05 — The City',
      h: 'Kigali\nBelow',
      sub: `Africa's cleanest city beneath you — a canvas of green hills and glass.`
    },
  ];

  const clip = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const clipPath = useTransform(clip, v => `inset(0 ${100 - v}% 0 0)`);

  return (
    <section ref={ref} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#060906]">
        {scenes.map((s, i) => {
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const op = useTransform(scrollYProgress, [
            Math.max(0, i * 0.2 - 0.04), i * 0.2 + 0.05,
            i * 0.2 + 0.17, Math.min(1, i * 0.2 + 0.24),
          ], [0, 1, 1, 0]);
          return (
            <motion.div key={i} style={{ opacity: op }} className="absolute inset-0">
              <img src={s.img} alt={s.label} className="w-full h-full object-cover scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end md:justify-center px-6 md:px-24 pb-24 md:pb-0">
                <p className="text-emerald-400 text-[10px] tracking-[0.45em] uppercase mb-5">{s.label}</p>
                <h2 className="text-white font-bold leading-none mb-5 whitespace-pre-line"
                  style={{ fontSize: 'clamp(2.8rem, 8vw, 8rem)', fontFamily: "'Playfair Display', serif" }}>{s.h}</h2>
                <p className="text-white/55 max-w-sm text-sm leading-relaxed">{s.sub}</p>
              </div>
            </motion.div>
          );
        })}

        <motion.div style={{ clipPath }} className="absolute inset-0 pointer-events-none">
          {scenes.map((s, i) => {
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const op = useTransform(scrollYProgress, [
              Math.max(0, i * 0.2 - 0.04), i * 0.2 + 0.05,
              i * 0.2 + 0.17, Math.min(1, i * 0.2 + 0.24),
            ], [0, 1, 1, 0]);
            return (
              <motion.div key={i} style={{ opacity: op }} className="absolute inset-0">
                <img src={s.img} alt="" className="w-full h-full object-cover scale-105 saturate-[1.3] brightness-110" />
              </motion.div>
            );
          })}
          <div className="absolute top-0 bottom-0 right-0 w-[2px] bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.8)]" />
        </motion.div>

        <div className="absolute bottom-8 right-6 md:right-12 flex flex-col items-center gap-2 z-30">
          <div className="w-[1px] h-20 bg-white/10 relative overflow-hidden">
            <motion.div style={{ scaleY: scrollYProgress }} className="absolute inset-0 bg-emerald-400 origin-top" />
          </div>
          <span className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   HORIZONTAL SCROLL GALLERY
================================================================ */
function HorizontalGallery() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-66.66%']);

  const slides = [
    { img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600', caption: 'Infinity Pools' },
    { img: 'https://images.unsplash.com/photo-1502781252888-9143ba7f074e?q=80&w=1600', caption: 'Tropical Escapes' },
    { img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1600', caption: 'Private Terraces' },
    { img: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1600', caption: 'Kigali Nights' },
  ];

  return (
    <section ref={containerRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center bg-[#060906]">
        <div className="px-6 md:px-16 mb-8">
          <p className="text-emerald-500 text-[10px] tracking-[0.55em] uppercase mb-3">Experience Gallery</p>
          <h2 className="text-white font-bold" style={{ fontSize: 'clamp(1.8rem, 4vw, 3.5rem)', fontFamily: "'Playfair Display', serif" }}>
            Life at Kigali Horizon
          </h2>
        </div>
        <div className="overflow-hidden">
          <motion.div style={{ x }} className="flex gap-4 md:gap-6 pl-6 md:pl-16 will-change-transform">
            {slides.map((s, i) => (
              <div key={i} className="relative shrink-0 w-[80vw] md:w-[50vw] lg:w-[38vw] h-[50vh] md:h-[55vh] rounded-2xl md:rounded-3xl overflow-hidden">
                <img src={s.img} alt={s.caption} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <p className="absolute bottom-5 left-6 text-white font-medium text-lg"
                  style={{ fontFamily: "'Playfair Display', serif" }}>{s.caption}</p>
                <p className="absolute top-5 right-5 text-white/25 text-4xl font-bold select-none"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  {String(i + 1).padStart(2, '0')}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
        <p className="text-white/15 text-[10px] tracking-[0.5em] uppercase px-6 md:px-16 mt-6">
          ← Scroll to explore →
        </p>
      </div>
    </section>
  );
}

/* ================================================================
   ANIMATED MOSAIC GRID
================================================================ */
function MosaicGrid() {
  const images = [
    { src: 'https://images.unsplash.com/photo-1609139003551-1fa0c5490fae?q=80&w=800', tall: true },
    { src: 'https://images.unsplash.com/photo-1589825743127-4b2f7f7e3b3e?q=80&w=800', tall: false },
    { src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800', tall: false },
    { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800', tall: true },
    { src: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=80&w=800', tall: false },
    { src: 'https://images.unsplash.com/photo-1540541338537-25aeff18b9c7?q=80&w=800', tall: false },
  ];

  return (
    <section className="bg-[#060906] py-4 px-4 md:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            className={`overflow-hidden rounded-xl md:rounded-2xl ${img.tall ? 'row-span-2' : ''} ${i % 3 === 1 ? 'mt-6' : ''}`}
            style={{ aspectRatio: img.tall ? '3/5' : '4/3' }}
          >
            <ParallaxImg src={img.src} alt={`Kigali ${i}`} speed={0.1 + i * 0.03} className="w-full h-full" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ================================================================
   STAT COUNTER
================================================================ */
function Stat({ value, label }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const [n, setN] = useState(0);
  const num = parseInt(value.replace(/\D/g, '')) || 0;
  const suf = value.replace(/[0-9]/g, '');

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true); });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    let raf;
    const t0 = performance.now(), dur = 1600;
    const ease = t => 1 - Math.pow(1 - t, 3);
    const tick = now => {
      const t = ease(Math.min((now - t0) / dur, 1));
      setN(Math.round(t * num));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, num]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 text-center">
      <span className="font-bold text-emerald-400 tabular-nums"
        style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontFamily: "'Playfair Display', serif" }}>
        {num === 0 ? value : `${n}${suf}`}
      </span>
      <span className="text-white/40 text-[10px] tracking-[0.35em] uppercase">{label}</span>
    </div>
  );
}

/* ================================================================
   PROPERTY CARD 
================================================================ */
function PropertyCard({ p, i, onReserveClick }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const isEven = i % 2 === 0;

  return (
    <motion.article ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
      className={`group flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} overflow-hidden border-t border-white/5`}
    >
      <div className="relative w-full lg:w-[55%] h-[60vw] min-h-[260px] max-h-[560px] overflow-hidden bg-stone-900">
        {p.image ? (
          <motion.img src={p.image} alt={p.title} style={{ y }}
            className="w-full h-[120%] -top-[10%] absolute object-cover group-hover:scale-[1.04] transition-transform duration-700 will-change-transform" />
        ) : (
          <div className="w-full h-full bg-emerald-950/30 flex items-center justify-center text-white/10 text-6xl">🏠</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute top-5 left-5 bg-black/50 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 flex items-baseline gap-2">
          <span className="text-emerald-400 font-semibold text-base" style={{ fontFamily: "'Playfair Display', serif" }}>
            ${Number(p.price).toLocaleString()}
          </span>
          <span className="text-white/40 text-[10px] tracking-widest uppercase">/ night</span>
        </div>
        {p.featured && (
          <div className="absolute top-5 right-5 bg-emerald-500 text-black text-[9px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
            Featured
          </div>
        )}
        <div className="absolute bottom-4 right-5 text-white/8 font-bold leading-none select-none pointer-events-none"
          style={{ fontSize: 'clamp(5rem, 14vw, 10rem)', fontFamily: "'Playfair Display', serif" }}>
          {String(i + 1).padStart(2, '0')}
        </div>
      </div>

      <div className="w-full lg:w-[45%] bg-[#0b100b] flex flex-col justify-center px-7 md:px-14 py-12 md:py-16">
        <p className="text-emerald-500 text-[10px] tracking-[0.48em] uppercase mb-4">
          {p.category || 'Suite'} — {p.location || 'Kigali'}
        </p>
        <h3 className="text-white font-bold leading-tight mb-5"
          style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.8rem)', fontFamily: "'Playfair Display', serif" }}>
          {p.title}
        </h3>
        {(p.beds || p.baths || p.sqft) && (
          <div className="flex gap-5 mb-5">
            {p.beds && <span className="text-white/30 text-sm">{p.beds} <span className="text-white/20">beds</span></span>}
            {p.baths && <span className="text-white/30 text-sm">{p.baths} <span className="text-white/20">baths</span></span>}
            {p.sqft && <span className="text-white/30 text-sm">{p.sqft} <span className="text-white/20">m²</span></span>}
          </div>
        )}
        <p className="text-white/40 leading-relaxed mb-8 text-sm max-w-sm">
          {p.description || 'A premium space designed for the discerning traveller in Kigali.'}
        </p>
        {p.amenities && p.amenities.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {(Array.isArray(p.amenities) ? p.amenities : p.amenities.split(',')).slice(0, 4).map(tag => (
              <span key={tag} className="text-[9px] tracking-[0.3em] uppercase text-white/45 border border-white/10 rounded-full px-3 py-[5px]">
                {tag.trim()}
              </span>
            ))}
          </div>
        )}
        <button 
          onClick={() => onReserveClick(p.title)}
          className="relative overflow-hidden self-start group/btn bg-transparent border border-emerald-600/60 text-emerald-400 px-8 py-[14px] text-[10px] tracking-[0.4em] uppercase rounded-full transition-colors duration-300 hover:text-black"
        >
          <span className="relative z-10">Reserve This Suite</span>
          <span className="absolute inset-0 bg-emerald-400 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out rounded-full" />
        </button>
      </div>
    </motion.article>
  );
}

/* ================================================================
   MAIN PAGE
================================================================ */
export default function Home() {
  const heroRef = useRef(null);
  const cityRef = useRef(null);
  
  const [liveProperties, setLiveProperties] = useState([]);
  
  // MODAL STATES
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSuite, setSelectedSuite] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  useEffect(() => {
    setLiveProperties(getProperties());
    const handler = () => setLiveProperties(getProperties());
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  // TRIGGER MODAL POPUP
  const handleOpenBookingModal = (suiteTitle = '') => {
    setSelectedSuite(suiteTitle);
    setIsModalOpen(true);
  };

  // SEND FORM DETAILS TO WEBSITE OWNER VIA CLIENT EMAIL APP
  const handleFormSubmitDetails = (e) => {
    e.preventDefault();
    if (!clientName || !clientPhone) return;

    const subject = encodeURIComponent(`New Reservation Request: ${selectedSuite}`);
    const body = encodeURIComponent(
      `Hello Kigali Horizon Management,\n\n` +
      `I would like to request a booking/inquiry for the following residence:\n` +
      `Suite Name: ${selectedSuite}\n\n` +
      `My Contact Details:\n` +
      `- Name: ${clientName}\n` +
      `- Phone Number: ${clientPhone}\n\n` +
      `Please let me know your availability schedules. Thank you!`
    );

    window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
  };

  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '40%']);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '22%']);
  const heroOp = useTransform(heroScroll, [0, 0.75], [1, 0]);

  const { scrollYProgress: cityScroll } = useScroll({ target: cityRef, offset: ['start end', 'end start'] });
  const cityScale = useTransform(cityScroll, [0, 1], [1.18, 1]);
  const cityFilter = useTransform(cityScroll, [0, 0.5, 1], ['brightness(0.35)', 'brightness(1.1)', 'brightness(0.7)']);

  return (
    <Layout>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500&display=swap');
      `}</style>

      <ScrollScrubBar />

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[100svh] overflow-hidden bg-black">
        <motion.div style={{ y: heroBgY }} className="absolute inset-0 w-full h-[130%] -top-[15%] will-change-transform">
          <img src="https://images.unsplash.com/photo-1586500036706-41963de24d8b?q=90&w=2400"
            alt="Kigali skyline" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/5 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </motion.div>

        <motion.div style={{ y: heroTextY, opacity: heroOp }}
          className="relative z-10 h-full flex flex-col justify-end pb-14 md:pb-24 px-6 md:px-16 lg:px-28">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="text-emerald-400 text-[10px] tracking-[0.6em] uppercase mb-5">
            Kigali, Rwanda — Premium Residences
          </motion.p>
          <div className="overflow-hidden">
            <motion.h1 initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.65, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-white font-bold leading-[0.88]"
              style={{ fontSize: 'clamp(4rem, 14vw, 13rem)', fontFamily: "'Playfair Display', serif" }}>
              KIGALI
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1 initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.8, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="leading-[0.88] mb-8"
              style={{ fontSize: 'clamp(4rem, 14vw, 13rem)', fontFamily: "'Playfair Display', serif", color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.2)' }}>
              HORIZON
            </motion.h1>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <p className="text-white/45 text-sm max-w-xs leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Above the thousand hills, where luxury meets the spirit of Rwanda.
            </p>
            <button 
              onClick={() => handleOpenBookingModal('General Exploration Line')}
              className="flex items-center gap-3 text-white text-[10px] tracking-[0.45em] uppercase border-b border-white/25 pb-1 hover:border-emerald-400 hover:text-emerald-400 transition-colors"
            >
              Explore Properties
              <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>→</motion.span>
            </button>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
          className="absolute bottom-8 right-6 md:right-14 z-10 flex flex-col items-center gap-2">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
            className="w-[1px] h-14 bg-gradient-to-b from-transparent to-white/35" />
          <span className="text-white/25 text-[9px] tracking-[0.45em] uppercase">Scroll</span>
        </motion.div>
      </section>

      {/* ── PHILOSOPHY ── */}
      <section className="bg-[#060906] py-24 md:py-36 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-emerald-500 text-[10px] tracking-[0.55em] uppercase mb-10">
            Our Philosophy
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/88 leading-snug font-light"
            style={{ fontSize: 'clamp(1.6rem, 4vw, 3.4rem)', fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
            Rwanda rises. So does your world. Every suite at Kigali Horizon is a{' '}
            <em className="text-emerald-400 not-italic font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>
              meditation on elevation
            </em>{' '}
            — where architecture breathes with the hills.
          </motion.h2>
        </div>
      </section>

      {/* ── ABOUT US SECTION ── */}
      <section className="bg-[#060906] text-white pb-24 md:pb-36 px-6 border-t border-white/5 pt-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <p className="text-emerald-500 text-[10px] tracking-[0.55em] uppercase mb-3">Who We Are</p>
            <h2 className="text-white font-bold tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontFamily: "'Playfair Display', serif" }}>
              Our Story & Mission
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
            <div className="md:col-span-7">
              <p className="text-xl md:text-2xl font-light leading-relaxed text-white/90">
                We are a Kigali-based short-stay accommodation platform dedicated to managing and promoting premium apartments tailored for high-end Airbnb hosting and professional business travel.
              </p>
              <p className="mt-6 text-base text-white/50 leading-relaxed font-light">
                Our core focus is simple: bridging the gap between premium property owners and travelers. We simplify the hosting process for owners while curating an effortless, reliable space discovery pipeline for guests navigating Kigali's dynamic landscape.
              </p>
            </div>
            <div className="md:col-span-5 space-y-8 border-t md:border-t-0 md:border-l border-white/5 pt-8 md:pt-0 md:pl-12">
              <div className="space-y-2">
                <h3 className="text-emerald-400 font-medium text-xs uppercase tracking-wider">Quality Discovery</h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  We handpick and manage verified listings to ensure every single guest experiences premium comfort, security, and top-tier amenities.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-emerald-400 font-medium text-xs uppercase tracking-wider">Tailored for Business</h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  Equipped with high-speed internet, functional workspaces, and streamlined logistics to keep executive and corporate travelers productive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CITY PANORAMA ── */}
      <section ref={cityRef} className="relative h-[55vh] md:h-[75vh] overflow-hidden">
        <motion.div style={{ scale: cityScale }} className="absolute inset-0 will-change-transform">
          <motion.img
            src="https://images.unsplash.com/photo-1609139003551-1fa0c5490fae?q=80&w=2400"
            alt="Kigali panorama" style={{ filter: cityFilter }} className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#060906] via-transparent to-[#060906]/40" />
      </section>

      <ScrubSection />

      {/* ── STATS ── */}
      <section className="bg-[#090d09] border-y border-white/5 py-16 md:py-24 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          <Stat value="24+" label="Premium Suites" />
          <Stat value="5★" label="Star Rated" />
          <Stat value="98%" label="Guest Satisfaction" />
          <Stat value="360°" label="Kigali Views" />
        </div>
      </section>

      {/* ── PROPERTIES ── */}
      <section className="bg-[#060906] py-20 md:py-32">
        <div className="px-6 md:px-16 mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-emerald-500 text-[10px] tracking-[0.55em] uppercase mb-4">Our Collection</p>
            <h2 className="text-white font-bold" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontFamily: "'Playfair Display', serif" }}>
              Curated Residences
            </h2>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          {liveProperties.length > 0
            ? liveProperties.map((p, i) => (
                <PropertyCard 
                  key={p.id ?? i} 
                  p={p} 
                  i={i} 
                  onReserveClick={handleOpenBookingModal} 
                />
              ))
            : <p className="text-white/20 text-center py-20 text-sm tracking-widest uppercase">No listings yet — add them in the admin panel</p>
          }
        </div>
      </section>

      <HorizontalGallery />
      <MosaicGrid />

      {/* ── CTA ── */}
      <section className="relative bg-[#060906] py-28 md:py-44 overflow-hidden">
        <ParallaxImg src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000"
          alt="Pool" speed={0.18} className="absolute inset-0 opacity-20" />
        <div className="relative z-10 text-center px-6">
          <p className="text-emerald-500 text-[10px] tracking-[0.55em] uppercase mb-6">Begin Your Stay</p>
          <h2 className="text-white font-bold mb-10 leading-none" style={{ fontSize: 'clamp(2.8rem, 9vw, 8rem)', fontFamily: "'Playfair Display', serif" }}>
            Your Suite<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.2)' }}>Awaits</span>
          </h2>
          <button 
            onClick={() => handleOpenBookingModal('General Booking Request')}
            className="inline-block bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-[10px] tracking-[0.5em] uppercase px-12 py-5 rounded-full transition-colors"
          >
            Book Your Experience
          </button>
        </div>
      </section>

      {/* ── 👋 MODAL RESERVATION OVERLAY POP-UP ── */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 md:p-6">
            
            {/* Dark Blur Backdrop Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Premium Center Modal Card Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.93, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-lg bg-[#0e140e] border border-emerald-500/20 rounded-3xl overflow-hidden p-6 md:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.8)] z-10"
            >
              {/* Close Button Cross Symbol */}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 text-white/40 hover:text-white transition-colors text-xl w-8 h-8 flex items-center justify-center rounded-full bg-white/5"
              >
                ✕
              </button>

              {/* Title Header Details */}
              <div className="mb-6 pr-6">
                <p className="text-emerald-400 text-[9px] tracking-[0.4em] uppercase mb-1">Booking Workspace</p>
                <h3 className="text-white text-xl font-bold tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Reserve: {selectedSuite}
                </h3>
              </div>

              {/* DIRECT COMMUNICATIONS CHANNELS BUTTONS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 pb-6 border-b border-white/5">
                {/* 1. Direct Telephone Mobile Carrier Anchor Wire Link */}
                <a 
                  href={`tel:${OWNER_PHONE}`}
                  className="flex items-center justify-center gap-2 bg-[#162216] hover:bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-[0.25em] uppercase py-4 px-4 rounded-xl transition-colors text-center"
                >
                  📞 Call for Booking
                </a>

                {/* 2. Standard Native Deep Link Mail App Routing */}
                <a 
                  href={`mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(`Booking Inquiry: ${selectedSuite}`)}&body=${encodeURIComponent(`Hello, I am interested in booking ${selectedSuite}. Please share availability timelines.`)}`}
                  className="flex items-center justify-center gap-2 bg-transparent border border-white/10 hover:border-white/20 text-white/80 text-[10px] font-bold tracking-[0.25em] uppercase py-4 px-4 rounded-xl transition-colors text-center"
                >
                  ✉️ Send Email
                </a>
              </div>

              {/* MINIMAL CONTACT INFORMATION DETAILS DELEGATE PIPELINE */}
              <div>
                <p className="text-white/40 text-[9px] tracking-wider uppercase mb-4">Or drop your contact details</p>
                <form onSubmit={handleFormSubmitDetails} className="space-y-4">
                  
                  {/* Name Entry Row Field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/30 text-[9px] tracking-widest uppercase">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Marie Smith" 
                      className="bg-[#060906] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/40 transition-colors placeholder-white/10"
                    />
                  </div>

                  {/* Phone Input Row Field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/30 text-[9px] tracking-widest uppercase">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="e.g. +250 788 000 000" 
                      className="bg-[#060906] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/40 transition-colors placeholder-white/10"
                    />
                  </div>

                  {/* Submit Handler Launch Trigger Container Button */}
                  <button 
                    type="submit"
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-[10px] tracking-[0.35em] uppercase py-4 rounded-xl transition-colors mt-2"
                  >
                    Notify Owner to Book
                  </button>

                  <p className="text-center text-[9px] text-white/20 leading-relaxed pt-2">
                    Submitting will draft an email to the property supervisor containing your contact request payload.
                  </p>
                </form>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </Layout>
  );
}