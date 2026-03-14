"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Save, Download, Eye, EyeOff, Cpu, ShieldCheck, Database } from 'lucide-react';

interface AdminToolbarProps {
  isAdminMode: boolean;
  toggleAdminMode: () => void;
  onExport: () => void;
  onSave: () => void;
}

export default function AdminToolbar({ isAdminMode, toggleAdminMode, onExport, onSave }: AdminToolbarProps) {
  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]"
    >
      <div className="glass-dark border-white/10 px-8 py-4 rounded-[2rem] flex items-center gap-8 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-4 pr-8 border-r border-white/5">
          <div className="p-2 bg-accent/20 rounded-xl">
            <Cpu className="text-accent" size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-white text-[10px] font-black uppercase tracking-[0.2em]">Nexus Intelligence</span>
            <span className="text-white/40 text-[8px] font-bold uppercase tracking-widest">Version 2.0.4 - Active</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={toggleAdminMode}
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              isAdminMode ? 'bg-accent text-primary' : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            {isAdminMode ? <ShieldCheck size={14} /> : <Eye size={14} />}
            {isAdminMode ? 'Guard Mode' : 'Refine Twin'}
          </button>

          {isAdminMode && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <button 
                onClick={onSave}
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white text-primary hover:bg-white/90 transition-all shadow-xl shadow-white/10"
              >
                <Save size={14} /> Commit
              </button>
              <button 
                onClick={onExport}
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white/5 text-white/60 hover:bg-white/10 transition-all"
              >
                <Database size={14} /> Snapshot
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
