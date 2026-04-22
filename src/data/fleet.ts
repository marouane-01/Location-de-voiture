export type VehicleStat = { label: string; value: string }

export type FleetVehicle = {
  id: string
  name: string
  tagline: string
  category: string
  priceFrom: number
  specs: string[]
  image: string
  accent: string
  year: number
  description: string
  paragraphs: string[]
  gallery: string[]
  equipment: string[]
  stats: VehicleStat[]
}

export const fleet: FleetVehicle[] = [
  {
    id: 'velis-gran',
    name: 'Gran Executive',
    tagline: 'Chauffeur-ready comfort with adaptive air suspension.',
    category: 'Executive',
    priceFrom: 189,
    specs: ['AWD', 'Hybrid', 'Massage seats'],
    image:
      'https://images.unsplash.com/photo-1563720223185-11003d51ccd0?auto=format&fit=crop&w=1400&q=80',
    accent: 'from-white/[0.07] to-transparent',
    year: 2025,
    description: 'Long-wheelbase serenity with hybrid efficiency and a cabin tuned for conversation.',
    paragraphs: [
      'The Gran Executive is our answer to red-eye arrivals and back-to-back boardrooms: a whisper-quiet hybrid powertrain, predictive air suspension, and rear seats that actually belong in a lounge.',
      'Velora outfits every unit with all-weather floor liners, dual wireless charging, and chilled bottle storage—details you will not find on a spec sheet, but you will feel within the first mile.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    ],
    equipment: [
      'Panoramic acoustic glass',
      'Executive rear climate zones',
      'Soft-close doors',
      'Head-up display',
      'Velora Connect LTE hotspot',
    ],
    stats: [
      { label: 'Powertrain', value: '3.0L hybrid · AWD' },
      { label: '0–60 mph', value: '5.1s' },
      { label: 'Seats', value: '5 · ventilated' },
      { label: 'Luggage', value: '18.2 cu ft' },
    ],
  },
  {
    id: 'aurora-suv',
    name: 'Aurora SUV',
    tagline: 'Panoramic views, whisper-quiet cabin, all-terrain poise.',
    category: 'SUV',
    priceFrom: 214,
    specs: ['7 seats', 'Air ride', 'Night vision'],
    image:
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1400&q=80',
    accent: 'from-accent/[0.08] to-transparent',
    year: 2025,
    description: 'Three-row capability without the rental-counter compromise.',
    paragraphs: [
      'Aurora pairs an adaptive air chassis with a glass-heavy greenhouse so every passenger gets a view. Tow-ready when you need it, city-slick when you do not.',
      'Night vision assist, heated third row, and a power split tailgate make this our most requested family and entourage vehicle.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1511395540009-66584b3418a8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
    ],
    equipment: [
      'Air suspension · 4 height modes',
      '22-speaker spatial audio',
      'Trailer assist package',
      'Heated steering wheel',
      'Velora roadside priority',
    ],
    stats: [
      { label: 'Powertrain', value: 'Twin-turbo V6 · AWD' },
      { label: '0–60 mph', value: '4.9s' },
      { label: 'Seats', value: '7' },
      { label: 'Towing', value: '7,700 lb' },
    ],
  },
  {
    id: 'pulse-gt',
    name: 'Pulse GT',
    tagline: 'Track-bred dynamics with daily refinement.',
    category: 'Performance',
    priceFrom: 279,
    specs: ['Carbon pack', 'Ceramic brakes', 'Launch control'],
    image:
      'https://images.unsplash.com/photo-1618843479313-40f8ada494a9?auto=format&fit=crop&w=1400&q=80',
    accent: 'from-white/[0.09] to-transparent',
    year: 2024,
    description: 'Carbon, ceramics, and calibration that reward every on-ramp.',
    paragraphs: [
      'Pulse GT is the weekend weapon that still tolerates Monday traffic: rapid-fire dual-clutch shifts, aero you can hear working, and a ride mode stack tuned by Velora drivers—not fleet managers.',
      'Expect bolstered sport seats, a serialized carbon pack, and telemetry-ready logging if you want to journal your favorite canyon runs.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1614200187524-dc4118d33b73?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80',
    ],
    equipment: [
      'Carbon ceramic brakes',
      'Titanium exhaust valves',
      'Magnetorheological dampers',
      'Track telemetry preset',
      'Helmet storage behind seats',
    ],
    stats: [
      { label: 'Powertrain', value: 'Flat-6 · RWD' },
      { label: '0–60 mph', value: '3.1s' },
      { label: 'Seats', value: '4' },
      { label: 'Top track', value: '191 mph' },
    ],
  },
  {
    id: 'lumen-ev',
    name: 'Lumen EV',
    tagline: 'Silent torque, 400mi range, 15-minute fast charge.',
    category: 'Electric',
    priceFrom: 199,
    specs: ['400 mi range', 'Glass roof', 'Pilot assist'],
    image:
      'https://images.unsplash.com/photo-1611264420301-1b5a6586c541?auto=format&fit=crop&w=1400&q=80',
    accent: 'from-zinc-400/[0.06] to-transparent',
    year: 2025,
    description: 'Effortless electric touring with Velora-managed charging credits.',
    paragraphs: [
      'Lumen EV is calibrated for silent, one-pedal commuting and serene highway miles alike. Glass canopy, adaptive pilot assist, and cabin pre-conditioning are standard—not upsells.',
      'Every rental includes complimentary fast-charging credits within partner networks so you spend less time planning routes and more time arriving composed.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1596755094514-f87c340065b4?auto=format&fit=crop&w=1200&q=80',
    ],
    equipment: [
      '800V architecture',
      'Heat pump climate system',
      'Bi-directional charging kit',
      'Augmented reality nav',
      'Velora charge pass',
    ],
    stats: [
      { label: 'Powertrain', value: 'Dual motor · AWD' },
      { label: '0–60 mph', value: '3.4s' },
      { label: 'Range', value: '402 mi EPA' },
      { label: 'Seats', value: '5' },
    ],
  },
  {
    id: 'mistral-cab',
    name: 'Mistral Cabrio',
    tagline: 'Open-air glamour with a wind-defying cabin.',
    category: 'Convertible',
    priceFrom: 249,
    specs: ['Fabric roof', 'Sport+', 'Merino leather'],
    image:
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1400&q=80',
    accent: 'from-white/[0.06] to-transparent',
    year: 2024,
    description: 'Coastal weekends, city lights, and the soundtrack you choose.',
    paragraphs: [
      'Mistral pairs a fast-folding acoustic roof with neck-level heating so sunset drives stay comfortable. Sport+ sharpens throttle and shift maps without punishing your passenger.',
      'Velora stages Mistral with a curated playlist card, UV-protective detail spray, and a wind deflector pre-installed—open the roof the moment you leave the handoff lane.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1525609004556-c46cd7d6d0bd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80',
    ],
    equipment: [
      'Merino extended leather',
      'Active wind deflector',
      'Head-level heating',
      'Carbon mirror caps',
      'Velora valet drop-off',
    ],
    stats: [
      { label: 'Powertrain', value: 'Twin-turbo inline-6 · RWD' },
      { label: '0–60 mph', value: '4.0s' },
      { label: 'Seats', value: '4' },
      { label: 'Roof', value: '11s power fold' },
    ],
  },
  {
    id: 'stratus-sport',
    name: 'Stratus Sport Tourer',
    tagline: 'Wagon practicality with coupe reflexes.',
    category: 'Sport Wagon',
    priceFrom: 229,
    specs: ['AWD', 'Adaptive dampers', 'Dog mode'],
    image:
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1400&q=80',
    accent: 'from-accent/[0.06] to-transparent',
    year: 2025,
    description: 'Load floor for gear, dynamics for detours.',
    paragraphs: [
      'Stratus is the antidote to bloated SUVs: hatch access, low load height, and a chassis borrowed from our performance skunkworks. Dog mode keeps climate steady if you step out for espresso.',
      'Velora fits each Stratus with rubberized cargo mats, cross-bar ready roof channels, and a compact spare—because the best road trips still reward preparedness.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80',
    ],
    equipment: [
      'Adaptive sport dampers',
      'Hands-free liftgate',
      'Rear-seat release levers',
      'Dog comfort climate preset',
      'Velora cargo net kit',
    ],
    stats: [
      { label: 'Powertrain', value: '2.9L twin-turbo · AWD' },
      { label: '0–60 mph', value: '4.3s' },
      { label: 'Seats', value: '5' },
      { label: 'Cargo', value: '33 cu ft seats up' },
    ],
  },
]

export const fleetCategories = Array.from(new Set(fleet.map((v) => v.category))).sort()

export function getVehicleById(id: string): FleetVehicle | undefined {
  return fleet.find((v) => v.id === id)
}
