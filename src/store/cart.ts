import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, DeliveryData } from '@/types'

interface CartStore {
  items: CartItem[]
  delivery: DeliveryData | null
  addItem: (item: CartItem) => void
  removeItem: (variantId: string) => void
  updateQuantity: (variantId: string, cantidad: number) => void
  setDelivery: (d: DeliveryData) => void
  clear: () => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      delivery: null,

      addItem: (item) =>
        set((s) => {
          const existing = s.items.findIndex((i) => i.variantId === item.variantId)
          if (existing >= 0) {
            const updated = [...s.items]
            updated[existing] = item
            return { items: updated }
          }
          return { items: [...s.items, item] }
        }),

      removeItem: (variantId) =>
        set((s) => ({ items: s.items.filter((i) => i.variantId !== variantId) })),

      updateQuantity: (variantId, cantidad) =>
        set((s) => ({
          items: s.items.map((i) =>
            i.variantId === variantId ? { ...i, cantidad } : i
          ),
        })),

      setDelivery: (delivery) => set({ delivery }),
      clear: () => set({ items: [], delivery: null }),
    }),
    { name: 'pictify-cart' }
  )
)
