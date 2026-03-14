"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Shield, ArrowRight, Lock } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-[#050505]">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 opacity-10" style={{ 
        backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-12 space-y-4">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="p-4 bg-accent/20 rounded-3xl border border-accent/20 shadow-[0_0_50px_-10px_rgba(230,57,70,0.3)]"
          >
            <Cpu className="text-accent" size={32} />
          </motion.div>
          <div className="text-center">
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase mb-1">NexusCore</h1>
            <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em]">Total Business OS</p>
          </div>
        </div>

        <div className="glass-dark border-white/5 p-10 rounded-[2.5rem] shadow-2xl space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Terminal ID (Email)</label>
              <div className="relative">
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@nexus.ai"
                  suppressHydrationWarning={true}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold placeholder:text-white/10 focus:outline-none focus:border-accent/50 focus:bg-white/10 transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Access Key (Password)</label>
              <div className="relative">
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  suppressHydrationWarning={true}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold placeholder:text-white/10 focus:outline-none focus:border-accent/50 focus:bg-white/10 transition-all"
                />
              </div>
            </div>
          </div>

          <button 
            onClick={onLogin}
            suppressHydrationWarning={true}
            className="group flex items-center justify-center gap-3 w-full py-5 bg-white text-primary rounded-2xl font-black uppercase tracking-widest hover:bg-accent transition-all shadow-[0_20px_40px_-10px_rgba(255,255,255,0.1)]"
          >
             Initialize Nexus <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="flex items-center justify-between text-[10px] font-bold text-white/20 uppercase tracking-widest px-2">
            <div className="flex items-center gap-2"><Lock size={12} /> Encrypted</div>
            <div className="flex items-center gap-2">Protocol 2.4.0 <Shield size={12} /></div>
          </div>
        </div>

        <div className="mt-8 text-center text-white/10 text-[9px] font-bold uppercase tracking-[0.4em]">
          Bespoke Business Intelligence // Proprietary System
        </div>
      </motion.div>
    </div>
  );
};
