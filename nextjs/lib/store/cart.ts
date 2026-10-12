"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  image: string;
  variantTitle: string;
  quantity: number;
}

const totals = (items: CartItem[]) => ({ items, itemCount: items.reduce((sum, item) => sum + item.quantity, 0), subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0) });

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  itemCount: number;
  subtotal: number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      ...totals([]),
      isOpen: false,
      addItem: (item, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === item.id);
          if (existing) {
            return totals(state.items.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i));
          }
          return totals([...state.items, { ...item, quantity }]);
        }),
      removeItem: (id) => set((state) => totals(state.items.filter((i) => i.id !== id))),
      updateQuantity: (id, quantity) =>
        set((state) => totals(quantity <= 0
            ? state.items.filter((i) => i.id !== id)
            : state.items.map((i) => (i.id === id ? { ...i, quantity } : i))
        )),
      clear: () => set(totals([])),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
    }),
    { name: "vaylen-cart", partialize: (state) => ({items: state.items}), merge: (persisted, current) => ({...current, ...totals((persisted as {items?: CartItem[]})?.items ?? [])}) }
  )
);