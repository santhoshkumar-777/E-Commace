import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { products } from '../data/products';

export const useStore = create(
  persist(
    (set) => ({
      cart: [
        { ...products[0], quantity: 1 },
        { ...products[1], quantity: 2 }
      ],
      wishlist: [products[2], products[3]],
      user: { name: 'Santhosh Kumar', email: 'santhoshkumar@example.com' },
      theme: 'light',
      
      // Cart Actions
      addToCart: (product) => set((state) => {
        const existingItem = state.cart.find((item) => item.id === product.id);
        if (existingItem) {
          return {
            cart: state.cart.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          };
        }
        return { cart: [...state.cart, { ...product, quantity: 1 }] };
      }),
      
      removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter((item) => item.id !== productId),
      })),
      
      updateQuantity: (productId, quantity) => set((state) => ({
        cart: state.cart.map((item) =>
          item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
        ),
      })),
      
      clearCart: () => set({ cart: [] }),
      
      // Wishlist Actions
      toggleWishlist: (product) => set((state) => {
        const exists = state.wishlist.some((item) => item.id === product.id);
        if (exists) {
          return { wishlist: state.wishlist.filter((item) => item.id !== product.id) };
        }
        return { wishlist: [...state.wishlist, product] };
      }),
      
      // Auth Actions
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
      
      // Theme Actions
      toggleTheme: () => set((state) => ({ 
        theme: state.theme === 'light' ? 'dark' : 'light' 
      })),
    }),
    {
      name: 'e-commerce-storage-v2',
    }
  )
);
