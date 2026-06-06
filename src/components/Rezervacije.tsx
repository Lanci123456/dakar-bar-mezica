/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, Users, MapPin, CheckCircle, Sparkles, AlertCircle, X, HelpCircle, Coffee, Shield } from 'lucide-react';
import { TABLE_RESERVATIONS } from '../data';
import { TableReservation } from '../types';

export default function Rezervacije() {
  const [selectedZone, setSelectedZone] = useState<'notranjost' | 'bar' | 'terasa'>('terasa');
  const [selectedTable, setSelectedTable] = useState<TableReservation | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-06-12');
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState('4');
  const [eventType, setEventType] = useState('druzenje');
  const [notes, setNotes] = useState('');

  // Booking success flag
  const [isBooked, setIsBooked] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const currentZoneTables = TABLE_RESERVATIONS.filter((table) => table.zone === selectedZone);

  const handleTableClick = (table: TableReservation) => {
    if (table.status === 'reserved') return;
    setSelectedTable(table);
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('Prosimo, izpolnite obvezni polji (Ime in Telefon).');
      return;
    }

    // Generate random reference
    const ref = 'DKR-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(ref);
    setIsBooked(true);
  };

  const handleCloseSuccess = () => {
    setIsBooked(false);
    setSelectedTable(null);
    setName('');
    setPhone('');
    setNotes('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16" id="rezervacije-view">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full font-bold tracking-widest border border-amber-500/20">Zagotovi si svoj kotiček</span>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">REZERVIRAJ SVOJO MIZO</h1>
        <div className="h-1.5 w-20 bg-amber-500 mx-auto rounded-full" />
        <p className="text-stone-400">Izberi prostor po svoji meri in si zagotovi mizo ob vikend balkan DJ večerih, mirnem sončnem popoldnevu ali družinskem klepetu na Koroškem.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left column: Visual Table Planner Grid */}
        <div className="lg:col-span-7 bg-stone-900/40 p-6 sm:p-8 rounded-3xl border border-stone-850 space-y-8" id="visual-table-planner">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>1. Izberi lokacijo & mizo</span>
            </h2>
            <p className="text-stone-400 text-xs sm:text-sm">Klikni na želeno območje in izberi eno izmed prostih (zelenih) miz na grafičnem tlorisu spodaj.</p>
          </div>

          {/* Area Selector tabs */}
          <div className="flex gap-2 p-1 bg-stone-950/80 rounded-2xl border border-stone-850">
            {[
              { id: 'terasa', label: 'Letna Terasa', count: '6 miz' },
              { id: 'notranjost', label: 'Notranji Salon', count: '4 mize' },
              { id: 'bar', label: 'Barski prostor', count: '3 mize' }
            ].map((zone) => (
              <button
                key={zone.id}
                onClick={() => {
                  setSelectedZone(zone.id as any);
                  setSelectedTable(null); // Reset table selection on zone switch
                }}
                className={`flex-1 flex flex-col items-center justify-center py-3 rounded-xl text-xs font-bold transition-all relative ${
                  selectedZone === zone.id
                    ? 'bg-stone-900 border-b-2 border-amber-500 text-white shadow'
                    : 'text-stone-400 hover:text-white hover:bg-stone-900/30'
                }`}
              >
                <span>{zone.label}</span>
                <span className="text-[9px] text-stone-500 capitalize">{zone.count}</span>
              </button>
            ))}
          </div>

          {/* Legend indicator */}
          <div className="flex justify-center gap-6 text-xs text-stone-400" id="table-planner-legend">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-emerald-500/20 border border-emerald-500 rounded-md" />
              <span>Prosta miza</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-stone-950 border border-stone-850 rounded-md" />
              <span>Zasedeno / Rezervirano</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-amber-500 border border-amber-600 rounded-md animate-pulse" />
              <span>Tvoja izbira</span>
            </div>
          </div>

          {/* Graphical Seating Grid Map */}
          <div className="bg-stone-950 border border-stone-850 rounded-2xl p-6 relative overflow-hidden flex items-center justify-center min-h-[300px]" id="seating-chart">
            {/* Background grids styling */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-10 pointer-events-none border border-stone-800">
              {[...Array(36)].map((_, i) => (
                <div key={i} className="border border-stone-800" />
              ))}
            </div>

            <div className="relative w-full max-w-lg grid grid-cols-2 sm:grid-cols-3 gap-6 max-h-[350px]">
              {currentZoneTables.map((table) => {
                const isSelected = selectedTable?.id === table.id;
                const isReserved = table.status === 'reserved';
                
                return (
                  <button
                    key={table.id}
                    id={`table-seat-btn-${table.id}`}
                    disabled={isReserved}
                    onClick={() => handleTableClick(table)}
                    className={`relative aspect-square sm:aspect-auto sm:h-24 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all text-sm p-4 ${
                      isReserved
                        ? 'bg-stone-900/40 border-stone-850/80 cursor-not-allowed opacity-50'
                        : isSelected
                        ? 'bg-amber-500 border-amber-500 text-stone-950 shadow-lg shadow-amber-500/20 transform scale-102 font-extrabold'
                        : 'bg-stone-900/50 border-stone-800 text-white hover:border-emerald-500'
                    }`}
                  >
                    {/* Ring indicator */}
                    <div className={`absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full flex items-center justify-center text-[8px] border ${
                      isReserved 
                        ? 'bg-stone-800 border-stone-705 text-stone-300' 
                        : isSelected 
                        ? 'bg-stone-950 border-amber-500 text-amber-500 animate-pulse' 
                        : 'bg-emerald-500 border-emerald-600 text-white'
                    }`} />

                    <span className={`text-[10px] font-bold uppercase tracking-wider block ${
                      isSelected ? 'text-stone-950/80' : 'text-stone-500'
                    }`}>
                      Miza {table.tableNumber}
                    </span>
                    <span className="font-extrabold text-base block">{table.seats} Mesti</span>
                    
                    <span className={`text-[9px] uppercase font-bold tracking-widest ${
                      isSelected ? 'text-stone-950/60' : 'text-stone-400'
                    }`}>
                      {table.zone === 'terasa' ? 'Zunaj' : 'Noter'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Notice */}
          <div className="bg-amber-500/5 text-amber-200 text-xs sm:text-sm p-4 rounded-xl border border-amber-500/10 flex items-start gap-3" id="reservation-help-card">
            <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5 animate-pulse" />
            <div className="space-y-1 leading-normal">
              <p className="font-bold">Pomembno opozorilo o rezervaciji:</p>
              <p>Mizo držimo maksimalno **15 minut** po izbranem času. Po preteku tega časa se miza avtomatsko sprosti nazaj na trg. Rezervacija je brezplačna.</p>
            </div>
          </div>

        </div>

        {/* Right column: Reservation Form inputs */}
        <div className="lg:col-span-5 bg-stone-900/40 p-6 sm:p-8 rounded-3xl border border-stone-850 space-y-6" id="reservation-form-container">
          <div className="space-y-2 border-b border-stone-800 pb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-500" />
              <span>2. Izpolni obrazec</span>
            </h2>
            <p className="text-stone-400 text-xs">Izpolni spodnje kontaktne podatke za potrditev mize.</p>
          </div>

          <form onSubmit={handleBookSubmit} className="space-y-4" id="table-reservation-form">
            <form
  action="https://formspree.io/f/mlgkgkww"
  method="POST"
></form>
            
            {/* Selected table display indicator */}
            <div className="p-3.5 bg-stone-950 border border-stone-850 rounded-xl flex items-center justify-between text-xs">
              <span className="text-stone-500 font-bold uppercase tracking-wider">Izbrana miza:</span>
              {selectedTable ? (
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">Miza {selectedTable.tableNumber} ({selectedTable.seats} osebe)</span>
                  <span className="text-[9px] bg-amber-500 text-stone-950 font-black uppercase px-2 py-0.5 rounded">
                    {selectedZone === 'terasa' ? 'Terasa' : selectedZone === 'notranjost' ? 'Salon' : 'Barski Del'}
                  </span>
                </div>
              ) : (
                <span className="text-amber-500 font-bold animate-pulse">Izberi mizo na levi mapi</span>
              )}
            </div>

            {/* Client Name Input */}
            <div className="space-y-1.5">
              <label className="text-xs text-stone-400 font-bold uppercase tracking-wider block">Ime in priimek *</label>
              <input
                type="text"
                required
                placeholder="Npr. Franc Krajnc"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-stone-300 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            {/* Client Telephone Input */}
            <div className="space-y-1.5">
              <label className="text-xs text-stone-400 font-bold uppercase tracking-wider block">Telefon za stik *</label>
              <input
                type="tel"
                required
                placeholder="Npr. +386 (0)41 123 456"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-stone-300 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            {/* Guests, Date, Time Row */}
            <div className="grid grid-cols-2 gap-3 pb-1">
              {/* Date */}
              <div className="space-y-1.5">
                <label className="text-xs text-stone-400 font-bold uppercase tracking-wider block">Datum</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-stone-300 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                />
              </div>

              {/* Time select */}
              <div className="space-y-1.5">
                <label className="text-xs text-stone-400 font-bold uppercase tracking-wider block">Izberi uro</label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-4 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-stone-300 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                >
                  <option value="08:00">08:00</option>
                  <option value="10:00">10:00</option>
                  <option value="13:00">13:00</option>
                  <option value="16:00">16:00</option>
                  <option value="18:00">18:00</option>
                  <option value="19:00">19:00 (Priporočeno)</option>
                  <option value="20:00">20:00</option>
                  <option value="21:00">21:00 (DJ Večeri)</option>
                </select>
              </div>
            </div>

            {/* Guests count select */}
            <div className="space-y-1.5">
              <label className="text-xs text-stone-400 font-bold uppercase tracking-wider block">Število oseb</label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-4 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-stone-300 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
              >
                <option value="2">2 Osebi</option>
                <option value="4">4 Osebe</option>
                <option value="6">6 Oseb</option>
                <option value="8">8 + Oseb (Zahteva potrdilo po telefonu)</option>
              </select>
            </div>

            {/* Event Category select */}
            <div className="space-y-1.5">
              <label className="text-xs text-stone-400 font-bold uppercase tracking-wider block">Namen obiska</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'druzenje', label: 'Družabni klepet' },
                  { id: 'dj_vecer', label: 'Vikend DJ Party' },
                  { id: 'pravnovanje', label: 'Rojstni dan' },
                  { id: 'tekma', label: 'Navijanje / Šport' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setEventType(item.id)}
                    className={`p-2.5 border rounded-xl font-semibold text-center transition-all ${
                      eventType === item.id
                        ? 'bg-amber-500 border-amber-500 text-stone-950'
                        : 'bg-stone-950 border-stone-850 text-stone-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom wishes */}
            <div className="space-y-1.5">
              <label className="text-xs text-stone-400 font-bold uppercase tracking-wider block">Posebne želje</label>
              <textarea
                placeholder="Npr. Želimo mizo blizu otroških igral, vegetarijanska hrana ali prinesemo torto..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-stone-300 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 h-20 resize-none"
              />
            </div>

            {/* Submit reservation button */}
            <button
              type="submit"
              disabled={!selectedTable}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all ${
                selectedTable
                  ? 'bg-amber-500 text-stone-950 hover:bg-amber-400 shadow-amber-500/10 hover:shadow-amber-500/20 active:translate-y-0 cursor-pointer'
                  : 'bg-stone-800 text-stone-500 border border-stone-850 cursor-not-allowed'
              }`}
            >
              <CheckCircle className="w-5 h-5" />
              <span>Potrdi mizo {selectedTable ? selectedTable.tableNumber : ''} v Dakarju</span>
            </button>
          </form>
        </div>

      </div>

      {/* Booking Confirmation Dialog Modal */}
      <AnimatePresence>
        {isBooked && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md" id="booking-success-modal">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-stone-900 border border-amber-500/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl text-center"
            >
              {/* Confetti element */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-16 w-16 bg-amber-500 rounded-2xl flex items-center justify-center border-4 border-stone-900 shadow-xl shadow-amber-500/20">
                <CheckCircle className="w-8 h-8 text-stone-900 font-bold" />
              </div>

              <div className="space-y-2 pt-6">
                <span className="text-[10px] bg-amber-500/15 text-amber-500 font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Miza Uspešno Rezervirana
                </span>
                <h3 className="text-2xl font-black text-white">Se vidimo v Dakarju!</h3>
                <p className="text-stone-400 text-xs leading-normal px-2">
                  Spoštovani **{name}**, tvoja rezervacija za mizo št. **{selectedTable?.tableNumber}** na letni terasi Dakar Bar Mežica je bila potrjena.
                </p>
              </div>

              {/* Ticket Details (Aesthetic pass mockup) */}
              <div className="bg-stone-950 border border-stone-850 rounded-2xl p-4 divide-y divide-stone-900 text-xs text-stone-300 space-y-3">
                <div className="flex justify-between items-center pb-3">
                  <span className="text-stone-500 font-semibold uppercase">Referenca:</span>
                  <span className="font-mono font-bold text-amber-500">{bookingRef}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-stone-500 font-semibold">Datum & Ura:</span>
                  <span className="font-bold text-white">{date} ob {time}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-stone-500 font-semibold">Gostje:</span>
                  <span className="font-bold text-white">{guests} Osebe</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-stone-500 font-semibold">Zasnova:</span>
                  <span className="font-bold text-amber-200 capitalize">{selectedZone === 'terasa' ? 'Letna Terasa' : 'Notranjost'}</span>
                </div>

                <div className="pt-3 flex flex-col items-center justify-center gap-2">
                  <Shield className="w-8 h-8 text-stone-700 mt-2" />
                  <span className="text-[9px] text-stone-600 block uppercase tracking-widest font-mono">Dakar Pass Mežica Verified</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleCloseSuccess}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl text-sm transition-all"
                >
                  Zapri in Nadaljuj brskanje
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}