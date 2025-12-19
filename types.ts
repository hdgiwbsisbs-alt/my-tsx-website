
export interface MobilePrize {
  id: string;
  name: string;
  image: string;
  brand: string;
  color: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
}

export interface Winner {
  id: string;
  name: string;
  prize: string;
  location: string;
  date: string;
  avatar: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
