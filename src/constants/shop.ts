import type { ShopItem } from '../types/game';
import { TABLE_UNLOCK_COSTS } from './tables';

export const LIFE_ITEMS: ShopItem[] = [
  {
    id: 'life-1',
    name: '+1 Extra Life',
    category: 'lives',
    cost: 30,
    description: 'One extra heart for your next round!',
    emoji: '❤️',
  },
  {
    id: 'life-3',
    name: '+3 Extra Lives',
    category: 'lives',
    cost: 75,
    description: 'Three extra hearts — great value!',
    emoji: '❤️❤️❤️',
  },
];

export const PET_ITEMS: ShopItem[] = [
  {
    id: 'pet-kitten',
    name: 'Sparkle Kitten',
    category: 'pets',
    cost: 200,
    description: 'A magical kitten that purrs when you get answers right!',
    emoji: '🐱',
  },
  {
    id: 'pet-unicorn',
    name: 'Rainbow Unicorn',
    category: 'pets',
    cost: 350,
    description: 'A unicorn that sparkles with rainbow magic!',
    emoji: '🦄',
  },
  {
    id: 'pet-puppy',
    name: 'Star Puppy',
    category: 'pets',
    cost: 250,
    description: 'A happy puppy that wags its tail for every correct answer!',
    emoji: '🐶',
  },
  {
    id: 'pet-bunny',
    name: 'Cloud Bunny',
    category: 'pets',
    cost: 300,
    description: 'A fluffy bunny that bounces on clouds!',
    emoji: '🐰',
  },
  {
    id: 'pet-phoenix',
    name: 'Phoenix Chick',
    category: 'pets',
    cost: 500,
    description: 'A baby phoenix — the rarest pet of all!',
    emoji: '🐦',
  },
];

export const THEME_ITEMS: ShopItem[] = [
  {
    id: 'theme-rainbow',
    name: 'Rainbow',
    category: 'themes',
    cost: 0,
    description: 'The original! Sparkles and rainbows.',
    emoji: '🌈',
  },
  {
    id: 'theme-ocean',
    name: 'Ocean',
    category: 'themes',
    cost: 350,
    description: 'Dive deep into the blue ocean!',
    emoji: '🌊',
  },
  {
    id: 'theme-space',
    name: 'Outer Space',
    category: 'themes',
    cost: 400,
    description: 'Blast off into the stars!',
    emoji: '🚀',
  },
  {
    id: 'theme-leprechaun',
    name: 'Leprechaun',
    category: 'themes',
    cost: 375,
    description: 'Find the pot of gold!',
    emoji: '🍀',
  },
  {
    id: 'theme-candy',
    name: 'Candy Land',
    category: 'themes',
    cost: 400,
    description: 'A sweet world made of candy!',
    emoji: '🍬',
  },
  {
    id: 'theme-forest',
    name: 'Enchanted Forest',
    category: 'themes',
    cost: 450,
    description: 'A magical forest full of wonder!',
    emoji: '🌳',
  },
];

export function getTableShopItems(): ShopItem[] {
  return Object.entries(TABLE_UNLOCK_COSTS)
    .filter(([, cost]) => cost > 0)
    .map(([num, cost]) => ({
      id: `table-${num}`,
      name: `${num}× Table`,
      category: 'tables' as const,
      cost,
      description: `Unlock the ${num} times table!`,
      emoji: '🔓',
    }));
}

export const ALL_SHOP_ITEMS = [...LIFE_ITEMS, ...PET_ITEMS, ...THEME_ITEMS];
