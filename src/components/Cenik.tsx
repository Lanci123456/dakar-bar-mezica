/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Sliders, ThumbsUp, Coffee, Beer, GlassWater, Utensils, Award } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

export default function Cenik() {
  const [selectedCategory, setSelectedCategory] = useState<string>('vse');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Sestavljalec koktajlov (Interactive drink creator)
  const [cocktailBase, setCocktailBase] = useState<string>('gin');
  const [cocktailFlavor, setCocktailFlavor] = useState<string>('brin');

  const categories = [
    { id: 'vse', label: 'Vse', icon: Sliders },
    { id: 'kava', label: 'Topli napitki', icon: Coffee },
    { id: 'pijace', label: 'Brezalkoholne', icon: GlassWater },
    { id: 'pivo_vino', label: 'Pivo & Vino', icon: Beer },
    { id: 'koktajli', label: 'Koktajli', icon: Award },
    { id: 'prigrizki', label: 'Prigrizki', icon: Utensils },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'vse' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Calculate mixed drink based on builder choice
  const getSimulatedMix = () => {
    if (cocktailBase === 'gin') {
      if (cocktailFlavor === 'brin') return { name: 'Premium Koroški Gin Tonic', price: '5,90 €', desc: 'Slovenski craft gin s Koroške s Fever-Tree tonicom ter brinovimi jagodami.', matchRating: '100%' };
      if (cocktailFlavor === 'limona') return { name: 'London Lemon Gin', price: '5,40 €', desc: 'Osvežujoč London Dry Gin z dodatkom sveže stisnjenega limoninega soka in schweppes tonica.', matchRating: '95%' };
      return { name: 'Berry Punch Gin', price: '5,60 €', desc: 'Aromatična mešanica gina s sadnimi gozdnimi sadeži in ledom.', matchRating: '90%' };
    }
    if (cocktailBase === 'rum') {
      if (cocktailFlavor === 'meta') return { name: 'Classic Mojito', price: '5,60 €', desc: 'Svetli rum, velika porcija sveže mente, rjavi sladkor, sveža limeta in gazirana voda.', matchRating: '100%' };
      return { name: 'Cuba Libre Citrus', price: '5,50 €', desc: 'Tradicionalni rum s Coca-Colo, obilico ledu in rezino citrusov.', matchRating: '92%' };
    }
    if (cocktailBase === 'penina') {
      if (cocktailFlavor === 'meta') return { name: 'Hugo Spritz', price: '4,80 €', desc: 'Inovativno gladek koktajl s sirupom bezga, mete, limete in kakovostne penine.', matchRating: '100%' };
      if (cocktailFlavor === 'pomoranca') return { name: 'Aperol Spritz Orange', price: '4,90 €', desc: 'Kraljevska mešanica Aperola, penine, Radenske in svežih pomaranč.', matchRating: '100%' };
      return { name: 'Classic Royal Mimosa', price: '5,00 €', desc: 'Elegantna penina pomešana z osvežujočim naravnim pomarančnim sokom.', matchRating: '88%' };
    }
    // No alcohol / Brezalkoholno
    if (cocktailFlavor === 'meta' || cocktailFlavor === 'limona') {
      return { name: 'Domači Ledeni Čaj Breskev-Meta', price: '2,80 €', desc: 'Izjemen hišni čaj, skuhan in ohlajen z dodatkom svežih mentinih lističev in limone.', matchRating: '98%' };
    }
    return { name: 'Sveža Domaća Limonada z okusom', price: '2,90 €', desc: 'Bogata citrusna osvežitev z izbranim sirupom po vaši želji.', matchRating: '95%' };
  };

  const mixedDrink = getSimulatedMix();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16" id="cenik-view">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full font-bold tracking-widest border border-amber-500/20">Ponudba Dakar Bar</span>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">KARTA PIJAČ & PRIGRIZKOV</h1>
        <div className="h-1.5 w-20 bg-amber-500 mx-auto rounded-full" />
        <p className="text-stone-400">Izberite med skrbno izbranimi kofeinacijami, hladnimi pivskimi osvežitvami, domačimi sokovi ter slastnimi prigrizki za lakoto.</p>
      </div>

      {/* Interactive Builder widget (Aesthetic Sidebar or Header card) */}
      <section className="bg-stone-900/60 rounded-3xl border border-stone-850 p-6 sm:p-8 flex flex-col lg:flex-row gap-8 items-center justify-between" id="interactive-drink-builder">
        <div className="space-y-4 max-w-lg">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERAKTIVNI ŠANK</span>
          </div>
          <h2 className="text-2xl font-bold text-white">Sestavi svojo idealno mešanico</h2>
          <p className="text-stone-400 text-sm leading-relaxed">
            Se ne moreš odločiti? Izberi svojo priljubljeno alkoholno ali brezalkoholno osnovo ter prevladujoč okus, naš "virtualni barman" pa ti bo takoj zmešal popoln koktajl na našem ceniku!
          </p>
          
          <div className="space-y-4 pt-2">
            {/* Base select */}
            <div className="space-y-2">
              <span className="text-xs text-stone-500 font-bold uppercase tracking-wider block">1. Izberi osnovo:</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'gin', label: 'Premium Gin' },
                  { id: 'rum', label: 'Beli Rum' },
                  { id: 'penina', label: 'Penina & Vino' },
                  { id: 'brez', label: 'Brezalkoholno' }
                ].map((base) => (
                  <button
                    key={base.id}
                    onClick={() => setCocktailBase(base.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                      cocktailBase === base.id
                        ? 'bg-amber-500 border-amber-500 text-stone-950'
                        : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-white'
                    }`}
                  >
                    {base.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Flavor select */}
            <div className="space-y-2">
              <span className="text-xs text-stone-500 font-bold uppercase tracking-wider block">2. Dodaj prevladujoč okus:</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'brin', label: 'Gozdni brin / Tonic' },
                  { id: 'meta', label: 'Sveža mita' },
                  { id: 'limona', label: 'Sveža limona' },
                  { id: 'pomoranca', label: 'Sladka pomaranča' }
                ].map((flavor) => (
                  <button
                    key={flavor.id}
                    onClick={() => setCocktailFlavor(flavor.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                      cocktailFlavor === flavor.id
                        ? 'bg-amber-500 border-amber-500 text-stone-950'
                        : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-white'
                    }`}
                  >
                    {flavor.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Builder Result Display Card */}
        <div className="w-full lg:w-96 bg-stone-950 rounded-2xl p-6 border border-amber-500/20 relative overflow-hidden flex flex-col justify-between h-64 shadow-lg shadow-amber-500/5" id="builder-cocktail-result">
          <div className="absolute top-0 right-0 py-1.5 px-3 bg-amber-500 text-stone-950 text-[10px] font-black uppercase rounded-bl-xl tracking-wider">
            Match: {mixedDrink.matchRating}
          </div>
          
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-500">Predlagana pijača zate:</span>
            <h3 className="text-xl font-bold text-white">{mixedDrink.name}</h3>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">{mixedDrink.desc}</p>
          </div>

          <div className="flex items-center justify-between border-t border-stone-900 pt-4 mt-2">
            <span className="text-2xl font-black text-white">{mixedDrink.price}</span>
            <span className="text-[10px] italic text-stone-500">Postreženo z ledom v kozarcu</span>
          </div>
        </div>
      </section>

      {/* Menu Filter and Search Bar */}
      <div className="space-y-6" id="menu-browsing">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between" id="menu-search-filter">
          
          {/* Categories select (Desktop scroll bar style) */}
          <div className="flex overflow-x-auto pb-2 w-full lg:w-auto scrollbar-thin scrollbar-thumb-stone-850 gap-2 px-1">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  id={`category-btn-${cat.id}`}
                  className={`flex items-center gap-2 h-11 px-5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/10'
                      : 'bg-stone-900 text-stone-400 hover:bg-stone-850 hover:text-white border border-stone-850'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-80">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-stone-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Išči kavo, pivo, sendviče..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-stone-900 border border-stone-800 rounded-xl text-stone-300 placeholder-stone-500 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

        </div>

        {/* Menu Grid Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                id={`menu-item-card-${item.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-stone-900/40 p-6 rounded-2xl border border-stone-850 flex flex-col justify-between hover:border-stone-800 transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-lg text-white group-hover:text-amber-400 transition-colors uppercase leading-snug">{item.name}</h3>
                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      <span className="text-amber-400 font-extrabold text-lg">{item.price.toFixed(2)} €</span>
                      {item.isPopular && (
                        <span className="text-[9px] uppercase font-extrabold bg-amber-500/10 text-amber-500 px-1.5 py-0.5 rounded flex items-center gap-1">
                          <ThumbsUp className="w-2.5 h-2.5" />
                          <span>Hit</span>
                        </span>
                      )}
                    </div>
                  </div>
                  {item.description && (
                    <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">{item.description}</p>
                  )}
                </div>
                
                <div className="border-t border-stone-850/60 mt-4 pt-4 flex items-center justify-between text-[11px] text-stone-500 uppercase tracking-widest">
                  <span>Dakar Bar Mežica</span>
                  <span>Posamična postrežba</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 border border-dashed border-stone-800 rounded-2xl space-y-4">
            <Search className="w-12 h-12 text-stone-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">Ni najdenih pijač ali hrane</h3>
            <p className="text-stone-500 text-sm max-w-md mx-auto">Poskusi prilagoditi iskalni niz ali klikni nanovo na poljuben filter npr. Vse.</p>
          </div>
        )}

      </div>
      
    </div>
  );
}
