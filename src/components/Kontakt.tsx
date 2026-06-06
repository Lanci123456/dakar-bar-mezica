/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Compass, Send, CheckCircle, Smartphone, Map, ExternalLink } from 'lucide-react';

export default function Kontakt() {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMsg, setFormMsg] = useState('');
  const [isSent, setIsSent] = useState(false);

  // Scenic routing helper state
  const [startTown, setStartTown] = useState('ravne');

  const routesDirections: Record<string, { desc: string; dist: string; time: string }> = {
    ravne: {
      desc: 'Mimo Prevalj nadaljujete po glavni cesti proti Mežici. Ob vstopu v Mežico peljete čez most, nato takoj zavijete desno v center mesta na Partizansko cesto. Dakar Bar se nahaja na vaši levi strani, tik ob glavnem trgu.',
      dist: '9.8 km',
      time: '12 min'
    },
    crna: {
      desc: 'Peljete po slikoviti dolini reke Meže skozi Žerjav in Poleno naravnost proti severu v Mežico. Ob vhodu v mesto nadaljujete po Partizanski cesti mimo športnega igrišča, Dakar Bar vas bo pričakal na desni strani.',
      dist: '7.5 km',
      time: '9 min'
    },
    slovenj: {
      desc: 'Iz Slovenj Gradca peljete čez prelaz v smeri Dravograda, na Ravnah pa zavijete levo proti Prevaljam in Mežici. Sledite potem navodilom za Ravne na Koroškem.',
      dist: '28.5 km',
      time: '32 min'
    }
  };

  const selectedRoute = routesDirections[startTown];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMsg) return;
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormName('');
      setFormEmail('');
      setFormMsg('');
    }, 4500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16" id="kontakt-view">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full font-bold tracking-widest border border-amber-500/20">Lokacija & Kontakt</span>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">KJE SE NAHAJAMO</h1>
        <div className="h-1.5 w-20 bg-amber-500 mx-auto rounded-full" />
        <p className="text-stone-400">Dakar Bar vas pričakuje v samem centru turistične Mežice pod goro Peco. Oglasite se na vrhunski jutranji kavi ali večernem klepetu.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Left column: Contact Info & Opening Hours cards */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between" id="contact-info-column">
          
          <div className="bg-stone-900/40 border border-stone-850 p-6 sm:p-8 rounded-3xl space-y-6 h-full flex flex-col justify-between">
            <div className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-amber-500" />
                <span>Osnovni podatki</span>
              </h2>

              <div className="space-y-5">
                {/* Location item */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 flex-shrink-0">
                    <MapPin className="w-5 h-5 text-amber-500" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">Naslov:</p>
                    <p className="text-white text-sm font-semibold">Partizanska cesta 16, 2392 Mežica, Slovenija</p>
                  </div>
                </div>

                {/* Phone item */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 flex-shrink-0">
                    <Phone className="w-5 h-5 text-amber-500" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">Telefon:</p>
                    <p className="text-white text-sm font-semibold hover:text-amber-400 transition-colors">+386 (0)41 829 411</p>
                  </div>
                </div>

                {/* Email item */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 flex-shrink-0">
                    <Mail className="w-5 h-5 text-amber-500" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">E-pošta:</p>
                    <p className="text-white text-sm font-semibold hover:text-amber-400 transition-colors">info@dakar-mezica.si</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social handles */}
            <div className="pt-6 border-t border-stone-850 mt-6 space-y-3">
              <p className="text-xs font-bold text-stone-500 uppercase block tracking-wider">Poveži se z nami:</p>
              <div className="flex gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 bg-stone-950 hover:bg-stone-850 transition-colors border border-stone-800 text-stone-300 rounded-xl text-xs text-center font-bold flex items-center justify-center gap-2"
                >
                  Facebook <ExternalLink className="w-3.5 h-3.5 text-stone-500" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 bg-stone-950 hover:bg-stone-850 transition-colors border border-stone-800 text-stone-300 rounded-xl text-xs text-center font-bold flex items-center justify-center gap-2"
                >
                  Instagram <ExternalLink className="w-3.5 h-3.5 text-stone-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours Card */}
          <div className="bg-stone-900/40 border border-stone-850 p-6 sm:p-8 rounded-3xl space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-500" />
              <span>Delovni čas</span>
            </h2>

            <div className="space-y-2.5 text-sm" id="opening-hours-list">
              <div className="flex justify-between items-center py-1 border-b border-stone-850/40">
                <span className="text-stone-300">Ponedeljek - Četrtek</span>
                <span className="text-white font-mono font-bold">07:00 - 22:00</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-stone-850/40 text-amber-400 font-semibold">
                <span>Petek</span>
                <span className="font-mono font-bold">07:00 - 24:00 *</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-stone-850/40 text-amber-400 font-semibold">
                <span>Sobota</span>
                <span className="font-mono font-bold">08:00 - 24:00 *</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-stone-850/40">
                <span className="text-stone-300">Nedelja & prazniki</span>
                <span className="text-white font-mono font-bold">08:00 - 22:00</span>
              </div>
            </div>

            <p className="text-[10px] text-stone-500 leading-normal pt-1">
              * Ob dogodkih in balkan DJ večerih podaljšano obratovanje do **02:00** ure zjutraj!
            </p>
          </div>

        </div>

        {/* Right column: Map iframe & Scenic Route Planner card */}
        <div className="lg:col-span-7 bg-stone-900/40 p-6 sm:p-8 rounded-3xl border border-stone-850 flex flex-col justify-between gap-8" id="contact-map-column">
          
          <div className="space-y-4 w-full">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Map className="w-5 h-5 text-amber-500" />
              <span>Zemljevid lokacije</span>
            </h2>

            {/* Embedded maps iframe to show 100% real location coordinate center */}
            <div className="w-full h-72 rounded-2xl overflow-hidden border border-stone-800 shadow-lg relative bg-stone-950" id="google-iframe-map">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2729.0712869947934!2d14.8519198!3d46.521876400000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476ffeeb5b0f5be1%3A0xc3f1f3e7b2f3bc3e!2sKavarna%20Dakar!5e0!3m2!1ssl!2ssi!4v1717675128456!5m2!1ssl!2ssi" 
                className="w-full h-full border-0 brightness-95 contrast-105"
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer"
                title="Dakar Bar Mezica Google Map"
              />
            </div>
          </div>

          {/* Interactive Routing Helper */}
          <div className="bg-stone-950/80 p-5 rounded-2xl border border-stone-800 space-y-4" id="scenic-routing-assistant">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-500 animate-spin" />
              <span className="text-xs font-black text-stone-300 uppercase tracking-widest">Kako do nas? Navigacijski Pomočnik</span>
            </div>

            <div className="flex gap-2">
              {[
                { id: 'ravne', label: 'Iz smeri Prevalje/Ravne' },
                { id: 'crna', label: 'Iz smeri Črna / Solčava' },
                { id: 'slovenj', label: 'Iz smeri Slovenj Gradec' }
              ].map((town) => (
                <button
                  key={town.id}
                  onClick={() => setStartTown(town.id)}
                  className={`flex-1 py-2 px-3 rounded-xl border text-[11px] font-bold text-center transition-all cursor-pointer ${
                    startTown === town.id
                      ? 'bg-amber-500 border-amber-500 text-stone-950'
                      : 'bg-stone-900 border-stone-850 text-stone-400 hover:text-white'
                  }`}
                >
                  {town.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={startTown}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-2 bg-stone-900/50 p-4 border border-stone-850 rounded-xl"
              >
                <div className="flex justify-between text-xs text-stone-500 font-bold uppercase pb-1 border-b border-stone-850/35">
                  <span>Potovalni čas: {selectedRoute.time}</span>
                  <span>Razdalja: {selectedRoute.dist}</span>
                </div>
                <p className="text-stone-300 text-xs sm:text-sm leading-normal">{selectedRoute.desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>

      {/* Quick feedback message form */}
      <section className="bg-gradient-to-br from-stone-900 to-stone-950 rounded-3xl border border-stone-850 p-8 sm:p-12 relative overflow-hidden max-w-4xl mx-auto" id="feedback-form-section">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 space-y-8 max-w-2xl mx-auto text-center">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Pošljite nam sporočilo</h2>
            <p className="text-stone-400 text-sm">Želite najeti prostor za organizacijo rojstnega dne? Imate vprašanje o ponudbi? Izpolnite spodnji obrazec.</p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4 text-left" id="contact-feedback-inputs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-stone-400 font-bold uppercase block tracking-wider">Ime in Priimek</label>
                <input
                  type="text"
                  required
                  placeholder="Npr. Maša"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-stone-900 border border-stone-800 rounded-xl text-stone-300 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-stone-400 font-bold uppercase block tracking-wider">E-pošta</label>
                <input
                  type="email"
                  required
                  placeholder="Npr. masa@gmail.com"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-stone-900 border border-stone-800 rounded-xl text-stone-300 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-stone-400 font-bold uppercase block tracking-wider">Tvoje sporočilo</label>
              <textarea
                required
                placeholder="Vpišite svoje sporočilo ali povpraševanje glede najema terase ali praznovanja..."
                value={formMsg}
                onChange={(e) => setFormMsg(e.target.value)}
                className="w-full px-4 py-3 bg-stone-900 border border-stone-800 rounded-xl text-stone-300 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 h-32 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Send className="w-5 h-5 text-stone-950" />
              <span>Pošlji sporočilo</span>
            </button>
          </form>

          {/* Success screen */}
          <AnimatePresence>
            {isSent && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-0 bg-stone-900/95 flex flex-col items-center justify-center space-y-4 p-8 rounded-3xl border border-amber-500/20"
                id="contact-success-screen"
              >
                <CheckCircle className="w-16 h-16 text-emerald-500" />
                <h3 className="text-xl sm:text-2xl font-bold text-white">Sporočilo Uspešno Poslano!</h3>
                <p className="text-stone-400 text-center text-sm max-w-sm">Hvala za povpraševanje. Odgovorili vam bomo na vaš e-naslov v roku 24 ur.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

    </div>
  );
}
