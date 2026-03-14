"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, Briefcase } from 'lucide-react';

interface NavbarProps {
  businessName: string;
  tagline: string;
}

export default function Navbar({ businessName, tagline }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <span className="text-2xl font-display font-black text-primary leading-none tracking-tighter">{businessName}</span>
          <span className="text-[9px] uppercase tracking-[0.3em] text-accent font-black mt-1">
            {tagline}
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex items-center gap-2 glass border border-primary/5 rounded-[2rem] px-2 py-2"
        >
          <a href="#services" className="text-[10px] font-black uppercase tracking-widest px-6 py-3 hover:text-accent transition-colors">Inventory</a>
          <a href="#about" className="text-[10px] font-black uppercase tracking-widest px-6 py-3 hover:text-accent transition-colors">Intelligence</a>
          <button className="bg-primary text-secondary px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-xl shadow-primary/20">
            Connect
          </button>
        </motion.div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden glass p-4 rounded-2xl text-primary" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="md:hidden mt-4 glass rounded-[2.5rem] p-8 flex flex-col gap-6 pointer-events-auto shadow-2xl"
          >
            <a href="#services" className="text-xl font-black uppercase tracking-tighter" onClick={() => setIsOpen(false)}>Inventory</a>
            <a href="#about" className="text-xl font-black uppercase tracking-tighter" onClick={() => setIsOpen(false)}>Intelligence</a>
            <button className="bg-primary text-secondary w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs">
              Connect Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
