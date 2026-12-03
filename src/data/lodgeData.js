import tentExterior from '../assets/tent exterior.jpg';
import tentInterior from '../assets/interior.jpg';
import tentBathroom from '../assets/bathroom.jpg';
import randovelExterior from '../assets/RandovelExterior.jpg';
import randovelInterior from '../assets/interiorRandovel.jpg';
import randovelBathroom from '../assets/Randovelbathroom.jpg';

export const SUITES_DATA = [
  {
    id: 'savanna-tent',
    name: 'Luxury Tented Suite',
    category: 'Tented Suites',
    ratePerNight: 1200,
    maxGuests: 2,
    size: '68 m²',
    bedType: 'King Four-Poster Bed',
    badge: 'Most Popular',
    shortDesc:
      'Elevated canvas-and-timber sanctuary overlooking a private watering hole with an outdoor rain shower and private wooden deck.',
    images: [
      tentExterior,
      tentInterior,
      tentBathroom,
    ],
    amenities: [
      'Private Wooden Viewing Deck',
      'Outdoor Bush Rain Shower',
      '24/7 Solar Power & Air Conditioning',
      'Nespresso Coffee Station & Mini-Bar',
      'High-Speed Fibre Wi-Fi',
      'Daily Housekeeping & Turndown',
    ],
  },
  {
    id: 'rondavel-suite',
    name: 'Rondavel Suite',
    category: 'Honeymoon Suite',
    ratePerNight: 1500,
    maxGuests: 2,
    size: '92 m²',
    bedType: 'Extra-Length King Bed',
    badge: 'Romantic Escape',
    shortDesc:
      'Secluded stone-and-thatch suite featuring a heated private plunge pool, sunken firepit lounge, and deep freestanding soaking tub.',
    images: [
      randovelExterior,
      randovelInterior,
      randovelBathroom,
    ],
    amenities: [
      'Heated Private Plunge Pool',
      'Freestanding Copper Soaking Tub',
      'Private Star-Gazing Firepit',
      'Complimentary Sparkling Wine on Arrival',
      '24/7 Solar Power & Climate Control',
      'Dedicated Safari Butler Service',
    ],
  },
];
export const FACILITIES_DATA = [
  {
    id: 'solar',
    title: '24/7 Solar & Borehole Backup',
    desc: 'Full off-grid solar inverter and filtered borehole water system ensuring zero load-shedding or water disruptions across all suites.',
  },
  {
    id: 'boma',
    title: 'Traditional Boma & Braai Lounge',
    desc: 'Authentic Limpopo open-fire boma evenings, potjiekos dinners, and hearty farmhouse breakfasts made with fresh local produce.',
  },
  {
    id: 'pool',
    title: 'Heated Garden Pool & Lapa',
    desc: 'Tranquil outdoor swimming pool and thatched lapa nestled among indigenous marula and acacia trees for warm Polokwane afternoons.',
  },
  {
    id: 'shuttle',
    title: 'Airport & Meropa Transfers',
    desc: 'Convenient shuttle pickups from Polokwane International Airport (PTG), Mall of the North, and Meropa Casino.',
  },
  {
    id: 'wifi',
    title: 'High-Speed Fibre & Work Desks',
    desc: 'Uncapped fibre Wi-Fi and dedicated workspaces in every suite — ideal for business travelers and conference guests in Polokwane.',
  },
  {
    id: 'security',
    title: '24-Hour Gated Security & Parking',
    desc: 'Electric perimeter fencing, 24/7 on-site security, and shaded covered parking right next to your suite for complete peace of mind.',
  },
];


export const ATTRACTIONS_DATA = [
  {
    name: 'Meropa Casino & Entertainment World',
    distance: '12 min drive (10 km)',
    tag: 'Entertainment & Dining',
    desc: 'Vibrant Moroccan-styled entertainment complex featuring casino gaming, live shows, family activities, and diverse dining options.',
    image:
      'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Polokwane Game Reserve',
    distance: '15 min drive (13 km)',
    tag: 'Wildlife & Nature',
    desc: 'One of South Africa’s largest municipal game reserves, home to white rhino, sable antelope, giraffe, zebra, and scenic hiking trails.',
    image:
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Magoebaskloof Canopy Tour & Waterfalls',
    distance: '50 min drive (62 km)',
    tag: 'Mountain Adventure',
    desc: 'Zipline above indigenous Afromontane forest canopies, visit Debengeni Falls, and unwind at scenic mountain tea estates along the R71.',
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Bakone Malapa Open-Air Museum',
    distance: '14 min drive (12 km)',
    tag: 'Culture & Heritage',
    desc: 'Explore a reconstructed traditional Northern Sotho village showcasing indigenous architecture, craftwork, and cultural heritage.',
    image:
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=900&q=80',
  },
];