'use client';
// app/admin/page.js
// ─────────────────────────────────────────────────────────────────
// ADMIN DASHBOARD
// Password: 0798  (change ADMIN_PASSWORD below to update)
// Features:
//   • Password login gate
//   • Add / Edit / Delete properties
//   • Upload images (stored as base64 or URL)
//   • Live preview of the listing card
// ─────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getProperties, saveProperties } from '@/data/properties';

const ADMIN_PASSWORD = '0798';

// ── Icons (inline svg to avoid extra deps) ───────────────────────
const Icon = {
  Eye:    () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>,
  EyeOff: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.477 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/></svg>,
  Plus:   () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>,
  Trash:  () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>,
  Edit:   () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>,
  Save:   () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/></svg>,
  Logout: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>,
  Image:  () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>,
};

// ── Empty form template ──────────────────────────────────────────
const emptyForm = {
  title: '', location: '', price: '', beds: '', baths: '', sqft: '',
  category: 'Suite', featured: false, description: '', image: '', amenities: '',
};

/* ================================================================
   LOGIN SCREEN
================================================================ */
function LoginScreen({ onSuccess }) {
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const submit = () => {
    if (pw === ADMIN_PASSWORD) {
      onSuccess();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-[#060906] flex items-center justify-center px-4">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500&display=swap');`}</style>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <p className="text-emerald-500 text-[10px] tracking-[0.55em] uppercase mb-3">Kigali Stay</p>
          <h1 className="text-white text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
            Admin Portal
          </h1>
          <p className="text-white/30 text-sm mt-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Enter your access code to continue
          </p>
        </div>

        {/* Password input */}
        <motion.div animate={shake ? { x: [-8, 8, -6, 6, -4, 4, 0] } : {}} transition={{ duration: 0.4 }}>
          <div className="relative mb-4">
            <input
              type={show ? 'text' : 'password'}
              value={pw}
              onChange={(e) => { setPw(e.target.value); setError(false); }}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              placeholder="Access code"
              className={`w-full bg-white/5 border ${error ? 'border-red-500/60' : 'border-white/10'} 
                text-white rounded-2xl px-5 py-4 pr-12 text-sm tracking-widest outline-none 
                focus:border-emerald-500/50 transition-colors`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            />
            <button
              onClick={() => setShow(!show)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
            >
              {show ? <Icon.EyeOff /> : <Icon.Eye />}
            </button>
          </div>

          {error && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-red-400 text-xs text-center mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Incorrect access code. Try again.
            </motion.p>
          )}

          <button
            onClick={submit}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-4 rounded-2xl 
              text-xs tracking-[0.4em] uppercase transition-colors duration-200"
          >
            Enter Dashboard
          </button>
        </motion.div>

        <p className="text-white/15 text-[10px] text-center mt-8 tracking-widest uppercase">
          Kigali Stay © {new Date().getFullYear()}
        </p>
      </motion.div>
    </div>
  );
}

/* ================================================================
   PROPERTY FORM MODAL
================================================================ */
function PropertyModal({ property, onSave, onClose }) {
  const [form, setForm] = useState(property || emptyForm);
  const [preview, setPreview] = useState(form.image || '');
  const fileRef = useRef();

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleImageFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setPreview(dataUrl);
      set('image', dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!form.title || !form.price) return alert('Title and price are required.');
    onSave({ ...form, price: Number(form.price), id: form.id || Date.now() });
  };

  const inputClass = "w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500/60 transition-colors placeholder-white/20";
  const labelClass = "text-white/50 text-[10px] tracking-[0.35em] uppercase mb-1 block";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0c120c] border border-white/10 rounded-3xl"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        <div className="sticky top-0 bg-[#0c120c] border-b border-white/5 px-6 py-4 flex items-center justify-between rounded-t-3xl z-10">
          <h2 className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
            {property ? 'Edit Listing' : 'New Listing'}
          </h2>
          <button onClick={onClose} className="text-white/40 hover:text-white text-xl transition-colors">✕</button>
        </div>

        <div className="p-6 space-y-5">
          {/* Image upload */}
          <div>
            <label className={labelClass}>Cover Image</label>
            <div
              onClick={() => fileRef.current.click()}
              className="relative w-full h-48 rounded-2xl border border-white/10 border-dashed overflow-hidden cursor-pointer hover:border-emerald-500/50 transition-colors flex items-center justify-center bg-white/3"
            >
              {preview ? (
                <img src={preview} alt="preview" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center gap-2 text-white/25">
                  <Icon.Image />
                  <span className="text-xs tracking-widest uppercase">Click to upload photo</span>
                </div>
              )}
              <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs tracking-widest uppercase bg-black/50 px-4 py-2 rounded-full">Change Photo</span>
              </div>
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImageFile} className="hidden" />
            <p className="text-white/20 text-xs mt-2">Or paste an image URL:</p>
            <input
              type="text" value={form.image} placeholder="https://..."
              onChange={(e) => { set('image', e.target.value); setPreview(e.target.value); }}
              className={`${inputClass} mt-1`}
            />
          </div>

          {/* Title & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Listing Title *</label>
              <input type="text" value={form.title} onChange={e => set('title', e.target.value)}
                placeholder="e.g. Nyandungu Suite" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Location</label>
              <input type="text" value={form.location} onChange={e => set('location', e.target.value)}
                placeholder="e.g. Kacyiru, Kigali" className={inputClass} />
            </div>
          </div>

          {/* Price & Category */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Price / Night (USD) *</label>
              <input type="number" value={form.price} onChange={e => set('price', e.target.value)}
                placeholder="480" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Category</label>
              <select value={form.category} onChange={e => set('category', e.target.value)}
                className={`${inputClass} cursor-pointer`}>
                {['Suite', 'Penthouse', 'Villa', 'Apartment', 'Studio'].map(c => (
                  <option key={c} value={c} className="bg-[#0c120c]">{c}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end pb-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <div
                  onClick={() => set('featured', !form.featured)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${form.featured ? 'bg-emerald-500' : 'bg-white/15'}`}
                >
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${form.featured ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </div>
                <span className="text-white/50 text-xs tracking-widest uppercase">Featured</span>
              </label>
            </div>
          </div>

          {/* Beds, Baths, Sqft */}
          <div className="grid grid-cols-3 gap-4">
            {[['beds','Beds'],['baths','Baths'],['sqft','Area (m²)']].map(([k,l]) => (
              <div key={k}>
                <label className={labelClass}>{l}</label>
                <input type="number" value={form[k]} onChange={e => set(k, e.target.value)}
                  placeholder="—" className={inputClass} />
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <label className={labelClass}>Description</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)}
              rows={3} placeholder="Describe the space, views, experience..."
              className={`${inputClass} resize-none`} />
          </div>

          {/* Amenities */}
          <div>
            <label className={labelClass}>Amenities (comma-separated)</label>
            <input type="text" value={form.amenities} onChange={e => set('amenities', e.target.value)}
              placeholder="City View, Infinity Pool, Spa, Butler" className={inputClass} />
          </div>
        </div>

        {/* Footer buttons */}
        <div className="sticky bottom-0 bg-[#0c120c] border-t border-white/5 px-6 py-4 flex gap-3 rounded-b-3xl">
          <button onClick={onClose}
            className="flex-1 border border-white/10 text-white/50 hover:text-white py-3 rounded-2xl text-xs tracking-[0.35em] uppercase transition-colors">
            Cancel
          </button>
          <button onClick={handleSave}
            className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-3 rounded-2xl text-xs tracking-[0.35em] uppercase transition-colors flex items-center justify-center gap-2">
            <Icon.Save /> Save Listing
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ================================================================
   ADMIN DASHBOARD
================================================================ */
function Dashboard({ onLogout }) {
  const [properties, setProperties] = useState([]);
  const [modal, setModal] = useState(null); // null | 'new' | property object
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setProperties(getProperties()); }, []);

  const persist = (updated) => {
    setProperties(updated);
    saveProperties(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSave = (form) => {
    const amenitiesArr = typeof form.amenities === 'string'
      ? form.amenities.split(',').map(s => s.trim()).filter(Boolean)
      : form.amenities;
    const updated = form.id && properties.find(p => p.id === form.id)
      ? properties.map(p => p.id === form.id ? { ...form, amenities: amenitiesArr } : p)
      : [...properties, { ...form, amenities: amenitiesArr }];
    persist(updated);
    setModal(null);
  };

  const handleDelete = (id) => {
    persist(properties.filter(p => p.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div className="min-h-screen bg-[#060906]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500&display=swap');`}</style>

      {/* Header */}
      <header className="border-b border-white/5 px-6 md:px-10 py-4 flex items-center justify-between sticky top-0 bg-[#060906]/95 backdrop-blur-sm z-40">
        <div>
          <p className="text-emerald-500 text-[9px] tracking-[0.5em] uppercase">Kigali Stay</p>
          <h1 className="text-white text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
            Admin Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <AnimatePresence>
            {saved && (
              <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                className="text-emerald-400 text-xs tracking-widest uppercase">
                ✓ Saved
              </motion.span>
            )}
          </AnimatePresence>
          <button onClick={() => setModal('new')}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold tracking-[0.35em] uppercase px-4 py-2.5 rounded-full transition-colors">
            <Icon.Plus /> Add Listing
          </button>
          <button onClick={onLogout}
            className="flex items-center gap-2 text-white/30 hover:text-white text-xs transition-colors">
            <Icon.Logout /> Logout
          </button>
        </div>
      </header>

      {/* Stats row */}
      <div className="px-6 md:px-10 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Listings', value: properties.length },
          { label: 'Featured', value: properties.filter(p => p.featured).length },
          { label: 'Avg. Price', value: properties.length ? `$${Math.round(properties.reduce((a, p) => a + Number(p.price), 0) / properties.length)}` : '—' },
          { label: 'Categories', value: [...new Set(properties.map(p => p.category))].length },
        ].map(s => (
          <div key={s.label} className="bg-white/3 border border-white/5 rounded-2xl p-4">
            <p className="text-white/30 text-[9px] tracking-[0.4em] uppercase mb-1">{s.label}</p>
            <p className="text-white text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Property grid */}
      <div className="px-6 md:px-10 pb-16">
        <p className="text-white/30 text-[9px] tracking-[0.45em] uppercase mb-5">All Listings</p>

        {properties.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-white/20 text-lg mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>No listings yet</p>
            <button onClick={() => setModal('new')}
              className="bg-emerald-500 text-black text-xs font-bold tracking-widest uppercase px-8 py-3 rounded-full">
              Add Your First Listing
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {properties.map(p => (
              <motion.div key={p.id} layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="group bg-[#0b100b] border border-white/5 rounded-2xl overflow-hidden hover:border-emerald-600/30 transition-colors"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-stone-900">
                  {p.image ? (
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/15"><Icon.Image /></div>
                  )}
                  {p.featured && (
                    <span className="absolute top-3 left-3 bg-emerald-500 text-black text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full">
                      Featured
                    </span>
                  )}
                  <span className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white/70 text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-full border border-white/10">
                    {p.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-white font-semibold mb-1 truncate" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {p.title}
                  </h3>
                  <p className="text-white/30 text-xs mb-3 truncate">{p.location}</p>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-emerald-400 font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                      ${Number(p.price).toLocaleString()}
                    </span>
                    <span className="text-white/25 text-xs">/ night</span>
                  </div>
                  {/* Details row */}
                  <div className="flex gap-4 text-white/30 text-xs mb-4">
                    {p.beds && <span>{p.beds} beds</span>}
                    {p.baths && <span>{p.baths} baths</span>}
                    {p.sqft && <span>{p.sqft} m²</span>}
                  </div>
                  {/* Action buttons */}
                  <div className="flex gap-2">
                    <button onClick={() => setModal(p)}
                      className="flex-1 flex items-center justify-center gap-1.5 border border-white/10 hover:border-emerald-500/50 text-white/50 hover:text-emerald-400 py-2 rounded-xl text-xs transition-colors">
                      <Icon.Edit /> Edit
                    </button>
                    <button onClick={() => setDeleteConfirm(p.id)}
                      className="flex items-center justify-center gap-1.5 border border-white/10 hover:border-red-500/50 text-white/30 hover:text-red-400 px-3 py-2 rounded-xl text-xs transition-colors">
                      <Icon.Trash />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {modal && (
          <PropertyModal
            property={modal === 'new' ? null : modal}
            onSave={handleSave}
            onClose={() => setModal(null)}
          />
        )}
      </AnimatePresence>

      {/* Delete confirm */}
      <AnimatePresence>
        {deleteConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0c120c] border border-white/10 rounded-2xl p-6 max-w-sm w-full text-center"
            >
              <p className="text-white font-bold text-lg mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Delete Listing?</p>
              <p className="text-white/40 text-sm mb-6">This cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm(null)}
                  className="flex-1 border border-white/10 text-white/50 py-3 rounded-xl text-xs tracking-widest uppercase">
                  Cancel
                </button>
                <button onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 bg-red-500 hover:bg-red-400 text-white font-bold py-3 rounded-xl text-xs tracking-widest uppercase transition-colors">
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ================================================================
   MAIN EXPORT — gates between Login and Dashboard
================================================================ */
export default function AdminPage() {
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    // Persist session for the tab
    if (sessionStorage.getItem('kigali_admin') === 'true') setAuthed(true);
  }, []);

  const login = () => {
    sessionStorage.setItem('kigali_admin', 'true');
    setAuthed(true);
  };

  const logout = () => {
    sessionStorage.removeItem('kigali_admin');
    setAuthed(false);
  };

  return authed ? <Dashboard onLogout={logout} /> : <LoginScreen onSuccess={login} />;
}