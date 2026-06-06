/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, DakarEvent, TableReservation, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Kava & Topli napitki
  { id: 'k1', name: 'Espresso', price: 1.50, category: 'kava', description: 'Močan kofeinski napitek iz vrhunskih kavnih zrn Julius Meinl.', isPopular: true },
  { id: 'k2', name: 'Macchiato', price: 1.70, category: 'kava', description: 'Espresso z malo tople mlečne pene.' },
  { id: 'k3', name: 'Cappuccino', price: 1.90, category: 'kava', description: 'Espresso z bogato, kremno mlečno peno.' },
  { id: 'k4', name: 'Kava s smetani', price: 2.00, category: 'kava', description: 'Espresso s kepico sveže stepene sladke smetane.' },
  { id: 'k5', name: 'Bela kava', price: 2.20, category: 'kava', description: 'Kavna klasika z veliko vročega mleka in peno.', isPopular: true },
  { id: 'k6', name: 'Latte Macchiato', price: 2.50, category: 'kava', description: 'Trislojni kavni užitek z mlekom, mlečno peno in espressom.' },
  { id: 'k7', name: 'Vroč kakav', price: 2.20, category: 'kava', description: 'Sladek, bogat čokoladni napitek s peno (dodatek smetane +0,40 €).' },
  { id: 'k8', name: 'Premium Čaj Julius Meinl', price: 2.10, category: 'kava', description: 'Izbor vrhunskih čajev (zeliščni, sadni, zeleni ali črni) z medom in limono.' },

  // Brezalkoholne pijače
  { id: 'p1', name: 'Cedevita (razni okusi)', price: 2.20, category: 'pijace', description: 'Priljubljen vitaminski napitek, postrežen ob kozarcu hladne vode.' },
  { id: 'p2', name: 'Sveža domača limonada (0.3l)', price: 2.60, category: 'pijace', description: 'Sveže iztisnjena limona z vodo in ledom, pripravljena po naročilu.', isPopular: true },
  { id: 'p3', name: 'Naravni pomarančni sok (0.2l)', price: 3.20, category: 'pijace', description: '100% naraven sok iz sveže stisnjenih pomaranč za popolno osvežitev.' },
  { id: 'p4', name: 'Domači ledeni čaj (0.3l)', price: 2.80, category: 'pijace', description: 'Hišni hladni čaj z okusom breskve, mete in limone.' },
  { id: 'p5', name: 'Coca-Cola / Fanta / Sprite (0.25l)', price: 2.70, category: 'pijace', description: 'Klasične gazirane osvežilne pijače v stekleničkah.' },
  { id: 'p6', name: 'Tonic Water (0.25l)', price: 2.80, category: 'pijace', description: 'Grenko-sladka osvežitev, idealna samostojno ali kot mešanica.' },
  { id: 'p7', name: 'Mineralna voda Radenska (0.25l)', price: 2.20, category: 'pijace', description: 'Gazirana naravna mineralna voda iz slovenskih vrelcev.' },

  // Piva & Vina
  { id: 'pv1', name: 'Laško Zlatorog / Union (0.5l)', price: 2.90, category: 'pivo_vino', description: 'Tradicionalno slovensko svetlo pivo v steklenici.', isPopular: true },
  { id: 'pv2', name: 'Heineken (0.33l)', price: 2.90, category: 'pivo_vino', description: 'Vrhunsko mednarodno svetlo pivo.' },
  { id: 'pv3', name: 'Korona (0.5l)', price: 3.10, category: 'pivo_vino', description: 'najboljše za poletje.', isPopular: true },
  { id: 'pv4', name: 'Erdinger Weissbier (0.5l)', price: 4.10, category: 'pivo_vino', description: 'Klasično nemško kvasno pšenično pivo.' },
  { id: 'pv5', name: 'Radler limona (0.5l)', price: 2.90, category: 'pivo_vino', description: 'Izjemno osvežilna mešanica svetlega piva in limonade.' },
  { id: 'pv6', name: 'Srebrna Radgonska Penina (0.1l)', price: 2.80, category: 'pivo_vino', description: 'Slovenska klasika za posebne trenutke.' },
  { id: 'pv7', name: 'Hišno belo vino - Jeruzalemčan (0.1l)', price: 1.60, category: 'pivo_vino', description: 'Lokalno slovensko belo vino, prijetno kiselkasto in pitno.' },
  { id: 'pv8', name: 'Hišno rdeče vino - Cabernet Sauvignon (0.1l)', price: 1.70, category: 'pivo_vino', description: 'Kakovostno rdeče vino s polnim okusom rdečih sadežev.' },

  // Koktajli
  { id: 'ko1', name: 'Aperol Spritz', price: 4.90, category: 'koktajli', description: 'Kombinacija Aperola, penine, Radenske in sveže pomaranče.', isPopular: true },
  { id: 'ko2', name: 'Hugo Spritz', price: 4.80, category: 'koktajli', description: 'Prijetno sladek koktajl z sirupom bezgovih cvetov, penino, sodo in svežo minto.' },
  { id: 'ko3', name: 'Premium Koroški Gin Tonic', price: 5.90, category: 'koktajli', description: 'Slovenski craft gin s Koroške, Fever-Tree tonic, led in brinove jagode.', isPopular: true },
  { id: 'ko4', name: 'Cuba Libre', price: 5.50, category: 'koktajli', description: 'Tradicionalni koktajl iz temnega ruma, Coca-Cole, ledu in sveže limete.' },
  { id: 'ko5', name: 'Classic Mojito', price: 5.60, category: 'koktajli', description: 'Osvežilna klasika: svetli rum, sveža meta, rjavi sladkor, limeta in sodo.' },

];

