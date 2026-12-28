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

export interface PaymentData {
  amount: number;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

export interface PaymentResult {
  success: boolean;
  transactionId: string;
  amount: number;
  currency: string;
  status: string;
  timestamp: string;
}