export interface PaymentMethod {
  id: string;
  type: 'stripe' | 'paypal' | 'crypto';
  name: string;
  isConnected: boolean;
  lastUsed?: Date;
  icon: string;
}

export interface PaymentRequest {
  id: string;
  amount: number;
  currency: string;
  description: string;
  merchantId: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  paymentMethod?: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface Merchant {
  id: string;
  name: string;
  email: string;
  connectedPaymentMethods: PaymentMethod[];
  totalRevenue: number;
  totalTransactions: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaymentProvider {
  name: string;
  type: 'stripe' | 'paypal' | 'crypto';
  isConnected: boolean;
  connectUrl?: string;
  disconnectUrl?: string;
}