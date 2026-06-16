"use client";

import { useState } from "react";
import Link from "next/link";
import { ProductImage } from "@/components/ui/ProductImage";
import { CheckCircle, CreditCard, Truck, MapPin } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/data";
import { ShippingAddress } from "@/lib/types";
import { Button } from "@/components/ui/Button";

const emptyAddress: ShippingAddress = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
  country: "United States",
};

export default function CheckoutPage() {
  const {
    cart,
    getCartTotal,
    getShippingCost,
    getTax,
    getOrderTotal,
    placeOrder,
  } = useStore();

  const [step, setStep] = useState<"shipping" | "payment" | "success">("shipping");
  const [address, setAddress] = useState<ShippingAddress>(emptyAddress);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [orderId, setOrderId] = useState("");
  const [errors, setErrors] = useState<Partial<ShippingAddress>>({});

  const subtotal = getCartTotal();
  const shipping = getShippingCost();
  const tax = getTax();
  const total = getOrderTotal();

  if (cart.length === 0 && step !== "success") {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-2xl font-bold mb-2">Nothing to checkout</h1>
        <p className="text-gray-text mb-8">Your cart is empty.</p>
        <Link href="/shop">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  const validateShipping = () => {
    const newErrors: Partial<ShippingAddress> = {};
    if (!address.firstName.trim()) newErrors.firstName = "Required";
    if (!address.lastName.trim()) newErrors.lastName = "Required";
    if (!address.email.trim() || !/\S+@\S+\.\S+/.test(address.email))
      newErrors.email = "Valid email required";
    if (!address.phone.trim()) newErrors.phone = "Required";
    if (!address.address.trim()) newErrors.address = "Required";
    if (!address.city.trim()) newErrors.city = "Required";
    if (!address.state.trim()) newErrors.state = "Required";
    if (!address.zipCode.trim()) newErrors.zipCode = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateShipping()) setStep("payment");
  };

  const handlePlaceOrder = () => {
    const order = placeOrder(address);
    setOrderId(order.id);
    setStep("success");
  };

  const updateField = (field: keyof ShippingAddress, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  if (step === "success") {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-light flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-green-dark" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Order Confirmed!</h1>
        <p className="text-gray-text mb-2">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
        <p className="text-sm font-medium mb-8">
          Order ID: <span className="text-green-dark">{orderId}</span>
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/shop">
            <Button variant="outline">Continue Shopping</Button>
          </Link>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-8">Checkout</h1>

      <div className="flex items-center gap-4 mb-8">
        <div className={`flex items-center gap-2 ${step === "shipping" ? "text-black" : "text-green-dark"}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step === "shipping" ? "bg-black text-white" : "bg-green-light"}`}>
            <MapPin className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium hidden sm:inline">Shipping</span>
        </div>
        <div className="flex-1 h-px bg-gray-border" />
        <div className={`flex items-center gap-2 ${step === "payment" ? "text-black" : "text-gray-text"}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step === "payment" ? "bg-black text-white" : "bg-gray-light"}`}>
            <CreditCard className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium hidden sm:inline">Payment</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          {step === "shipping" ? (
            <form onSubmit={handleShippingSubmit} className="border border-gray-border rounded-lg p-6">
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Truck className="w-5 h-5" />
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(
                  [
                    ["firstName", "First Name"],
                    ["lastName", "Last Name"],
                    ["email", "Email", "email"],
                    ["phone", "Phone", "tel"],
                    ["address", "Address", "text", true],
                    ["city", "City"],
                    ["state", "State"],
                    ["zipCode", "ZIP Code"],
                  ] as const
                ).map(([field, label, type = "text", full]) => (
                  <div key={field} className={full ? "sm:col-span-2" : ""}>
                    <label className="block text-sm font-medium mb-1.5">{label}</label>
                    <input
                      type={type}
                      value={address[field]}
                      onChange={(e) => updateField(field, e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
                    />
                    {errors[field] && (
                      <p className="text-xs text-red-500 mt-1">{errors[field]}</p>
                    )}
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium mb-1.5">Country</label>
                  <select
                    value={address.country}
                    onChange={(e) => updateField("country", e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-border rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black/10"
                  >
                    <option>United States</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>Australia</option>
                  </select>
                </div>
              </div>
              <Button type="submit" className="mt-6" size="lg">
                Continue to Payment
              </Button>
            </form>
          ) : (
            <div className="border border-gray-border rounded-lg p-6">
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Method
              </h2>

              <div className="space-y-3 mb-6">
                {[
                  { id: "card", label: "Credit / Debit Card" },
                  { id: "paypal", label: "PayPal" },
                  { id: "cod", label: "Cash on Delivery" },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                      paymentMethod === method.id
                        ? "border-black bg-beige"
                        : "border-gray-border hover:bg-gray-light"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                      className="accent-black"
                    />
                    <span className="text-sm font-medium">{method.label}</span>
                  </label>
                ))}
              </div>

              {paymentMethod === "card" && (
                <div className="space-y-4 mb-6 p-4 bg-gray-light rounded-lg">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-2.5 border border-gray-border rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black/10"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Expiry</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-4 py-2.5 border border-gray-border rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black/10"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-2.5 border border-gray-border rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black/10"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep("shipping")}>
                  Back
                </Button>
                <Button size="lg" onClick={handlePlaceOrder}>
                  Place Order — {formatPrice(total)}
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:w-96 shrink-0">
          <div className="border border-gray-border rounded-lg p-6 sticky top-24">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-md overflow-hidden bg-gray-light shrink-0">
                    <ProductImage
                      src={item.product.image}
                      alt={item.product.name}
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.product.name}</p>
                    <p className="text-xs text-gray-text">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-medium shrink-0">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm pt-4 border-t border-gray-border">
              <div className="flex justify-between">
                <span className="text-gray-text">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-text">Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-text">Tax</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-border font-semibold text-base">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
