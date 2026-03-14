'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Database, Brain, Search, Code, Check } from 'lucide-react';

interface IngestionSimulatorProps {
  onComplete: () => void;
  businessName: string;
  data: any;
}

const steps = [
  { id: 1, text: "Ingesting raw business dump...", icon: Database },
  { id: 2, text: "Identifying business domain architecture...", icon: Search },
  { id: 3, text: "Extracting inventory & pricing data...", icon: Brain },
  { id: 4, text: "Generating polymorphic UI DNA...", icon: Code },
  { id: 5, text: "Building live Digital Twin...", icon: ShieldCheck },
];

export const IngestionSimulator: React.FC<IngestionSimulatorProps> = ({ onComplete, businessName, data }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (currentStep < steps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        // Add domain-specific logic logs
        const newLogs = [
          `[INTEL] Analyzing brand footprint for ${businessName}...`,
          `[DATA] FOUND HARVESTED ASSETS. Analyzing deep context...`,
          `[AI] Gemma:2B identifying strategic asset placements...`,
          `[DNA] Heuristic match: DOMAIN_TYPE_${data?.business?.domain || 'GENERAL'}.`,
          `[UI] Applying AI-driven overrides to layout...`
        ];
        setLogs(prev => [...prev, newLogs[currentStep] || "Initializing subsystem..."]);
      }, 1200);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(onComplete, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentStep, onComplete, businessName, data]);

  return (
    <div className="fixed inset-0 z-[100] bg-secondary flex items-center justify-center p-6 overflow-hidden font-sans">
      {/* Background Decorative Elements - Cinematic */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-2/3 h-2/3 bg-accent/30 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-2/3 h-2/3 bg-primary/20 blur-[150px] rounded-full" />
        
        {/* Moving Digital Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
              animate={{ 
                y: [0, -100],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5]
              }}
              transition={{ 
                duration: 2 + Math.random() * 2, 
                repeat: Infinity, 
                delay: Math.random() * 2 
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-2xl w-full relative flex flex-col md:flex-row gap-12 items-center">
        {/* Left: Visual Focus */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="text-center mb-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="inline-block p-6 glass rounded-[2.5rem] mb-6 shadow-2xl relative"
            >
              <div className="absolute inset-0 bg-accent/10 rounded-[2.5rem] animate-ping" />
              <Brain className="w-16 h-16 text-accent relative z-10" />
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-4xl font-display font-black text-primary mb-2 tracking-tighter"
            >
              Nexus Intelligence
            </motion.h2>
            <p className="text-primary/60 font-medium italic">Constructing {businessName}...</p>
          </div>

          <div className="w-full space-y-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index < currentStep;
              const isActive = index === currentStep;

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: (isCompleted || isActive) ? 1 : 0.2,
                    x: 0,
                    scale: isActive ? 1.05 : 1
                  }}
                  className={`flex items-center gap-4 p-4 rounded-xl glass transition-all ${isActive ? 'bg-primary/5 border-accent/20' : 'border-transparent'}`}
                >
                  <div className={`p-1.5 rounded-lg ${isCompleted ? 'bg-green-500/10 text-green-500' : isActive ? 'bg-accent/10 text-accent animate-pulse' : 'bg-primary/5 text-primary/40'}`}>
                    {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <span className={`text-xs font-bold ${isActive ? 'text-primary' : isCompleted ? 'text-primary/60' : 'text-primary/30'}`}>
                    {step.text}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right: Live Intel Stream */}
        <div className="w-full md:w-1/2">
          <div className="glass rounded-3xl p-6 h-64 flex flex-col border-primary/5 shadow-inner bg-secondary/50">
            <div className="flex items-center gap-2 mb-4 border-b border-primary/5 pb-3">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="ml-2 text-[10px] font-black text-primary/30 uppercase tracking-widest">Live Intel Stream</span>
            </div>
            <div className="overflow-y-auto flex-grow space-y-3 pr-2 scrollbar-none">
              <AnimatePresence>
                {logs.map((log, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-3 text-[11px] font-mono"
                  >
                    <span className="text-accent opacity-50">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                    <span className="text-primary/70">{log}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div className="h-1" />
            </div>
            {currentStep < steps.length && (
              <div className="mt-4 pt-3 border-t border-primary/5 flex items-center justify-between">
                <span className="text-[9px] font-black text-accent uppercase animate-pulse">Processing...</span>
                <span className="text-[9px] font-black text-primary/20 uppercase">{Math.round((currentStep/steps.length)*100)}% Complete</span>
              </div>
            )}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-black text-primary/20 uppercase tracking-[0.5em]"
        >
          NexusCore Collective • v1.0.4-agentic
        </motion.div>
      </div>
    </div>
  );
};
