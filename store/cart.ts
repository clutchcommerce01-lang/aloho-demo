'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '@/types';

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, qty?: number) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  total: () => number;
  count: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem(product, qty = 1) {
        set(state => {
          const existing = state.items.find(i => i.product.id === product.id);
          if (existing) {
            return {
              items: state.items.map(i =>
                i.product.id === product.id
                  ? { ...i, quantity: Math.min(i.quantity + qty, i.product.stock) }
                  : i
              ),
            };
          }
          return { items: [...state.items, { product, quantity: qty }] };
        });
      },

      removeItem(productId) {
        set(state => ({ items: state.items.filter(i => i.product.id !== productId) }));
      },

      updateQty(productId, qty) {
        if (qty <= 0) { get().removeItem(productId); return; }
        set(state => ({
          items: state.items.map(i =>
            i.product.id === productId
              ? { ...i, quantity: Math.min(qty, i.product.stock) }
              : i
          ),
        }));
      },

      clearCart() { set({ items: [] }); },

      total() {
        return get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
      },

      count() {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },
    }),
    { name: 'aloho-cart' }
  )
);
