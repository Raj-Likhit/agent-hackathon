"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, Bot, User, Sparkles } from 'lucide-react';
import { useOllama, OllamaMessage } from '@/lib/hooks/useOllama';
import { useDynamicState } from '@/lib/DynamicStateContext';

interface SideChatProps {
  currentDomain: string;
}

export const SideChat = ({ currentDomain }: SideChatProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<OllamaMessage[]>([
    { role: 'assistant', content: `Hello! I'm the Nexus Agent. I've analyzed your ${currentDomain} assets. How can I help you refine the website today?` }
  ]);
  const { chat, isLoading } = useOllama();
  const { applyOverride } = useDynamicState();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: OllamaMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    const systemPrompt = `You are the NexusCore Agent for a ${currentDomain} website. 
    The user can ask to change parts of the website (colors, text, sections).
    If the user asks for a specific change (e.g. "change hero title to Hello"), you must reply with a normal message AND include a JSON block at the end in this format:
    UI_OVERRIDE: {"key": "hero_title", "value": "New Title Content"}
    
    Supported keys: hero_title, hero_subtitle, stats_label_1, stats_value_1, primary_color, background_accent.
    Keep your normal response concise and premium.`;

    const response = await chat([
      { role: 'system', content: systemPrompt },
      ...messages,
      userMsg
    ]);

    if (response) {
      // Check for JSON override
      const match = response.match(/UI_OVERRIDE:\s*({.*})/);
      let displayContent = response;
      
      if (match) {
        try {
          const override = JSON.parse(match[1]);
          applyOverride(override.key, override.value);
          displayContent = response.replace(/UI_OVERRIDE:.*$/, '').trim();
        } catch (e) {
          console.error("Failed to parse AI override", e);
        }
      }

      setMessages(prev => [...prev, { role: 'assistant', content: displayContent }]);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 p-4 bg-primary-gold rounded-full shadow-2xl text-black flex items-center gap-2 font-bold"
      >
        <MessageSquare size={24} />
        <span className="hidden md:inline">Ask Nexus Agent</span>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-96 bg-black/90 backdrop-blur-2xl z-[60] border-l border-white/10 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-gold/10 rounded-lg">
                  <Bot className="text-primary-gold" size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold leading-none">Nexus Agent</h3>
                  <span className="text-[10px] text-primary-gold uppercase tracking-widest font-bold">Gemma:2B Powered</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide"
            >
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`p-2 rounded-lg h-fit ${msg.role === 'user' ? 'bg-primary-gold/20' : 'bg-white/5'}`}>
                    {msg.role === 'user' ? <User size={16} className="text-primary-gold" /> : <Bot size={16} className="text-primary-gold" />}
                  </div>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-primary-gold text-black font-medium rounded-tr-none' 
                      : 'bg-white/10 text-white/90 rounded-tl-none border border-white/5'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="p-2 rounded-lg h-fit bg-white/5">
                    <Bot size={16} className="text-primary-gold" />
                  </div>
                  <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                    <span className="w-1 h-1 bg-primary-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1 h-1 bg-primary-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1 h-1 bg-primary-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-6 border-t border-white/10 bg-black/40">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Tell Nexus to change something..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-primary-gold transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary-gold rounded-lg text-black hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100"
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="mt-4 text-[10px] text-white/30 text-center flex items-center justify-center gap-1">
                <Sparkles size={10} /> Real-time code synthesis active
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
