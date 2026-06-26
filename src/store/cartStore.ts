import { create } from 'zustand';
import { CartItem, Cake } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (cake: Cake, quantity?: number, note?: string) => void;
  removeItem: (cakeId: string) => void;
  updateQuantity: (cakeId: string, quantity: number) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItem: (cake, quantity = 1, note) =>
    set(state => {
      const existing = state.items.find(i => i.cake.id === cake.id);
      if (existing) {
        return {
          items: state.items.map(i =>
            i.cake.id === cake.id
              ? { ...i, quantity: i.quantity + quantity }
              : i,
          ),
        };
      }
      return { items: [...state.items, { cake, quantity, customNote: note }] };
    }),

  removeItem: cakeId =>
    set(state => ({ items: state.items.filter(i => i.cake.id !== cakeId) })),

  updateQuantity: (cakeId, quantity) =>
    set(state => ({
      items:
        quantity <= 0
          ? state.items.filter(i => i.cake.id !== cakeId)
          : state.items.map(i =>
              i.cake.id === cakeId ? { ...i, quantity } : i,
            ),
    })),

  clearCart: () => set({ items: [] }),

  total: () =>
    get().items.reduce((sum, i) => sum + i.cake.price * i.quantity, 0),
}));
