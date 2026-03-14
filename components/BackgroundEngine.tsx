"use client";

import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BusinessDomain } from '@/lib/domain-config';

interface BackgroundEngineProps {
  domain: BusinessDomain;
}

export const BackgroundEngine: React.FC<BackgroundEngineProps> = ({ domain }) => {
  const isAdventure = domain === 'ADVENTURE';
  const isRetail = domain === 'RETAIL';
  const isGeneral = domain === 'GENERAL';

  // State to store random values for particles to avoid hydration mismatch
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    if (isRetail) {
      const newParticles = [...Array(15)].map((_, i) => ({
        width: Math.random() * 4 + 2,
        height: Math.random() * 4 + 2,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        moveY: -100 - Math.random() * 50,
        moveX: (Math.random() - 0.5) * 40,
        duration: 10 + Math.random() * 10
      }));
      setParticles(newParticles);
    }
  }, [isRetail]);

  // Adventure: Topographic Radar & Kinetic Paths
  const AdventureBg = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Dynamic Contour Lines */}
      <motion.div 
        animate={{ 
          scale: [1, 1.05, 1],
          opacity: [0.03, 0.05, 0.03]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0"
      >
        <svg viewBox="0 0 1000 1000" className="w-[150%] h-[150%] -top-1/4 -left-1/4">
          {[...Array(8)].map((_, i) => (
            <path
              key={i}
              d={`M0,${100 * i} Q250,${100 * i - 50} 500,${100 * i + 100} T1000,${100 * i}`}
              fill="none"
              stroke="currentColor"
              strokeWidth={1 + i % 3}
              className="text-primary"
            />
          ))}
        </svg>
      </motion.div>

      {/* Coordinate HUD Elements */}
      <div className="absolute top-12 left-12 opacity-10 flex flex-col gap-1 font-mono text-[10px] text-primary">
          <div className="flex gap-2"><span>LAT:</span> <span className="font-black">28.6139° N</span></div>
          <div className="flex gap-2"><span>LON:</span> <span className="font-black">77.2090° E</span></div>
          <motion.div 
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-2 w-12 h-[1px] bg-primary"
          />
      </div>

      {/* Pulse Radar Effect */}
      <div className="absolute bottom-1/4 right-1/4">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0.2 }}
            animate={{ scale: 4, opacity: 0 }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              delay: i * 1.3,
              ease: "easeOut"
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-accent/20 rounded-full"
          />
        ))}
      </div>
    </div>
  );

  // Retail: Organic Soft Gradients & Floating Grains
  const RetailBg = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Ambient Organic Blobs */}
      <motion.div 
        animate={{ 
          x: [0, 40, -40, 0],
          y: [0, -60, 60, 0],
          scale: [1, 1.1, 0.9, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-0 w-full h-full opacity-30"
      >
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[180px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[700px] h-[700px] bg-primary/5 rounded-full blur-[200px]" />
      </motion.div>

      {/* Floating Micro-Grains (Natural/Organic feel) */}
      <div className="absolute inset-0">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/10"
            style={{
              width: p.width,
              height: p.height,
              left: p.left,
              top: p.top,
            }}
            animate={{ 
              y: [0, p.moveY],
              x: [0, p.moveX],
              opacity: [0, 0.4, 0],
              rotate: [0, 180]
            }}
            transition={{ 
              duration: p.duration, 
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Static Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
    </div>
  );

  // General: Technical Node Network (Refined)
  const GeneralBg = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.05]" 
        style={{ 
          backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }} 
      />
      
      {/* Scanner Line */}
      <motion.div 
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent z-10"
      />

      {/* Floating Data Nodes */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
          className="relative w-[1400px] h-[1400px]"
        >
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-primary/20 rounded-full"
              style={{
                left: `${50 + 40 * Math.cos((i * 30 * Math.PI) / 180)}%`,
                top: `${50 + 40 * Math.sin((i * 30 * Math.PI) / 180)}%`,
              }}
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                delay: i * 0.3 
              }}
            />
          ))}
          
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.07]">
            <div className="w-[1000px] h-[1000px] border border-primary rounded-full" />
            <div className="w-[600px] h-[600px] border border-primary/50 rounded-full" />
            <div className="w-[300px] h-[300px] border border-primary/30 rounded-full" />
          </div>
        </motion.div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[-1] bg-secondary pointer-events-none">
      {isAdventure && <AdventureBg />}
      {isRetail && <RetailBg />}
      {isGeneral && <GeneralBg />}
    </div>
  );
};
