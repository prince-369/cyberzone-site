export interface Game {
  id: string;
  title: string;
  genre: string;
  platform: string[];
  image: string;
  rating: number;
  description: string;
}

export interface Hardware {
  id: string;
  name: string;
  specs: string;
  type: 'PC' | 'CONSOLE' | 'VR';
  image: string;
  description: string;
}

export interface PricingPlan {
  id: string;
  title: string;
  price: number;
  duration: string;
  features: string[];
  recommended?: boolean;
}

export interface BookingSlot {
  id: string;
  time: string;
  isBooked: boolean;
}

export interface Station {
  id: string;
  name: string;
  type: 'PC' | 'PS5' | 'PS4' | 'VR';
  status: 'available' | 'occupied' | 'maintenance';
}

export interface Tournament {
  id: string;
  gameTitle: string;
  image: string;
  date: string;
  time: string;
  prizePool: string;
  entryFee: string;
  entryFeeAmount: number;
  spotsLeft: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FoodItem {
  id: string;
  name: string;
  price: number;
  category: 'Drinks' | 'Meals' | 'Snacks';
  image: string;
}