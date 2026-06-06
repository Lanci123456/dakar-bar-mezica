/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Beer, Sparkles, Star, ArrowRight, Quote, Heart, Music, Tv, CheckCircle } from 'lucide-react';
import { REVIEWS } from '../data';

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

export default function Home({ setActiveTab }: HomeProps) {
  // Drink quiz state
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [quizResult, setQuizResult] = useState<any | null>(null);

  const quizQuestions = [
    {
      title: 'Kakšen okus ti najbolj ustreza trenutno?',
      options: [
        { label: 'Kremast, nežen in topel', value: 'toplo' },
        { label: 'Hladen, osvežilen in saden', value: 'hladno' },
        { label: 'Grenko-sladek in poln', value: 'karakterno' },
        { label: 'Močan, aromatičen in direkten', value: 'mocno' }
      ]
    },
    {
      title: 'Priložnost?',
      options: [
        { label: 'Jutranje zbujanje ali popoldanski klepet', value: 'dnevno' },
        { label: 'Sproščanje po napornem delavniku', value: 'sproščanje' },
        { label: 'Petkov večer in priprava na zabavo', value: 'party' },
        { label: 'Tekma ali druženje ob senci', value: 'druzba' }
      ]
    }
  ];

  const handleQuizAnswer = (value: string) => {
    const updatedAnswers = [...quizAnswers, value];
    setQuizAnswers(updatedAnswers);
    
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      // Calculate result based on questions
      calculateQuizResult(updatedAnswers);
    }
  };

  const calculateQuizResult = (answers: string[]) => {
    const [taste, occasion] = answers;
    
    let result = {
      name: 'Premium Koroški Gin Tonic',
      desc: 'Naš hišni ponos - lokalni slovenski craft gin s Koroške, pomešan s kakovostnim Fever-Tree tonicom ter okrašen z aromatičnimi brinovimi jagodami.',
      icon: Beer,
      price: '5,90 €',
      tag: 'Kolekcija Premium Koktajlov'
    };

    if (taste === 'toplo') {
      result = {
        name: 'Latte Macchiato Julius Meinl',
        desc: 'Trislojni kavni užitek z vročim mlekom, bogato mlečno peno in aromatičnim espressom izpod rok naših izkušenih baristov.',
        icon: Coffee,
        price: '2,50 €',
        tag: 'Dakar Kavna Klasika'
      };
    } else if (taste === 'hladno' && occasion === 'dnevno') {
      result = {
        name: 'Sveža Domača Limonada',
        desc: '100% naravna in sveže stisnjena limona z vodo ter veliko leda, pripravljena neposredno pred vami za maksimalno osvežitev.',
        icon: Coffee,
        price: '2,60 €',
        tag: 'Osvežilna Izbira'
      };
    } else if (taste === 'karakterno' && (occasion === 'sproščanje' || occasion === 'party')) {
      result = {
        name: 'Aperol Spritz',
        desc: 'Kralj poletnih teras - mešanica Aperola, penine, gazirane vode in sveže pomaranče v velikem balonskem kozarcu.',
        icon: Beer,
        price: '4,90 €',
        tag: 'Najbolj Priljubljeno'
      };
    } else if (occasion === 'druzba' || taste === 'mocno') {
      result = {
        name: 'Lokalno Koroško Pivo Clef',
        desc: 'Hladno obrtno kraft pivo s Koroške, polnega okusa s čudovitim pridihom hmeljne grenčice za prave poznavalce.',
        icon: Beer,
        price: '3,90 €',
        tag: 'Lokalna ekskluziva'
      };
    }

    setQuizResult(result);
    setQuizStep(2); // Result screen
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizAnswers([]);
    setQuizResult(null);
  };

  return (
    <div className="space-y-20 pb-20 overflow-hidden" id="home-view">
      
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-stone-950 px-4 pt-10" id="hero-section">
        {/* Ambient Blurred Backgrounds */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-40 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl-2xl" />
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1600')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-stone-950" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center space-y-8 z-10 px-2">
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-2 rounded-full shadow-lg shadow-amber-500/5"
          >
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold text-amber-200 uppercase tracking-widest">Središče dogajanja v Mežici</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter"
          >
            DAKAR <span className="text-amber-500">BAR</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-2xl text-stone-300 max-w-3xl mx-auto font-medium leading-relaxed tracking-wide"
          >
            Sodobni kava bar in trendovsko stičišče v osrčju Mežice. Najboljša kava pod Peco, osvežujoči koktajli in legendarne vikend DJ zabave.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button 
              id="hero-btn-menu"
              onClick={() => setActiveTab('cenik')}
              className="w-full sm:w-auto px-8 py-4 bg-amber-500 text-stone-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 hover:bg-amber-400 hover:shadow-amber-500/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base"
            >
              <span>Preglej Cenik</span>
              <ArrowRight className="w-5 h-5 font-bold" />
            </button>
            <button 
              id="hero-btn-reserve"
              onClick={() => setActiveTab('rezervacije')}
              className="w-full sm:w-auto px-8 py-4 bg-stone-900 text-white font-bold rounded-xl border border-stone-800 hover:bg-stone-800/80 transition-all duration-300 flex items-center justify-center gap-2 text-base"
            >
              Rezerviraj mizo
            </button>
          </motion.div>

        </div>
      </section>

      {/* Highlights Bento Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="bento-features">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-4xl text-white font-bold tracking-tight">Kaj nas dela edinstvene?</h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto rounded-full" />
          <p className="text-stone-400">Pri nas vsak trenutek dneva dobi svojo posebno noto - od jutranje kofeinacije do nepozabnega večernega plesa.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          
          {/* Card 1: Julius Meinl Coffee (Large) */}
          <div className="md:col-span-4 bg-stone-900/40 rounded-3xl border border-stone-800/80 p-8 flex flex-col justify-between overflow-hidden relative shadow-md" id="bento-card-coffee">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-2xl" />
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="space-y-4 flex-1">
                <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center border border-amber-500/20">
                  <Coffee className="w-6 h-6 text-amber-500" />
                </div>
                <h3 className="text-2xl font-bold text-white">Vrhunska Julius Meinl kava</h3>
                <p className="text-stone-400 leading-relaxed text-sm sm:text-base">
                  Naše bariste so strokovno izpopolnjene, da iz vsakega zrna izvlečejo poln karakterni okus. Ponujamo vrhunsko aromo kave Julius Meinl, postreženo s popolno svilnato mlečno peno in kozarcem osvežilne vode.
                </p>
                <div className="flex gap-4 pt-2">
                  <div className="flex items-center gap-2 text-xs bg-stone-950 px-3 py-1.5 rounded-lg border border-stone-800">
                    <CheckCircle className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-stone-300 font-medium">Bogat okus</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs bg-stone-950 px-3 py-1.5 rounded-lg border border-stone-800">
                    <CheckCircle className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-stone-300 font-medium">Latte art detajl</span>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-48 h-48 rounded-2xl bg-cover bg-center shadow-lg border border-stone-850 flex-shrink-0" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400')` }} />
            </div>
          </div>

          {/* Card 2: Space Lounge Party Night */}
          <div className="md:col-span-2 bg-stone-900/40 rounded-3xl border border-stone-800/80 p-8 flex flex-col justify-between overflow-hidden relative shadow-md" id="bento-card-events">
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/5 rounded-full blur-xl" />
            <div className="space-y-4">
              <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center border border-amber-500/20">
                <Music className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-white">Zabave & DJ večeri</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Praznujte konec tedna z vrhunskimi DJ-ji, svetlobnimi efekti in balkan dance ritmi. Dakar je koroška party točka št. 1!
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-800 flex items-center justify-between text-xs text-amber-500 font-bold cursor-pointer hover:text-amber-400" onClick={() => setActiveTab('dogodki')}>
              <span>Prikaži dogodke</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 3: Sunny Terrace (Medium) */}
          <div className="md:col-span-3 bg-stone-900/40 rounded-3xl border border-stone-800/80 p-8 flex flex-col justify-between overflow-hidden relative shadow-md" id="bento-card-terrace">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center border border-amber-500/20">
                  <Star className="w-6 h-6 text-amber-500" />
                </div>
                <span className="text-[10px] uppercase bg-amber-500/10 text-amber-400 px-2 py-1 rounded-md font-bold tracking-wider">Odlično poleti</span>
              </div>
              <h3 className="text-xl font-bold text-white">Letna terasa</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Uživajte v toplih sončnih žarkih na naši udobni letni terasi, medtem ko se vaši najmlajši varno igrajo na otroških igralih poleg objekta. Popoln umik za vso družino.
              </p>
            </div>
            <div className="mt-6 h-36 rounded-xl bg-cover bg-center border border-stone-800" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=500')` }} />
          </div>

          {/* Card 4: Cocktails & Snacks (Medium) */}
          <div className="md:col-span-3 bg-stone-900/40 rounded-3xl border border-stone-800/80 p-8 flex flex-col justify-between overflow-hidden relative shadow-md" id="bento-card-snacks">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center border border-amber-500/20">
                  <Heart className="w-6 h-6 text-amber-500" />
                </div>
                <div className="flex gap-1">
                  <Tv className="w-4 h-4 text-stone-500" />
                  <span className="text-xs text-stone-500 font-semibold">Športni prenosi</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white">Koktajli & prigrizki</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Nudimo osvežujoč Aperol, Hugo in premium craft Gin Tonice ter tople toaste in slavne Mini Pice za lakoto med klepetom ali prenosom nogometne tekme na TV.
              </p>
            </div>
            <div className="mt-6 h-36 rounded-xl bg-cover bg-center border border-stone-800" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=500')` }} />
          </div>

        </div>
      </section>

      {/* Interactive Drink Discovery Quiz Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 shadow-xl" id="interactive-drink-quiz">
        <div className="bg-gradient-to-br from-stone-900 to-stone-950 border border-stone-800 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />
          
          <div className="relative z-10 space-y-8">
            <div className="text-center space-y-3">
              <span className="text-xs uppercase bg-amber-500/15 text-amber-400 px-3 py-1 rounded-full font-bold tracking-wider">Interaktivna izkušnja</span>
              <h2 className="text-3xl font-black text-white">Kakšna pijača ti paše danes?</h2>
              <p className="text-stone-400 text-sm max-w-lg mx-auto">Reši kratka vprašanja in odkrij svojo idealno izbiro na našem ceniku!</p>
            </div>

            <div className="bg-stone-900 border border-stone-800/80 rounded-2xl p-6 min-h-[220px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {quizStep < 2 ? (
                  <motion.div
                    key={quizStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 text-center"
                  >
                    <h3 className="text-lg font-bold text-amber-400">{quizQuestions[quizStep].title}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
                      {quizQuestions[quizStep].options.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuizAnswer(option.value)}
                          className="px-4 py-3 bg-stone-950/80 hover:bg-amber-500 hover:text-stone-950 text-stone-300 font-semibold border border-stone-800 hover:border-amber-500 rounded-xl transition-all cursor-pointer text-sm"
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6 text-center"
                  >
                    <div className="inline-flex h-16 w-16 items-center justify-center bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-2xl mb-2">
                      {React.createElement(quizResult.icon, { className: 'w-8 h-8' })}
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-amber-500 bg-amber-500/10 px-2 py-1 rounded">
                        {quizResult.tag}
                      </span>
                      <h3 className="text-2xl font-black text-white">{quizResult.name}</h3>
                      <p className="text-stone-400 text-sm max-w-xl mx-auto leading-relaxed">{quizResult.desc}</p>
                      <p className="text-amber-400 font-bold text-lg pt-1">Cena: {quizResult.price}</p>
                    </div>

                    <div className="flex justify-center gap-3 pt-4">
                      <button
                        onClick={resetQuiz}
                        className="px-5 py-2.5 bg-stone-950 text-stone-400 hover:text-white border border-stone-850 rounded-xl text-xs font-semibold"
                      >
                        Poskusi Ponovno
                      </button>
                      <button
                        onClick={() => setActiveTab('cenik')}
                        className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-xl text-xs font-bold"
                      >
                        Preglej v Ceniku
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="reviews-section">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-4xl text-white font-bold tracking-tight">Kaj pravijo naši gosti?</h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto rounded-full" />
          <p className="text-stone-400">Največ nam pomeni mnenje domačinov in obiskovalcev, ki se vedno znova radi vračajo k nam pod Peco.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-stone-900/30 border border-stone-800/80 rounded-2xl p-6 space-y-5 relative" id={`review-card-${review.id}`}>
              <Quote className="absolute top-4 right-4 text-stone-800 w-10 h-10 -z-0" />
              <div className="flex gap-1 text-amber-400 relative z-10">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-stone-300 italic text-sm leading-relaxed relative z-10">"{review.text}"</p>
              <div className="border-t border-stone-800 pt-4 flex items-center justify-between text-xs relative z-10">
                <div>
                  <p className="font-bold text-white">{review.author}</p>
                  <p className="text-stone-500">{review.source}</p>
                </div>
                <span className="text-stone-500">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
