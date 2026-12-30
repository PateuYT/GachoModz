export interface Product {
  id: string
  game: string
  name: string
  image: string
  color: string
  status: 'Undetected' | 'Updating' | 'Testing' | 'Detected'
  injection: string
  platform: string
  updated: string
  features: string[]
  history: { label: string; date: string }[]
  pricing: { duration: string; price: number }[]
  description: string
}

export const PRODUCTS: Product[] = [
  {
    id: 'fivem-gacho',
    game: 'FiveM',
    name: 'FiveM: Gacho',
    image: '/games/fivem.jpg',
    color: '#E32636',
    status: 'Undetected',
    injection: 'External',
    platform: 'Win 10 / 11',
    updated: 'Dec 29, 2026',
    description: 'The most complete FiveM cheat available. Covers every server type — RP, racing, and PvP. Fully external so it doesn\'t touch any game files.',
    features: ['Aimbot', 'ESP / Wallhack', 'Vehicle Spawner', 'Money Drop', 'No Recoil', 'Speed Hack', 'God Mode', 'Teleport'],
    history: [
      { label: 'Undetected', date: 'Dec 29' },
      { label: 'Updating',   date: 'Dec 24' },
      { label: 'Undetected', date: 'Dec 18' },
    ],
    pricing: [
      { duration: 'Day',      price: 4.99  },
      { duration: 'Week',     price: 14.99 },
      { duration: 'Month',    price: 34.99 },
      { duration: 'Lifetime', price: 89.99 },
    ],
  },
  {
    id: 'fortnite-gacho',
    game: 'Fortnite',
    name: 'Fortnite: Gacho',
    image: '/games/fortnite.jpg',
    color: '#6B4FF8',
    status: 'Undetected',
    injection: 'External',
    platform: 'Win 10 / 11',
    updated: 'Dec 28, 2026',
    description: 'Silent aimbot and full visual ESP built to survive every Fortnite anti-cheat update. Updated within hours of each game patch.',
    features: ['Silent Aimbot', 'Full ESP', 'Build ESP', 'Chest ESP', 'No Recoil', 'FOV Circle', 'Spin Bot', 'No Spread'],
    history: [
      { label: 'Undetected', date: 'Dec 28' },
      { label: 'Undetected', date: 'Dec 20' },
      { label: 'Updating',   date: 'Dec 14' },
    ],
    pricing: [
      { duration: 'Day',   price: 7.99  },
      { duration: 'Week',  price: 19.99 },
      { duration: 'Month', price: 49.99 },
    ],
  },
  {
    id: 'cs2-gacho',
    game: 'Counter-Strike 2',
    name: 'CS2: Gacho',
    image: '/games/cs2.jpg',
    color: '#F59E0B',
    status: 'Undetected',
    injection: 'Internal',
    platform: 'Win 10 / 11',
    updated: 'Dec 27, 2026',
    description: 'Precision tools for CS2. Choose legit mode for ranked or rage mode for casual — both in one loader.',
    features: ['Legit Aimbot', 'Triggerbot', 'Radar Hack', 'Skin Changer', 'No Flash', 'Bhop', 'Auto Strafe', 'Resolver'],
    history: [
      { label: 'Undetected', date: 'Dec 27' },
      { label: 'Undetected', date: 'Dec 19' },
      { label: 'Undetected', date: 'Dec 10' },
    ],
    pricing: [
      { duration: 'Day',   price: 1.99  },
      { duration: 'Week',  price: 7.99  },
      { duration: 'Month', price: 19.99 },
    ],
  },
  {
    id: 'warzone-gacho',
    game: 'Call of Duty: Warzone',
    name: 'Warzone: Gacho',
    image: '/games/warzone.jpg',
    color: '#10B981',
    status: 'Undetected',
    injection: 'External',
    platform: 'Win 10 / 11',
    updated: 'Dec 26, 2026',
    description: 'Dominate large-map scenarios. Full loot and player visibility with a smooth aimbot that looks human.',
    features: ['Player ESP', 'Vehicle ESP', 'Loot ESP', 'Aimbot', 'No Recoil', 'UAV Always On', 'Anti-Aim', 'Speed'],
    history: [
      { label: 'Undetected', date: 'Dec 26' },
      { label: 'Updating',   date: 'Dec 20' },
      { label: 'Undetected', date: 'Dec 12' },
    ],
    pricing: [
      { duration: 'Day',   price: 9.99  },
      { duration: 'Week',  price: 24.99 },
      { duration: 'Month', price: 59.99 },
    ],
  },
  {
    id: 'apex-gacho',
    game: 'Apex Legends',
    name: 'Apex: Gacho',
    image: '/games/apex.jpg',
    color: '#EC4899',
    status: 'Undetected',
    injection: 'External',
    platform: 'Win 10 / 11',
    updated: 'Dec 25, 2026',
    description: 'Movement-game precision. Bone-switched aimbot, full player ESP, and ping ESP so you always know who\'s hot-dropping with you.',
    features: ['Aimbot', 'Player ESP', 'Item ESP', 'Ping ESP', 'No Recoil', 'Radar', 'Loot Filter', 'Squad ESP'],
    history: [
      { label: 'Undetected', date: 'Dec 25' },
      { label: 'Undetected', date: 'Dec 17' },
      { label: 'Updating',   date: 'Dec 10' },
    ],
    pricing: [
      { duration: 'Day',   price: 4.99  },
      { duration: 'Week',  price: 14.99 },
      { duration: 'Month', price: 34.99 },
    ],
  },
]
