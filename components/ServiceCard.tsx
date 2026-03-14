"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, Clock, CreditCard, ShieldCheck } from 'lucide-react';
import { ServiceListing } from '@/lib/nexus-schema';
import { DOMAIN_CONFIG, BusinessDomain } from '@/lib/domain-config';

interface ServiceCardProps {
  service: ServiceListing;
  domain: BusinessDomain;
  isAdminMode?: boolean;
  onUpdate?: (id: string, field: string, value: any) => void;
}

export default function ServiceCard({ service, domain, isAdminMode = false, onUpdate }: ServiceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const config = DOMAIN_CONFIG[domain || 'GENERAL'];
  const isGeneral = domain === 'GENERAL';

  const getBadgeStyle = (val: string) => {
    const v = val?.toLowerCase() || '';
    if (isGeneral) return 'bg-primary/5 text-primary/60 border-primary/10';
    if (v.includes('easy') || v.includes('regular')) return 'bg-green-500/10 text-green-600 border-green-500/20';
    if (v.includes('moderate') || v.includes('popular')) return 'bg-amber-500/10 text-amber-600 border-amber-500/20';
    return 'bg-red-500/10 text-red-600 border-red-500/20';
  };

  const getMetaValue = (idx: number) => {
    // Dynamic mapping based on domain
    if (isGeneral) {
      return [service.durationLabel, "Tier 1", service.maxAltitude || "Optimized"][idx];
    }
    return [service.durationLabel, service.maxAltitude || service.priceLabel, service.totalDistance || service.type][idx];
  };

  return (
    <motion.div 
      layout
      className={`glass rounded-[2.5rem] overflow-hidden flex flex-col group transition-all duration-500 hover:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] ${isAdminMode ? 'ring-2 ring-accent ring-offset-4' : ''}`}
    >
      {/* Card Header */}
      <div className="bg-primary/5 p-8 pb-4">
        <div className="flex justify-between items-start mb-6">
          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${getBadgeStyle(service.difficulty)}`}>
            {service.difficulty || service.type}
          </span>
          {service.emiAvailable && (
            <div className="flex items-center gap-1.5 text-[10px] font-black text-accent uppercase tracking-wider">
              <CreditCard size={14} /> {isGeneral ? 'Financing' : 'Flex-Pay'}
            </div>
          )}
        </div>
        <h3 
          contentEditable={isAdminMode}
          onBlur={(e) => onUpdate?.(service.id, 'name', e.currentTarget.textContent || '')}
          suppressContentEditableWarning
          className="text-3xl font-display font-bold text-primary mb-2 tracking-tight group-hover:text-accent transition-colors leading-tight outline-none"
        >
          {service.name}
        </h3>
        <p className="text-xs text-primary/40 flex items-center gap-1.5 font-bold uppercase tracking-widest">
          {isGeneral ? <ShieldCheck size={12} className="text-accent" /> : <MapPin size={12} className="text-accent" />}
          {service.startLocation} {service.endLocation && !isGeneral ? `→ ${service.endLocation}` : ''}
        </p>
      </div>

      {/* Meta Strip - Dynamic */}
      <div className="grid grid-cols-3 border-y border-primary/5 bg-secondary/30">
        {config.metaIcons.map((Icon, idx) => (
          <div key={idx} className="p-5 flex flex-col items-center gap-1.5 border-r last:border-0 border-primary/5">
            <Icon size={18} className="text-primary/30" />
            <span className="text-[9px] font-black uppercase text-primary/30 tracking-widest">{config.metaLabels[idx]}</span>
            <span className="text-xs font-bold text-primary truncate max-w-full">
              {getMetaValue(idx)}
            </span>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="p-8 flex-grow">
        <p 
          contentEditable={isAdminMode}
          onBlur={(e) => onUpdate?.(service.id, 'shortDescription', e.currentTarget.textContent || '')}
          suppressContentEditableWarning
          className="text-sm text-primary/60 mb-8 leading-relaxed font-medium outline-none"
        >
          {service.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {service.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-primary/5 text-[10px] font-black uppercase tracking-wider text-primary/40 rounded-xl border border-primary/5">
              {tag}
            </span>
          ))}
        </div>

        {/* Deliverables/Itinerary Accordion */}
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between py-4 px-6 bg-primary text-secondary rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary/90 transition-all shadow-xl shadow-primary/10"
        >
          {isGeneral ? 'Strategic Roadmap' : 'Full Itinerary'}
          <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
            <ChevronDown size={16} />
          </motion.div>
        </button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-6 space-y-6 pt-6 border-t border-primary/5">
                {service.itinerary.map((item, idx) => (
                  <div key={idx} className="relative pl-6 border-l-2 border-accent/20 py-1">
                    <div className="absolute -left-[5px] top-2.5 w-2 h-2 rounded-full bg-accent" />
                    <h4 className="text-xs font-black text-primary uppercase tracking-wider mb-2">{isGeneral ? `Phase ${idx+1}: ${item.title}` : item.title}</h4>
                    <p className="text-[12px] text-primary/60 leading-relaxed font-medium">{item.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="p-8 pt-0 mt-auto">
        <div className="flex items-center justify-between gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-primary/30 uppercase tracking-[0.2em] mb-1">{isGeneral ? 'Investment' : 'Value Index'}</span>
            <div className="flex items-baseline gap-1 leading-none">
              <span className="text-sm font-bold text-primary/40">{service.currency}</span>
              <span className="text-4xl font-display font-black text-primary tracking-tighter">{service.price.toLocaleString()}</span>
            </div>
          </div>
          <motion.button 
            whileHover={{ x: 5 }}
            className="p-5 bg-accent text-secondary rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-accent/20"
          >
            {isGeneral ? 'Retain Now' : 'Activate'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
