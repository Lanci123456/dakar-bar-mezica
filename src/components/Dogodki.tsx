/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, Music, Trophy, Compass, Star, Heart, Volume2, Share2, Sparkles, Flame } from 'lucide-react';
import { EVENTS } from '../data';
import { DakarEvent } from '../types';

export default function Dogodki() {
  const [activeTab, setActiveTab] = useState<'all' | 'upcoming' | 'past'>('all');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // DJ Playlist upvotes simulation
  const [songs, setSongs] = useState([
    { id: 1, title: 'Sladki greh', artist: 'Balkan Club Remix', votes: 42, genre: 'balkan' },
    { id: 2, title: 'Motori / YU Rock Mix', artist: 'Divlje Jagode Cover', votes: 31, genre: 'rock' },
    { id: 3, title: 'Summer Terrace House Beats', artist: 'DJ Alen Essential', votes: 28, genre: 'house' },
    { id: 4, title: 'Moja (Acoustic Version)', artist: 'Modrijani Acoustic', votes: 19, genre: 'acoustic' }
  ]);

  const handleVote = (songId: number, songTitle: string) => {
    setSongs(prevSongs =>
      prevSongs.map(song =>
        song.id === songId ? { ...song, votes: song.votes + 1 } : song
      )
    );
    triggerToast(`Oddal/a si glas za "${songTitle}"! DJ Alen bo pesem uvrstil na playlisto.`);
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const filteredEvents = EVENTS.filter((event) => {
    if (activeTab === 'all') return true;
    return event.status === activeTab;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16" id="dogodki-view">
      
      {/* Toast popup */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-stone-900 border border-amber-500/30 text-amber-200 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-semibold whitespace-nowrap"
            id="toast-notification"
          >
            <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full font-bold tracking-widest border border-amber-500/20">Zabava in Utrip Koroške</span>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">LEGENDARNI DOGODKI</h1>
        <div className="h-1.5 w-20 bg-amber-500 mx-auto rounded-full" />
        <p className="text-stone-400">Dakar Bar je znan kot jedro vrhunske vikend zabave v Mežici. Poglej kateri DJ nastopa ali katere športne spektakle si boste ogledali naslednjič.</p>
      </div>

      {/* Retro DJ Spot & Live Request Playlist widget */}
      <section className="bg-stone-900/60 rounded-3xl border border-stone-850 p-6 sm:p-8 flex flex-col lg:flex-row gap-8 items-stretch" id="dj-request-pool">
        {/* Left side DJ description */}
        <div className="flex-1 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
              <Flame className="w-4 h-4 text-amber-500" />
              <span>DIREKTNA DJ POVEZAVA</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Koroški večeri z DJ Alenom</h2>
            <p className="text-stone-400 text-sm leading-relaxed">
              Zadnji DJ party je bil popolni uspeh! Predvajali smo retro balkan hite, slovenske pesmi v plesni preobleki in udarni barvit house. Ker želimo, da soustvarjate vzdušje, lahko spodaj neposredno glasujete za pesem, ki jo najbolj želite slišati na naslednjem vikend večeru!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-stone-950/80 p-4 border border-stone-850 rounded-2xl text-xs">
            <div className="space-y-1">
              <p className="text-stone-500">Naslednji DJ party:</p>
              <p className="text-white font-bold">Sobota, 27. Junij ob 21:00</p>
            </div>
            <div className="space-y-1">
              <p className="text-stone-500">Posebna ponudba:</p>
              <p className="text-amber-500 font-bold">Party Boati & Laser Show</p>
            </div>
          </div>
        </div>

        {/* Right side interactive request module */}
        <div className="w-full lg:w-[450px] bg-stone-950 rounded-2xl p-6 border border-stone-800 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-900 pb-3">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-amber-500 animate-bounce" />
                <span className="text-xs font-black text-stone-300 uppercase tracking-wider">Glasovanje za pesem dneva:</span>
              </div>
              <span className="text-[10px] text-stone-500">1 obiskovalec = 1 glas</span>
            </div>

            <div className="space-y-3">
              {songs.map((song) => (
                <div
                  key={song.id}
                  className="flex items-center justify-between bg-stone-900/40 hover:bg-stone-900 p-3 rounded-xl border border-stone-850 transition-all text-sm"
                >
                  <div className="space-y-0.5">
                    <p className="font-bold text-white leading-tight">{song.title}</p>
                    <p className="text-stone-500 text-xs">{song.artist} • <span className="text-amber-500/60 lowercase text-[10px] font-mono">{song.genre}</span></p>
                  </div>

                  <button
                    onClick={() => handleVote(song.id, song.title)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-950 text-stone-300 hover:text-white hover:bg-amber-500 hover:text-stone-950 border border-stone-800 rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5 text-amber-500 fill-current" />
                    <span>{song.votes}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-center text-stone-600 italic pt-4">Želite predlagati svojo pesem, ki je ni na seznamu? Povejte jo našemu Virtualnemu Pomočniku spodaj!</p>
        </div>
      </section>

      {/* Events Browsing section */}
      <div className="space-y-8" id="events-grid-browsing">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-800 pb-4">
          <div className="flex gap-2">
            {[
              { id: 'all', label: 'Vsi Dogodki' },
              { id: 'upcoming', label: 'Prihajajoči' },
              { id: 'past', label: 'Pretekli' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                  activeTab === tab.id
                    ? 'bg-amber-500 border-amber-500 text-stone-950'
                    : 'bg-stone-900 border-stone-850 text-stone-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="text-xs text-stone-500 font-medium">Prikazanih {filteredEvents.length} dogodkov v Mežici</span>
        </div>

        {/* Timeline representation or Flyer cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredEvents.map((event) => {
            const isPast = event.status === 'past';
            return (
              <div
                key={event.id}
                id={`event-card-${event.id}`}
                className={`bg-stone-900/30 border border-stone-850 rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-stone-800 transition-all ${
                  isPast ? 'opacity-80' : ''
                }`}
              >
                {/* Image flyer */}
                <div className="relative h-60 bg-stone-950 overflow-hidden border-b border-stone-850">
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                    style={{ backgroundImage: `url('${event.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
                  
                  {/* Status overlay */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                      isPast 
                        ? 'bg-stone-800 text-stone-400 border border-stone-705' 
                        : 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 animate-pulse'
                    }`}>
                      {isPast ? 'Pretekli dogodek' : 'Prihajajoči dogodek'}
                    </span>
                    <span className="text-[10px] bg-stone-950/90 text-stone-300 font-extrabold px-2.5 py-1 rounded-full border border-stone-800 uppercase">
                      {event.type.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                {/* Event Details */}
                <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-6 text-xs text-stone-400 font-medium font-mono">
                      <div className="flex items-center gap-1.5 text-amber-400/90">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-stone-500" />
                        <span>{event.time}</span>
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-amber-400 transition-colors uppercase leading-tight">
                      {event.title}
                    </h3>
                    
                    <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">{event.description}</p>
                    
                    {/* Features list */}
                    {event.features && (
                      <div className="space-y-1.5 pt-2">
                        <span className="text-[10px] font-black uppercase text-stone-500 tracking-wider block">Izpostavljeno:</span>
                        <div className="flex flex-wrap gap-2">
                          {event.features.map((feat, i) => (
                            <span key={i} className="text-xs bg-stone-950 border border-stone-850 px-2.5 py-1 rounded-lg text-stone-300 font-medium">
                              ✓ {feat}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Booking Trigger Footer */}
                  {!isPast && (
                    <div className="pt-6 border-t border-stone-850 mt-6 flex justify-between items-center text-xs">
                      <span className="text-stone-500">Terasa & dvorana Dakar Mežica</span>
                      <button
                        onClick={() => triggerToast(`Vstop na ta dogodek je brezplačen! Za mizo ob odru priporočamo rezervacijo.`)}
                        className="px-4 py-2 bg-stone-950 hover:bg-stone-900 text-amber-500 font-bold border border-amber-500/20 rounded-xl transition-all"
                      >
                        Zahtevaj več informacij
                      </button>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
