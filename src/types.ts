export interface Plant {
  name: string;
  category: string;
  id: string;
  light: number;
  water: number;
  cover: string;
  price: number;
  description: string;
}

export interface CartItem {
  name: string;
  price: number;
  amount: number;
}