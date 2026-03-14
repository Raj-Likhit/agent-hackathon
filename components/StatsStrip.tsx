"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useDynamicState } from '@/lib/DynamicStateContext';

interface StatItem {
  label: string;
  value: string;
}

interface StatsStripProps {
  stats: StatItem[];
}

export default function StatsStrip({ stats }: StatsStripProps) {
  const { overrides } = useDynamicState();
  
  const displayStats = stats.map((stat, i) => {
    if (i === 0) {
      return {
        label: overrides.stats_label_1 || stat.label,
        value: overrides.stats_value_1 || stat.value
      };
    }
    return stat;
  });

  return (
    <div className="px-6 -mt-12 relative z-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-7xl mx-auto glass rounded-[2.5rem] p-10 grid grid-cols-2 md:grid-cols-4 gap-8 shadow-2xl shadow-black/5"
      >
        {displayStats.map((stat, idx) => (
          <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left border-r last:border-r-0 border-primary/5 pr-4">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-2">
              {stat.label}
            </span>
            <span className="text-4xl font-display font-black text-primary leading-none tracking-tighter">
              {stat.value}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
