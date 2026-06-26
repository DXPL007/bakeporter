export type UserRole = 'customer' | 'delivery' | 'admin';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'baking'
  | 'ready_for_pickup'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface User {
  uid: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  address?: string;
  photoURL?: string;
  createdAt: Date;
}

export interface Cake {
  id: string;
  name: string;
  description: string;
  price: number;
  imageURL: string;
  category: string;
  rating: number;
  reviewCount: number;
  available: boolean;
  preparationTimeMinutes: number;
  tags: string[];
}

export interface CartItem {
  cake: Cake;
  quantity: number;
  customNote?: string;
}

export interface Address {
  label: string;
  line1: string;
  line2?: string;
  city: string;
  pincode: string;
  lat: number;
  lng: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  deliveryPartnerId?: string;
  deliveryPartnerName?: string;
  items: CartItem[];
  status: OrderStatus;
  deliveryAddress: Address;
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: 'cod' | 'online';
  paymentStatus: 'pending' | 'paid';
  specialInstructions?: string;
  createdAt: Date;
  updatedAt: Date;
  estimatedDeliveryAt?: Date;
}

export interface DeliveryPartner {
  uid: string;
  name: string;
  phone: string;
  isOnline: boolean;
  currentLocation?: { lat: number; lng: number };
  activeOrderId?: string;
  rating: number;
  totalDeliveries: number;
}
