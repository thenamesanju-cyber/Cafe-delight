import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  productId: string;
  product: any;
  quantity: number;
  customizations: Record<string, string>;
  price: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (productId: string, customizations: Record<string, string>) => void;
  updateQuantity: (productId: string, customizations: Record<string, string>, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set: (partial: Partial<CartStore> | ((state: CartStore) => Partial<CartStore>)) => void, get: () => CartStore) => ({
      items: [],
      isOpen: false,
      
      addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
        const items = get().items;
        const customizationsKey = JSON.stringify(item.customizations);
        
        const existingIndex = items.findIndex(
          (i: CartItem) => i.productId === item.productId && 
          JSON.stringify(i.customizations) === customizationsKey
        );
        
        if (existingIndex >= 0) {
          const updatedItems = [...items];
          updatedItems[existingIndex].quantity += item.quantity || 1;
          set({ items: updatedItems });
        } else {
          set({ items: [...items, { ...item, quantity: item.quantity || 1 }] });
        }
      },
      
      removeItem: (productId: string, customizations: Record<string, string>) => {
        const items = get().items;
        const customizationsKey = JSON.stringify(customizations);
        set({
          items: items.filter(
            (i: CartItem) => !(i.productId === productId && JSON.stringify(i.customizations) === customizationsKey)
          ),
        });
      },
      
      updateQuantity: (productId: string, customizations: Record<string, string>, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId, customizations);
          return;
        }
        
        const items = get().items;
        const customizationsKey = JSON.stringify(customizations);
        const updatedItems = items.map((i: CartItem) =>
          i.productId === productId && JSON.stringify(i.customizations) === customizationsKey
            ? { ...i, quantity }
            : i
        );
        set({ items: updatedItems });
      },
      
      clearCart: () => set({ items: [] }),
      
      toggleCart: () => set((state: CartStore) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      
      getTotal: () => {
        return get().items.reduce((total: number, item: CartItem) => total + item.price * item.quantity, 0);
      },
      
      getItemCount: () => {
        return get().items.reduce((count: number, item: CartItem) => count + item.quantity, 0);
      },
    }),
    {
      name: 'cafe-cart-storage',
    }
  )
);

