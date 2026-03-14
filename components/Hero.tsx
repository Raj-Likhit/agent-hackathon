"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { DOMAIN_CONFIG, BusinessDomain } from '@/lib/domain-config';
import { useDynamicState } from '@/lib/DynamicStateContext';

interface HeroProps {
  businessName: string;
  tagline: string;
  domain: BusinessDomain;
  isAdminMode: boolean;
  onUpdate: (field: string, value: string) => void;
}

const Pattern = ({ type }: { type: string }) => {
  if (type === 'mountain') return (
    <svg width="100%" height="100%" viewBox="0 0 1000 1000" className="opacity-10 transition-opacity duration-700">
      <path d="M0,1000 L300,700 L500,850 L800,400 L1000,600 L1000,1000 Z" fill="currentColor" />
    </svg>
  );
  if (type === 'grid') return (
    <div className="w-full h-full opacity-5 transition-opacity duration-700" style={{backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px'}} />
  );
  if (type === 'dots') return (
    <div className="w-full h-full opacity-5 transition-opacity duration-700 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-[size:20px_20px]" />
  );
  return <div className="w-full h-full opacity-5 transition-opacity duration-700 bg-[repeating-linear-gradient(45deg,currentColor,currentColor_1px,transparent_1px,transparent_10px)]" />;
};

export default function Hero({ 
  businessName, 
  tagline, 
  domain, 
  isAdminMode, 
  onUpdate 
}: HeroProps) {
  const config = DOMAIN_CONFIG[domain || 'GENERAL'];
  const { overrides } = useDynamicState();
  
  const displayTitle = overrides.hero_title || businessName;
  const displayTagline = overrides.hero_subtitle || tagline;

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden bg-secondary transition-colors duration-700">
      <div className="absolute inset-0 z-0 text-primary/30 pointer-events-none">
        <Pattern type={config.patternType} />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-secondary/80 to-secondary" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center md:text-left w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full glass border border-primary/5 text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-8">
            One-Shot Digital Twin {isAdminMode && " • EDITING"}
          </div>
          
          <h1 
            contentEditable={isAdminMode}
            onBlur={(e) => onUpdate('business.name', e.currentTarget.textContent || '')}
            suppressContentEditableWarning
            className="text-6xl md:text-9xl font-display font-black text-primary mb-8 tracking-tighter leading-[0.85] outline-none"
          >
            {displayTitle}
          </h1>
          
          <p 
            contentEditable={isAdminMode}
            onBlur={(e) => onUpdate('business.tagline', e.currentTarget.textContent || '')}
            suppressContentEditableWarning
            className="text-xl md:text-2xl text-primary/60 max-w-2xl mb-12 font-medium leading-relaxed outline-none"
          >
            {displayTagline}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-primary text-secondary rounded-2xl font-bold text-sm tracking-widest uppercase shadow-2xl shadow-primary/20"
            >
              {config.primaryCTA}
            </motion.button>
            <button className="px-10 py-5 glass border border-primary/10 rounded-2xl font-bold text-sm tracking-widest uppercase hover:bg-primary/5 transition-colors">
              Exploration Desk
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