export const EVENTS: DakarEvent[] = [
  {
    id: 'e1',
    title: 'RETRO & BALKAN BEATS vol. 4',
    date: '16. Maj 2026',
    time: '21:00',
    type: 'dj_party',
    description: 'Nepozaben vikend večer smo preživeli ob največjih retro hitih 90-ih in vročih balkan dance ritmih! Za mešalno mizo je stal zvezda večera DJ Alen, ki je premešal nostalgične YU usmeritve in sodobne klubske uspešnice. Terasa in notranjost sta pokali po šivih!',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800',
    status: 'past',
    features: ['DJ Alen v živo', 'Posebne akcijske cene boat-ov', 'Polna letna terasa', 'Svetlobni laser show']
  },
  {
    id: 'e2',
    title: 'SUMMER OPENING: Gin & Acoustic Night',
    date: '12. Junij 2026',
    time: '19:00',
    type: 'acoustic',
    description: 'Uradno odpiramo nepozabno poletno sezono na naši prenovljeni letni terasi Dakar Bara! Večer bo poln prefinjene glasbe z akustičnim nastopom skupine "Koroški Akustiki" ter posebne predstavitve koroških craft ginov. Prepustite se toplim večernim vetrovom in vrhunskih aromam.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800',
    status: 'upcoming',
    features: ['Akustični duo "Koroški Akustiki" v živo', 'Promocijske cene: Koroški Gin Tonic samo 4,50 €', 'Prigrizki na terasi brezplačni', 'Uradna otvoritev prenovljenega ambienta']
  },
  {
    id: 'e3',
    title: 'EVROPSKO PRVENSTVO: Prenos tekem na terasi',
    date: '14. Junij - 14. Julij 2026',
    time: '18:00',
    type: 'sport',
    description: 'Vse ključne tekme prihajajočega evropskega prvenstva v nogometu bomo prenašali v živo na velikem LED zaslonu, ki ga postavljamo na naši letni terasi! Združimo moči, podprimo naše fante, zraven pa uživajmo ob hladnem pivu na pipo in navijaški družbi.',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800',
    status: 'upcoming',
    features: ['Zunanji LED zaslon HD ločljivosti', 'Akcija: Kupiš pivo, prejmeš hrustljav čips gratis', 'Nagradna igra: napovej rezultat in osvoji brezplačno rundo pijače', 'Razširjena navijaška terasa']
  },
  {
    id: 'e4',
    title: 'BALKAN & HOUSE REMIXES: Special DJ Night vol. 5',
    date: '27. Junij 2026',
    time: '21:00',
    type: 'dj_party',
    description: 'Zaradi izjemnega pritiska in polnih odzivov se DJ Alen ponovno vrača v Dakar! Tokrat pripravljamo še bolj spektakularen večer z udarnimi ritmi moderne balkanske klubske scene in poletnih vročih housovih ritmov. Pripravite se na party noč v Mežici, ki bo trajala do zgodnjih jutranjih ur!',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=800',
    status: 'upcoming',
    features: ['DJ Alen & gostujoči saksofonist', 'Profesionalno ozvočenje in dimni efekti', 'Akcijski Boat Party (Jägermeister / Gin / Vodka)', 'Brezplačni svetleči naprave in rekviziti za obiskovalce']
  }
];

export const TABLE_RESERVATIONS: TableReservation[] = [
  // Notranjost bar
  { id: 't1', tableNumber: 1, seats: 2, zone: 'bar', status: 'free' },
  { id: 't2', tableNumber: 2, seats: 4, zone: 'bar', status: 'reserved' },
  { id: 't3', tableNumber: 3, seats: 4, zone: 'bar', status: 'free' },
  // Seating Lounge (Notranjost)
  { id: 't4', tableNumber: 4, seats: 6, zone: 'notranjost', status: 'free' },
  { id: 't5', tableNumber: 5, seats: 8, zone: 'notranjost', status: 'free' },
  { id: 't6', tableNumber: 6, seats: 4, zone: 'notranjost', status: 'free' },
  { id: 't7', tableNumber: 7, seats: 4, zone: 'notranjost', status: 'reserved' },
  // Zunanja terasa
  { id: 't8', tableNumber: 8, seats: 4, zone: 'terasa', status: 'free' },
  { id: 't9', tableNumber: 9, seats: 4, zone: 'terasa', status: 'free' },
  { id: 't10', tableNumber: 10, seats: 6, zone: 'terasa', status: 'free' },
  { id: 't11', tableNumber: 11, seats: 2, zone: 'terasa', status: 'reserved' },
  { id: 't12', tableNumber: 12, seats: 4, zone: 'terasa', status: 'free' }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Marko K.',
    rating: 5,
    text: 'Najboljša kava v Mežici brez debate! Super prijazno osebje, prijetna terasa ob sončnih dneh. Vikend zabave pa so res nekaj, kar je Mežica potrebovala.',
    source: 'Google Reviews',
    date: 'Pred 2 tednoma'
  },
  {
    id: 'r2',
    author: 'Sara M.',
    rating: 5,
    text: 'Zadnji DJ party je bil izjemen! Noro dobro vzdušje, hitra strežba kljub polnemu lokalu in odlični koktajli. Zagotovo se še vrnemo na naslednje dogodke.',
    source: 'Facebook priporočila',
    date: 'Pred 1 mesecem'
  },
  {
    id: 'r3',
    author: 'Tadej P.',
    rating: 5,
    text: 'Odličen lokal za jutranjo kavo ali pa večerno pivo s prijatelji. Koroško craft pivo na njihovi terasi sredi lepe Mežice je zmagovalna kombinacija.',
    source: 'Google Reviews',
    date: 'Pred 3 dnevi'
  }
];
