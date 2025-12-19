import { MobilePrize } from './types';

export const MOBILE_PRIZES: MobilePrize[] = [
  {
    id: '1',
    name: 'IPHONE 16 PRO',
    image: 'https://images.unsplash.com/photo-1512054849357-75659b11cda6?w=400&h=400&fit=crop',
    brand: 'Apple',
    color: '#3b82f6',
    rarity: 'Legendary'
  },
  {
    id: '2',
    name: 'S24 ULTRA',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop',
    brand: 'Samsung',
    color: '#8b5cf6',
    rarity: 'Legendary'
  },
  {
    id: '3',
    name: 'OOPS! NEXT TIME',
    image: 'https://images.unsplash.com/photo-1594322436404-5a0526db4d13?w=400&h=400&fit=crop',
    brand: 'Oops',
    color: '#64748b',
    rarity: 'Common'
  },
  {
    id: '4',
    name: 'ROG PHONE 8',
    image: 'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=400&h=400&fit=crop',
    brand: 'Asus',
    color: '#ef4444',
    rarity: 'Epic'
  },
  {
    id: '5',
    name: 'IPHONE 15',
    image: 'https://images.unsplash.com/photo-1551739440-5dd934d3a94a?w=400&h=400&fit=crop',
    brand: 'Apple',
    color: '#ec4899',
    rarity: 'Epic'
  },
  {
    id: '6',
    name: 'ZTE A35E',
    image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?w=400&h=400&fit=crop',
    brand: 'ZTE',
    color: '#10b981',
    rarity: 'Rare'
  }
];

export const INITIAL_WINNERS = [
  { id: '1', name: 'Zain Ahmed', prize: 'IPHONE 16 PRO', location: 'Karachi, PK', date: '2 mins ago', avatar: 'https://i.pravatar.cc/150?u=zain' },
  { id: '2', name: 'Sara Khan', prize: 'S24 ULTRA', location: 'Lahore, PK', date: '15 mins ago', avatar: 'https://i.pravatar.cc/150?u=sara' },
  { id: '3', name: 'Rahul Dev', prize: 'ROG PHONE 8', location: 'Mumbai, IN', date: '1 hour ago', avatar: 'https://i.pravatar.cc/150?u=rahul' }
];