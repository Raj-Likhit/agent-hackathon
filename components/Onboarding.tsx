"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Cpu, Store, Compass, Briefcase, Sparkles } from 'lucide-react';
import { BusinessDomain } from '@/lib/domain-config';
import { useOllama } from '@/lib/hooks/useOllama';

interface OnboardingProps {
  onComplete: (details: { name: string; type: string; domain: BusinessDomain; tagline: string }) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [files, setFiles] = useState<{ name: string; type: string; progress: number; analysis?: string }[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [domain, setDomain] = useState<BusinessDomain | null>(null);
  const { analyzeAsset } = useOllama();

  const domains = [
    { id: 'ADVENTURE', title: 'Adventure & Expeditions', icon: Compass, color: '#FF6B6B', desc: 'Rugged, itinerary-focused, map-heavy UI.' },
    { id: 'RETAIL', title: 'Modern Retail & Lifestyle', icon: Store, color: '#4ECDC4', desc: 'Clean, trust-focused, organic aesthetics.' },
    { id: 'GENERAL', title: 'Consulting & Strategy', icon: Briefcase, color: '#45B7D1', desc: 'Premium, data-dense, minimalist nodes.' }
  ];

  const simulateUpload = () => {
    setIsUploading(true);
    const mockFiles = [
      { name: 'business_plan.pdf', type: 'pdf', progress: 0 },
      { name: 'brand_assets.zip', type: 'zip', progress: 0 },
      { name: 'market_research.png', type: 'image', progress: 0 }
    ];
    setFiles(mockFiles);

    mockFiles.forEach(async (file, index) => {
      let p = 0;
      const interval = setInterval(() => {
        p += Math.random() * 30;
        if (p >= 100) {
          p = 100;
          clearInterval(interval);
          
          // Trigger AI analysis when file "uploads"
          analyzeAsset(file.name, file.type, domain || 'Business').then(res => {
            if (res) {
              setFiles(prev => {
                const next = [...prev];
                next[index].analysis = res;
                return next;
              });
            }
          });
        }
        setFiles(prev => {
          const next = [...prev];
          next[index].progress = p;
          return next;
        });
      }, 400);
    });

    setTimeout(() => {
      setIsUploading(false);
      // We wait longer if files are being analyzed? 
      // No, let's just let the user see the analysis results for a moment
      setTimeout(() => setStep(3), 2000);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      {/* Background with Ambient Glow */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[160px] opacity-50" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-2xl glass-dark border-white/5 p-12 rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-black uppercase tracking-widest border border-accent/20">
                  <Cpu size={12} /> Nexus Onboarding
                </div>
                <h1 className="text-4xl font-black text-white tracking-tight">What's your vision?</h1>
                <p className="text-white/40 text-sm">Tell us the name of your empire to begin the digitization.</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Business Name</label>
                  <input 
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Nexus consulting"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold placeholder:text-white/10 focus:outline-none focus:border-accent/50 focus:bg-white/10 transition-all text-xl"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Elevator Pitch (Tagline)</label>
                  <input 
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="Strategy Meets Tomorrow..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold placeholder:text-white/10 focus:outline-none focus:border-accent/50 focus:bg-white/10 transition-all text-lg"
                  />
                </div>
              </div>

              <button 
                disabled={!name}
                onClick={() => setStep(2)}
                className="group flex items-center justify-center gap-3 w-full py-5 bg-white text-primary rounded-2xl font-black uppercase tracking-widest hover:bg-accent transition-all disabled:opacity-50 disabled:hover:bg-white"
              >
                Harvest Knowledge <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ) : step === 2 ? (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <h1 className="text-4xl font-black text-white tracking-tight">Knowledge Harvest.</h1>
                <p className="text-white/40 text-sm">Feed the Nexus with PDFs, images, or brand assets to deepen its intelligence.</p>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-accent/5 rounded-[2rem] border-2 border-dashed border-white/10 group-hover:border-accent/50 transition-all" />
                <div className="relative p-12 flex flex-col items-center justify-center gap-4 text-center">
                  <div className="p-4 bg-white/5 rounded-2xl text-white/20 group-hover:text-accent transition-all">
                    <Sparkles size={32} />
                  </div>
                  <div>
                    <div className="text-white font-bold">Drop files here or click to browse</div>
                    <div className="text-white/20 text-xs mt-1">PDF, PNG, JPG, WEBP (Max 50MB)</div>
                  </div>
                </div>
                <input 
                  type="file" 
                  multiple 
                  className="absolute inset-0 opacity-0 cursor-pointer" 
                  onChange={simulateUpload}
                />
              </div>

              {files.length > 0 && (
                <div className="space-y-3">
                  {files.map((file, i) => (
                    <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-white/60 font-bold">{file.name}</span>
                        <span className="text-accent font-black">{Math.round(file.progress)}%</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${file.progress}%` }}
                          className="h-full bg-accent shadow-[0_0_10px_rgba(230,57,70,0.5)]"
                        />
                      </div>
                      {file.analysis && (
                        <motion.div 
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[10px] text-accent/80 italic font-medium pt-2 flex items-center gap-2"
                        >
                          <Sparkles size={10} /> {file.analysis}
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(1)}
                  className="px-8 py-5 bg-white/5 text-white/40 rounded-2xl font-black uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all"
                >
                  Back
                </button>
                <button 
                  onClick={() => setStep(3)}
                  className="flex-1 flex items-center justify-center gap-3 py-5 border border-white/10 text-white/60 rounded-2xl font-black uppercase tracking-widest hover:bg-white/5 transition-all"
                >
                  Skip for Now
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <h1 className="text-4xl font-black text-white tracking-tight">Select Domain.</h1>
                <p className="text-white/40 text-sm">The Agent will apply a tailored visual DNA based on your selection.</p>
              </div>

              <div className="grid gap-4">
                {domains.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDomain(d.id as BusinessDomain)}
                    className={`flex items-center gap-6 p-6 rounded-[2rem] border transition-all text-left group ${
                      domain === d.id 
                        ? 'bg-accent/10 border-accent shadow-[0_0_40px_-10px_rgba(230,57,70,0.3)]' 
                        : 'bg-white/5 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className={`p-4 rounded-2xl transition-all ${
                      domain === d.id ? 'bg-accent text-primary' : 'bg-white/5 text-white'
                    }`}>
                      <d.icon size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-black uppercase tracking-widest text-xs mb-1">{d.title}</div>
                      <div className="text-white/40 text-xs leading-relaxed">{d.desc}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(2)}
                  className="px-8 py-5 bg-white/5 text-white/40 rounded-2xl font-black uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all"
                >
                  Back
                </button>
                <button 
                  disabled={!domain}
                  onClick={() => onComplete({ name, tagline, domain: domain!, type: domains.find(d => d.id === domain)!.title })}
                  className="flex-1 flex items-center justify-center gap-3 py-5 bg-accent text-primary rounded-2xl font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_20px_40px_-10px_rgba(230,57,70,0.4)]"
                >
                  <Sparkles size={18} /> Activate Total OS
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
