/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, Coffee, Beer, User, Calendar, MapPin, Smile } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'ai' | 'user';
  timestamp: Date;
}

export default function AIPomocnik() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      text: 'Živijo! Sem virtualni pomočnik Dakar Bara v Mežici. ☕️\n\nZ veseljem ti pomagam z informacijami o naši vrhunski Julius Meinl kavi, cocktailih, delovnem času, lokaciji ali naslednjem DJ partyju! Kaj te zanima?',
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on messages modification
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: 'user-' + Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Generate responsive NLP mock reply in Slovenian
    setTimeout(() => {
      const responseText = getAssistantResponse(inputText);
      const aiMsg: Message = {
        id: 'ai-' + Date.now(),
        text: responseText,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1000);
  };

  const getAssistantResponse = (text: string): string => {
    const raw = text.toLowerCase();
    
    if (raw.includes('kav') || raw.includes('macchiato') || raw.includes('cappuccino') || raw.includes('čaj') || raw.includes('napit')) {
      return 'V Dakarju strežemo vrhunsko kavo Julius Meinl! ☕️\nPriporočam našo kremasto Belo kavo (2.20€) ali bogat Latte Macchiato (2.50€). Za čajoljubce pa ponujamo premium čaje z medom in limono (2.10€).';
    }
    if (raw.includes('piv') || raw.includes('laško') || raw.includes('union') || raw.includes('clef')) {
      return 'korona ki daje smisel življenju (3.10) 🍺\nImamo pa tudi standardni Union in Laško (2.90€), Heineken ter osvežilne Radlerje za vroče dni.';
    }
    if (raw.includes('dj') || raw.includes('party') || raw.includes('zabav') || raw.includes('večer') || raw.includes('dogod')) {
      return 'Dakar Bar je glavna party točka v Mežici! 🎛️⚡️\nZadnji DJ party z balkan & retro hiti je bil nabito poln. Naslednja velika zabava BALKAN & HOUSE REMIXES z DJ Alenom bo v soboto, 27. junija ob 21:00. Pripravljamo dimne efekte, akcijske Boate in svetleče rekvizite!';
    }
    if (raw.includes('ura') || raw.includes('delovn') || raw.includes('čas') || raw.includes('odprt')) {
      return 'Naš delovni čas je:\n\n• Pon - Čet: 07:00 - 22:00\n• Petek: 07:00 - 01:00 (ob zabavah do 04:00!)\n• Sobota: 08:00 - 01:00 (ob zabavah do 04:00!)\n• Nedelja in prazniki: 08:00 - 20:00';
    }
    if (raw.includes('kje') || raw.includes('naslov') || raw.includes('lokacij') || raw.includes('zemljevid') || raw.includes('mežic')) {
      return 'Nahajamo se na naslovu Partizanska cesta 16, 2392 Mežica, tik ob glavnem trgu. 📍\nZraven imamo prostorno letno teraso z otroškimi igrali. Lahko si nas pogledaš na zemljevidu v zavihku "Kontakt"!';
    }
    if (raw.includes('rezerv') || raw.includes('miz') || raw.includes('stol')) {
      return 'Rezervacije miz so popolnoma brezplačne! 📝\nTo lahko storiš neposredno v zavihku "Rezervacije" na vrhu strani, kjer si lahko izbereš točno mizo na naši letni terasi ali v notranjem salonu.';
    }
    if (raw.includes('hran') || raw.includes('pizza') || raw.includes('pica') || raw.includes('sendvi') || raw.includes('toast') || raw.includes('jest')) {
      return 'Za lakoto imamo pripravljene odlične vroče prigrizke! 🥪\nPisano ponudbo sestavljajo slastni Toast s šunko in sirom (2.40€), originalni Koroški Toast z zaseko (2.70€) ter naša sočna Mini Pizza Dakar z jurčki (4.80€).';
    }
    if (raw.includes('koktejl') || raw.includes('drink') || raw.includes('gin') || raw.includes('aperol') || raw.includes('hugo')) {
      return 'Koktajli so naša strast! 🍹\nPriporočam naš hišni Premium Koroški Gin Tonic (5.90€) z domačim čebeljim ginom in Fever-Tree tonicom. Za poletno osvežitev pa sta nepogrešljiva klasika Aperol Spritz (4.90€) in sladek Hugo Spritz (4.80€).';
    }
    if (raw.includes('telefon') || raw.includes('kontakt') || raw.includes('mail') || raw.includes('epošta')) {
      return 'Pokliči nas lahko na +386 (0)41 829 411 ali pa nam pišeš na info@dakar-mezica.si. Z veseljem odgovorimo na vsako vprašanje!';
    }
    if (raw.includes('hvala') || raw.includes('super') || raw.includes('kul')) {
      return 'Z veseljem! Če rabiš še kakšno informacijo, kar vprašaj. Se vidimo na jutranji kavi ali večernem DJ partyju v Dakarju! ☕️🌟';
    }
    if (raw.includes('živjo') || raw.includes('zdravo') || raw.includes('dan') || raw.includes('halo')) {
      return 'Zdravo! Kako ti lahko pomagam danes? Te zanima naš cenik pijač, delovni čas ali prihajajoči dogodki v Mežici? 😊';
    }

    return 'Zanimivo vprašanje! Ker sem šele virtualni natakar v usposabljanju, se raje osredotočam na našo vrhunsko kavo, koroško pivo, balkan DJ večere in rezervacije miz. \n\nZa specifične posebne rezervacije nas lahko pokličeš na +386 (0)41 829 411 ali pa vprašaš naše fantastično osebje v živo ob obisku! 😊';
  };

  const handleSuggestionClick = (text: string) => {
    setInputText(text);
  };

  return (
    <>
      {/* Floating trigger button */}
      <div className="fixed bottom-6 right-6 z-40" id="ai-assistant-trigger-parent">
        <button
          onClick={() => setIsOpen(!isOpen)}
          id="ai-assistant-trigger"
          className="flex h-14 w-14 items-center justify-center bg-amber-500 hover:bg-amber-400 text-stone-950 font-black rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95 cursor-pointer relative"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
          
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 border border-stone-900 animate-ping" />
        </button>
      </div>

      {/* Floating Chat Drawer dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-assistant-drawer"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-24 right-4 sm:right-6 z-40 w-[92vw] sm:w-[400px] h-[500px] bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-stone-900 via-stone-950 to-stone-900 px-5 py-4 border-b border-stone-850 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center font-black text-stone-950">
                  D
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Virtualni Pomočnik Dakar</h3>
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-semibold uppercase">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    <span>Aktiven • Pripravljen</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages flow body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-stone-950/20" id="chat-messages-container">
              {messages.map((msg) => {
                const isAi = msg.sender === 'ai';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 max-w-[85%] ${
                      isAi ? 'self-start' : 'self-end ml-auto flex-row-reverse text-right'
                    }`}
                  >
                    {/* Icon */}
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs ${
                      isAi ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-stone-800 text-white'
                    }`}>
                      {isAi ? <Sparkles className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>

                    <div className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      isAi 
                        ? 'bg-stone-900 text-stone-200 border border-stone-850' 
                        : 'bg-amber-500 text-stone-950 font-semibold'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            {/* In-chat quick query action hints */}
            <div className="px-4 py-2 bg-stone-950/60 border-t border-stone-850 space-y-1">
              <span className="text-[9px] uppercase font-bold text-stone-500">Morda te zanima:</span>
              <div className="flex overflow-x-auto gap-1.5 pb-1 scrollbar-none">
                {[
                  { text: 'Kdaj je naslednji DJ party?', label: 'DJ Party 🎛️' },
                  { text: 'Kakšna piva imate?', label: 'Karta Piva 🍺' },
                  { text: 'Kako rezerviram mizo?', label: 'Rezervacije 📝' },
                  { text: 'Kje točno se nahajate?', label: 'Naslov/Karta 📍' }
                ].map((hint, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSuggestionClick(hint.text)}
                    className="px-2.5 py-1 bg-stone-900 hover:bg-stone-850 text-stone-400 hover:text-white rounded-lg text-[10px] font-bold border border-stone-850 whitespace-nowrap cursor-pointer"
                  >
                    {hint.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input submission footer */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-stone-850 bg-stone-900 flex gap-2">
              <input
                type="text"
                placeholder="Vprašaj me karkoli o Dakarju..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-3 py-2 bg-stone-950 border border-stone-800 rounded-xl text-xs placeholder-stone-500 text-stone-350 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
              />
              <button
                type="submit"
                className="h-8 w-8 bg-amber-500 hover:bg-amber-400 rounded-xl flex items-center justify-center text-stone-950 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 font-bold" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
