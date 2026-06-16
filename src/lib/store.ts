"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Order, Product, ShippingAddress } from "./types";
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_COST,
  TAX_RATE,
} from "./data";

type StoreState = {
  cart: CartItem[];
  wishlist: Product[];
  orders: Order[];
  isCartOpen: boolean;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  getCartTotal: () => number;
  getCartCount: () => number;
  getWishlistCount: () => number;
  getShippingCost: () => number;
  getTax: () => number;
  getOrderTotal: () => number;
  placeOrder: (shipping: ShippingAddress) => Order;
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      orders: [],
      isCartOpen: false,

      addToCart: (product, quantity = 1) => {
        set((state) => {
          const existing = state.cart.find(
            (item) => item.product.id === product.id
          );
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
              isCartOpen: true,
            };
          }
          return {
            cart: [...state.cart, { product, quantity }],
            isCartOpen: true,
          };
        });
      },

      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ cart: [] }),

      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),

      toggleWishlist: (product) => {
        set((state) => {
          const exists = state.wishlist.some((p) => p.id === product.id);
          if (exists) {
            return {
              wishlist: state.wishlist.filter((p) => p.id !== product.id),
            };
          }
          return { wishlist: [...state.wishlist, product] };
        });
      },

      isInWishlist: (productId) => {
        return get().wishlist.some((p) => p.id === productId);
      },

      getCartTotal: () => {
        return get().cart.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getCartCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },

      getWishlistCount: () => get().wishlist.length,

      getShippingCost: () => {
        const subtotal = get().getCartTotal();
        return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
      },

      getTax: () => {
        return get().getCartTotal() * TAX_RATE;
      },

      getOrderTotal: () => {
        return (
          get().getCartTotal() + get().getShippingCost() + get().getTax()
        );
      },

      placeOrder: (shipping) => {
        const items = get().cart;
        const subtotal = get().getCartTotal();
        const shippingCost = get().getShippingCost();
        const tax = get().getTax();
        const order: Order = {
          id: `ORD-${Date.now()}`,
          items: [...items],
          shipping,
          subtotal,
          shippingCost,
          tax,
          total: subtotal + shippingCost + tax,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          orders: [order, ...state.orders],
          cart: [],
        }));
        return order;
      },
    }),
    {
      name: "shopify-store",
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        orders: state.orders,
      }),
    }
  )
);
