export type GameStatus = 'Undetected' | 'Updating' | 'Testing' | 'Detected'

export interface CatalogGame {
  id: string
  name: string
  shortName?: string
  products: number
  from: string
  status: GameStatus
  image?: string
  accent: string
  isNew?: boolean
  tags: string[]
}

export const CATALOG_GAMES: CatalogGame[] = [
  { id: 'fivem', name: 'FiveM', products: 4, from: '$4.99', status: 'Undetected', image: '/games/fivem.jpg', accent: '#a83a5c', tags: ['RP', 'PvP'] },
  { id: 'valorant', name: 'Valorant', products: 2, from: '$7.99', status: 'Undetected', image: '/games/valorant.jpg', accent: '#b23244', tags: ['Tactical', 'FPS'] },
  { id: 'cs2', name: 'Counter-Strike 2', products: 2, from: '$1.99', status: 'Undetected', image: '/games/cs2.jpg', accent: '#c97832', tags: ['Competitive', 'FPS'] },
  { id: 'dayz', name: 'DayZ', products: 2, from: '$5.99', status: 'Undetected', image: '/games/dayz.jpg', accent: '#4d6b53', tags: ['Survival', 'PvP'] },
  { id: 'tarkov', name: 'Escape from Tarkov', products: 2, from: '$7.99', status: 'Undetected', accent: '#7a6855', tags: ['Extraction', 'FPS'] },
  { id: 'fortnite', name: 'Fortnite', products: 2, from: '$7.99', status: 'Undetected', image: '/games/fortnite.jpg', accent: '#6b4ff8', tags: ['BR', 'Build'] },
  { id: 'rob-run', name: 'Rob Run', products: 1, from: '$4.99', status: 'Undetected', accent: '#a8643a', isNew: true, tags: ['Action'] },
  { id: 'ark', name: 'ARK: Survival Evolved', shortName: 'ARK Evolved', products: 1, from: '$7.50', status: 'Undetected', accent: '#17706f', tags: ['Survival'] },
  { id: 'r6', name: 'Rainbow Six Siege', products: 1, from: '$7.99', status: 'Undetected', image: '/games/r6.jpg', accent: '#3d5a80', tags: ['Tactical', 'FPS'] },
  { id: 'warzone', name: 'Call of Duty: Warzone', shortName: 'Call of Duty: Warz...', products: 1, from: '$7.99', status: 'Undetected', image: '/games/warzone.jpg', accent: '#2e6f56', isNew: true, tags: ['BR', 'FPS'] },
  { id: 'apex', name: 'Apex Legends', products: 1, from: '$4.99', status: 'Undetected', image: '/games/apex.jpg', accent: '#b8334a', tags: ['BR', 'FPS'] },
  { id: 'rust', name: 'Rust', products: 1, from: '$7.99', status: 'Undetected', image: '/games/rust.jpg', accent: '#9e472a', tags: ['Survival'] },
  { id: 'dbd', name: 'Dead by Daylight', products: 2, from: '$3.99', status: 'Undetected', accent: '#5c2d38', tags: ['Horror'] },
  { id: 'sea-of-thieves', name: 'Sea of Thieves', products: 1, from: '$7.99', status: 'Undetected', accent: '#1e6e68', tags: ['Naval'] },
  { id: 'arc-raiders', name: 'ARC Raiders', products: 1, from: '$7.99', status: 'Undetected', accent: '#9e4f28', tags: ['Extraction'] },
  { id: 'bodycam', name: 'Bodycam', products: 1, from: '$7.99', status: 'Undetected', accent: '#48505e', tags: ['FPS'] },
  { id: 'deadside', name: 'Deadside', products: 1, from: '$7.99', status: 'Undetected', accent: '#545b44', tags: ['Survival'] },
  { id: 'war-thunder', name: 'War Thunder', products: 1, from: '$9.99', status: 'Undetected', accent: '#3c5678', tags: ['Vehicles'] },
  { id: 'scum', name: 'SCUM', products: 1, from: '$7.99', status: 'Undetected', accent: '#8f4720', tags: ['Survival'] },
  { id: 'overwatch-2', name: 'Overwatch 2', products: 1, from: '$9.99', status: 'Undetected', accent: '#8d5196', tags: ['Hero', 'FPS'] },
  { id: 'marvel-rivals', name: 'Marvel Rivals', products: 1, from: '$7.99', status: 'Undetected', accent: '#8f293b', tags: ['Hero', 'FPS'] },
  { id: 'the-finals', name: 'The Finals', products: 1, from: '$9.99', status: 'Undetected', accent: '#b82e46', tags: ['FPS'] },
  { id: 'squad', name: 'Squad', products: 1, from: '$5.99', status: 'Undetected', accent: '#5d6346', tags: ['Tactical'] },
  { id: 'palworld', name: 'Palworld', products: 1, from: '$9.99', status: 'Undetected', accent: '#2f6d99', tags: ['Survival'] },
  { id: 'once-human', name: 'Once Human', products: 1, from: '$7.99', status: 'Undetected', accent: '#5f3b7d', tags: ['Survival'] },
  { id: 'arma-reforger', name: 'Arma Reforger', products: 1, from: '$9.99', status: 'Undetected', accent: '#4e5942', tags: ['Mil-Sim'] },
  { id: 'dune-awakening', name: 'Dune: Awakening', products: 1, from: '$9.99', status: 'Undetected', accent: '#996d38', tags: ['Survival'] },
  { id: 'hell-let-loose', name: 'Hell Let Loose', products: 1, from: '$7.99', status: 'Undetected', accent: '#4e5245', tags: ['FPS'] },
  { id: 'unturned', name: 'Unturned', products: 1, from: '$3.99', status: 'Undetected', accent: '#3f7349', tags: ['Survival'] },
  { id: 'farlight-84', name: 'Farlight 84', products: 1, from: '$5.99', status: 'Undetected', accent: '#355c9c', tags: ['BR'] },
  { id: 'conan-exiles', name: 'Conan Exiles', products: 1, from: '$7.99', status: 'Undetected', accent: '#824b30', tags: ['Survival'] },
  { id: 'off-the-grid', name: 'Off The Grid', products: 1, from: '$5.99', status: 'Undetected', accent: '#3f6873', tags: ['BR'] },
  { id: 'first-descendant', name: 'The First Descendant', products: 1, from: '$7.99', status: 'Undetected', accent: '#44558a', tags: ['RPG'] },
]
