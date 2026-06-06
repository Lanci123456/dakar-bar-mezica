/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, MapPin, Phone, Mail, Award, Beer, Calendar, Sparkles } from 'lucide-react';

import Navbar from './components/Navbar';
import Home from './components/Home';
import Cenik from './components/Cenik';
import Dogodki from './components/Dogodki';
import Rezervacije from './components/Rezervacije';
import Kontakt from './components/Kontakt';
import AIPomocnik from './components/AIPomocnik';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('domov');

  // Render correct tab view dynamically with transitions
  const renderContent = () => {
    switch (activeTab) {
      case 'domov':
        return <Home setActiveTab={setActiveTab} />;
      case 'cenik':
        return <Cenik />;
      case 'dogodki':
        return <Dogodki />;
      case 'rezervacije':
        return <Rezervacije />;
      case 'kontakt':
        return <Kontakt />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col justify-between selection:bg-amber-500 selection:text-stone-950" id="main-app">
      
      {/* Navbar segment */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content flow container with page transitions */}
      <main className="flex-grow pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            id={`view-wrapper-${activeTab}`}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating chatbot assistant */}
      <AIPomocnik />

      {/* Premium Multi-column footer segment */}
      <footer className="bg-stone-900 border-t border-stone-850 py-12 px-4 sm:px-6 lg:px-8 text-xs sm:text-sm text-stone-400" id="global-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Intro */}
          <div className="space-y-4" id="footer-col-about">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center font-black text-stone-900 text-lg">
                D
              </div>
              <span className="text-lg font-bold text-white tracking-widest leading-none">DAKAR</span>
            </div>
            <p className="leading-relaxed">
              Sodobni kava bar in party center Mežice pod goro Peco. Najboljša kava, vrhunska piva, osvežilni koktajli ter balkan DJ večeri.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4" id="footer-col-links">
            <h3 className="text-white font-extrabold uppercase tracking-widest text-xs border-l-2 border-amber-500 pl-2">Hitre povezave</h3>
            <ul className="space-y-2 font-medium">
              <li>
                <button onClick={() => setActiveTab('domov')} className="hover:text-amber-500 transition-colors">Domov</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('cenik')} className="hover:text-amber-500 transition-colors">Ponudba & Cenik</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dogodki')} className="hover:text-amber-500 transition-colors">Dogodki & DJ Playlist</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('rezervacije')} className="hover:text-amber-500 transition-colors">Rezerviraj mizo</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact quick peek */}
          <div className="space-y-4" id="footer-col-contact">
            <h3 className="text-white font-extrabold uppercase tracking-widest text-xs border-l-2 border-amber-500 pl-2">Kje nas najdete</h3>
            <div className="space-y-3 font-semibold text-stone-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>Partizanska cesta 16, Mežica</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>+386 (0)41 829 411</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>info@dakar-mezica.si</span>
              </div>
            </div>
          </div>

          {/* Column 4: Quality Stamp */}
          <div className="space-y-4" id="footer-col-stamp">
            <h3 className="text-white font-extrabold uppercase tracking-widest text-xs border-l-2 border-amber-500 pl-2">Ponos & Kakovost</h3>
            <div className="bg-stone-950 p-4 border border-stone-850 rounded-xl space-y-2 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-amber-400">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-white text-xs">Premium Julius Meinl</span>
              </div>
              <p className="text-[11px] text-stone-500 leading-normal">
                S ponosom sodelujemo z znamko Julius Meinl za postrežbo najbolj premium kave v Koroški regiji.
              </p>
            </div>
          </div>

        </div>

        {/* Global copyright */}
        <div className="max-w-7xl mx-auto border-t border-stone-850 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-stone-500 text-xs">
          <span>&copy; 2026 Dakar Bar Mežica. Vse pravice pridržane.</span>
          <div className="flex gap-4 pt-2 sm:pt-0 font-medium">
            <span className="text-stone-300">Maša Krajnc s.p.</span>
            <span>•</span>
            <span className="text-stone-400 font-bold flex items-center gap-1">
              <Award className="w-3 h-3 text-amber-500" /> Vrhunska izkušnja
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
