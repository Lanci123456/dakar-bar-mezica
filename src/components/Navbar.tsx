/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Coffee, Beer, PartyPopper, Calendar, MapPin, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'domov', label: 'Domov', icon: Coffee },
    { id: 'cenik', label: 'Cenik', icon: Beer },
    { id: 'dogodki', label: 'Dogodki & DJ', icon: PartyPopper },
    { id: 'rezervacije', label: 'Rezervacije', icon: Calendar },
    { id: 'kontakt', label: 'Kontakt', icon: MapPin },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-stone-900/95 backdrop-blur-md border-b border-stone-800 shadow-xl overflow-hidden" id="dakar-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('domov')} id="nav-logo">
            <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20 transform hover:scale-105 transition-all">
              <span className="text-stone-900 font-black text-2xl tracking-tighter">D</span>
            </div>
            <div>
              <span className="text-xl font-bold text-white tracking-widest block leading-3">DAKAR</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-amber-500 font-semibold">Bar • Mežica</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-1 bg-stone-950/50 p-1 rounded-xl border border-stone-800/80">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive ? 'text-stone-900' : 'text-stone-400 hover:text-white hover:bg-stone-800/40'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-amber-500 rounded-lg"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}
                  <Icon className={`w-4 h-4 z-10 transition-transform ${isActive ? 'scale-110' : ''}`} />
                  <span className="z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Assistant Highlight Tag Desktop */}
          <div className="hidden lg:flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full" id="tag-pomočnik">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="text-xs text-amber-200 font-medium">Virtualni Pomočnik Spodaj</span>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
              aria-controls="mobile-menu"
              aria-expanded="false"
              id="mobile-menu-toggle"
            >
              <span className="sr-only">Odpri glavni meni</span>
              {isOpen ? <X className="block h-6 h-6" /> : <Menu className="block h-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-stone-800/80 bg-stone-900/98 px-4 pb-4 pt-2 space-y-1 shadow-inner"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-item-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-base font-semibold transition-all ${
                    isActive 
                      ? 'bg-amber-500 text-stone-900 shadow-md shadow-amber-500/10' 
                      : 'text-stone-300 hover:bg-stone-800/50 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <div className="pt-4 border-t border-stone-800/80 mt-2 flex items-center gap-2 justify-center py-2 text-stone-400 text-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
              <span>Dakar Bar Mežica • Dobrodošli</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
