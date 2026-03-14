"use client";

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StatsStrip from '@/components/StatsStrip';
import ServiceCard from '@/components/ServiceCard';
import AdminToolbar from '@/components/AdminToolbar';
import { trekoTripData } from '@/lib/demo-data';
import { organicKiranaData } from '@/lib/kirana-data';
import { generalBusinessData } from '@/lib/general-data';
import { NexusCoreData } from '@/lib/nexus-schema';
import { DOMAIN_CONFIG, BusinessDomain } from '@/lib/domain-config';
import { IngestionSimulator } from '@/components/IngestionSimulator';
import { BackgroundEngine } from '@/components/BackgroundEngine';
import { Login } from '@/components/Login';
import { Onboarding } from '@/components/Onboarding';
import { SideChat } from '@/components/SideChat';

export default function Home() {
  const [appState, setAppState] = useState<'login' | 'onboarding' | 'dashboard'>('login');
  const [data, setData] = useState<NexusCoreData>(trekoTripData);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isIngesting, setIsIngesting] = useState(false);

  // Onboarding completion
  const handleOnboardingComplete = (details: { name: string; type: string; domain: BusinessDomain; tagline: string }) => {
    setIsIngesting(true);
    setAppState('dashboard');

    // Choose base template
    let baseTemplate = trekoTripData;
    if (details.domain === 'RETAIL') baseTemplate = organicKiranaData;
    if (details.domain === 'GENERAL') baseTemplate = generalBusinessData;

    // Merge onboarding data
    const personalizedData = {
      ...baseTemplate,
      business: {
        ...baseTemplate.business,
        name: details.name,
        type: details.type,
        tagline: details.tagline,
        domain: details.domain
      }
    };

    setTimeout(() => {
      setData(personalizedData);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  // Demo Switcher logic
  const switchDemo = (type: 'adventure' | 'retail' | 'general') => {
    setIsIngesting(true);
    let targetData = trekoTripData;
    if (type === 'retail') targetData = organicKiranaData;
    if (type === 'general') targetData = generalBusinessData;
    
    // Simulate ingestion delay before setting data
    setTimeout(() => {
      setData(targetData);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100); 
  };

  const domainConfig = DOMAIN_CONFIG[data.business.domain || 'GENERAL'];

  // Persistence logic
  useEffect(() => {
    const saved = localStorage.getItem(`nexuscore_${data.business.domain.toLowerCase()}_data`);
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved data", e);
      }
    }
  }, [data.business.domain]);

  const handleSave = () => {
    localStorage.setItem(`nexuscore_${data.business.domain.toLowerCase()}_data`, JSON.stringify(data));
    alert(`${data.business.name} profile saved!`);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexuscore_${data.business.name.toLowerCase().replace(/\s/g, '_')}_profile.json`;
    a.click();
  };

  const updateBusinessField = (path: string, value: string) => {
    const newData = { ...data };
    if (path === 'business.name') newData.business.name = value;
    if (path === 'business.tagline') newData.business.tagline = value;
    setData(newData);
  };

  const updateServiceField = (id: string, field: string, value: any) => {
    const newData = { ...data };
    const idx = newData.services.findIndex(s => s.id === id);
    if (idx !== -1) {
      (newData.services[idx] as any)[field] = value;
      setData(newData);
    }
  };

  const dynamicStats = [
    { label: domainConfig.statLabels[0], value: data.services.length.toString() },
    { label: domainConfig.statLabels[1], value: data.services[0]?.maxAltitude || "Premium" },
    { label: domainConfig.statLabels[2], value: "₹" + Math.min(...data.services.map(s => s.price)).toLocaleString() },
    { label: domainConfig.statLabels[3], value: data.business.certifications[0]?.split(' ')[0] || "Verified" }
  ];

  return (
    <main 
      className="min-h-screen selection:bg-accent selection:text-primary transition-colors duration-700 font-sans"
      style={{
        '--primary': domainConfig.colors.primary,
        '--accent': domainConfig.colors.accent,
        '--secondary': domainConfig.colors.background,
        '--color-primary': domainConfig.colors.primary,
        '--color-accent': domainConfig.colors.accent,
        '--color-secondary': domainConfig.colors.background,
      } as React.CSSProperties}
    >
      <BackgroundEngine domain={data.business.domain} />
      
      <AnimatePresence mode="wait">
        {appState === 'login' && (
          <Login key="login" onLogin={() => setAppState('onboarding')} />
        )}
        
        {appState === 'onboarding' && (
          <Onboarding key="onboarding" onComplete={handleOnboardingComplete} />
        )}

        {appState === 'dashboard' && (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative"
          >
            <AnimatePresence>
              {isIngesting && (
                <IngestionSimulator 
                  businessName={data.business.name} 
                  data={data}
                  onComplete={() => setIsIngesting(false)} 
                />
              )}
            </AnimatePresence>

            <Navbar businessName={data.business.name} tagline={data.business.tagline} />
            
            <Hero 
              businessName={data.business.name} 
              tagline={data.business.tagline} 
              domain={data.business.domain}
              isAdminMode={isAdminMode} 
              onUpdate={updateBusinessField}
            />
            
            <StatsStrip stats={dynamicStats} />

            {/* Services Grid */}
            <section id="services" className="max-w-7xl mx-auto px-6 py-24">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <span className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Our {data.business.domain} Inventory</span>
                  <h2 className="text-4xl md:text-5xl font-display font-black text-primary">Discover {data.business.name}</h2>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => switchDemo('adventure')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${data.business.domain === 'ADVENTURE' ? 'bg-primary text-secondary' : 'glass'}`}
                  >
                    Demo: Adventure
                  </button>
                  <button 
                    onClick={() => switchDemo('retail')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${data.business.domain === 'RETAIL' ? 'bg-primary text-secondary' : 'glass'}`}
                  >
                    Demo: Retail
                  </button>
                  <button 
                    onClick={() => switchDemo('general')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${data.business.domain === 'GENERAL' ? 'bg-primary text-secondary' : 'glass'}`}
                  >
                    Demo: General
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.services.sort((a,b) => a.price - b.price).map((service) => (
                  <ServiceCard 
                    key={service.id} 
                    service={service} 
                    domain={data.business.domain}
                    isAdminMode={isAdminMode}
                    onUpdate={updateServiceField}
                  />
                ))}
              </div>
            </section>

            {/* About Section */}
            <section id="about" className="max-w-7xl mx-auto px-6 py-24 border-t border-primary/5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="glass p-12 rounded-[3rem]">
                  <h3 className="text-3xl font-display font-bold mb-6">Always Included</h3>
                  <ul className="space-y-4">
                    {data.universalInclusions.map((inc, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-primary/70">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-4xl font-display font-black mb-6">About {data.business.name}</h2>
                  <p className="text-lg text-primary/70 leading-relaxed mb-8">
                    At {data.business.name}, we specialize in {data.business.type.toLowerCase()} services tailored for our community. 
                    Our commitment to excellence ensures that every interaction with our {data.business.domain.toLowerCase()} solutions 
                    is built on trust, quality, and personalized care.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {data.business.certifications.map((cert, i) => (
                      <div key={i} className="px-4 py-2 bg-primary/5 rounded-xl border border-primary/10 text-xs font-bold text-primary/60">
                        {cert}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <footer id="contact" className="max-w-7xl mx-auto px-6 py-24 border-t border-primary/5 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-primary/40 mb-6 block">Get in Touch with Us</span>
              <h2 className="text-5xl md:text-7xl font-display font-black mb-12">{data.business.name}</h2>
              <div className="flex flex-wrap justify-center gap-12 text-sm font-medium">
                <a href={`tel:${data.business.phone}`} className="hover:text-accent transition-colors">{data.business.phone}</a>
                <a href={`mailto:${data.business.email}`} className="hover:text-accent transition-colors">{data.business.email}</a>
                <a href={data.business.website} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">{data.business.website}</a>
              </div>
              <p className="mt-20 text-[10px] text-primary/30 uppercase tracking-[0.4em]">
                &copy; {new Date().getFullYear()} {data.business.name} — Powered by NexusCore
              </p>
            </footer>

            <AdminToolbar 
              isAdminMode={isAdminMode} 
              toggleAdminMode={() => setIsAdminMode(!isAdminMode)} 
              onSave={handleSave} 
              onExport={handleExport} 
            />

            <SideChat currentDomain={data.business.domain} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
