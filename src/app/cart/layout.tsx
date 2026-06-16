import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Shopping Cart",
  description: "Review items in your cart and proceed to checkout. Free shipping on orders over $50.",
  path: "/cart",
  noIndex: true,
});

export default function CartLayout({ children }: { children: React.ReactNode }) {
  return children;
}
