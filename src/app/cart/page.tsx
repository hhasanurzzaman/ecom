"use client";

import Link from "next/link";
import { ProductImage } from "@/components/ui/ProductImage";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatPrice, FREE_SHIPPING_THRESHOLD } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export default function CartPage() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    getCartTotal,
    getShippingCost,
    getTax,
    getOrderTotal,
  } = useStore();

  const subtotal = getCartTotal();
  const shipping = getShippingCost();
  const tax = getTax();
  const total = getOrderTotal();
  const amountToFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-beige flex items-center justify-center">
          <ShoppingBag className="w-10 h-10 text-gray-text" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-gray-text mb-8">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>
        <Link href="/shop">
          <Button size="lg">
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        <div className="flex-1">
          <div className="border border-gray-border rounded-lg overflow-hidden">
            <div className="hidden md:grid grid-cols-[1fr_120px_120px_40px] gap-4 px-6 py-3 bg-gray-light text-xs font-semibold uppercase tracking-wide text-gray-text">
              <span>Product</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Total</span>
              <span />
            </div>

            {cart.map((item) => (
              <div
                key={item.product.id}
                className="p-4 sm:p-5 border-t border-gray-border first:border-t-0 space-y-3 sm:space-y-0 sm:grid sm:grid-cols-[1fr_120px_100px_40px] sm:gap-4 sm:items-center"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="relative w-20 h-20 rounded-md overflow-hidden bg-gray-light shrink-0">
                    <ProductImage
                      src={item.product.image}
                      alt={item.product.name}
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div>
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="text-sm font-medium hover:underline"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-gray-text mt-0.5">
                      {formatPrice(item.product.price)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-center gap-2">
                  <span className="text-xs text-gray-text sm:hidden">Quantity</span>
                  <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1)
                    }
                    className="w-8 h-8 rounded-md border border-gray-border flex items-center justify-center hover:bg-gray-light transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-medium">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1)
                    }
                    className="w-8 h-8 rounded-md border border-gray-border flex items-center justify-center hover:bg-gray-light transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end">
                  <span className="text-xs text-gray-text sm:hidden">Total</span>
                  <span className="text-sm font-semibold">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>

                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="p-2 text-gray-text hover:text-red-500 transition-colors sm:justify-self-end -mt-2 sm:mt-0"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-green-dark hover:underline"
          >
            ← Continue Shopping
          </Link>
        </div>

        <div className="lg:w-96 shrink-0">
          <div className="border border-gray-border rounded-lg p-6 sticky top-24">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

            {amountToFreeShipping > 0 && (
              <div className="mb-4 p-3 bg-green-light rounded-md text-sm">
                Add {formatPrice(amountToFreeShipping)} more for free shipping!
              </div>
            )}

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-text">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-text">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-text">Tax</span>
                <span className="font-medium">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-gray-border text-base font-semibold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <Link href="/checkout" className="block mt-6">
              <Button className="w-full" size="lg">
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
