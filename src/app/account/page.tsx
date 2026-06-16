import Link from "next/link";
import { User, Package, Heart, Settings } from "lucide-react";

const accountLinks = [
  { icon: Package, label: "My Orders", href: "#", description: "View order history" },
  { icon: Heart, label: "Wishlist", href: "/wishlist", description: "Saved items" },
  { icon: Settings, label: "Settings", href: "#", description: "Account preferences" },
];

export default function AccountPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-beige flex items-center justify-center">
        <User className="w-10 h-10 text-gray-text" />
      </div>
      <h1 className="text-2xl font-bold mb-2">My Account</h1>
      <p className="text-gray-text mb-10">
        Sign in to manage your orders, wishlist, and account settings.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {accountLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="p-6 border border-gray-border rounded-lg hover:bg-gray-light transition-colors text-left"
          >
            <link.icon className="w-6 h-6 mb-3" />
            <h3 className="font-semibold text-sm">{link.label}</h3>
            <p className="text-xs text-gray-text mt-1">{link.description}</p>
          </Link>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button className="px-8 py-2.5 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800">
          Sign In
        </button>
        <button className="px-8 py-2.5 border border-gray-border text-sm font-medium rounded-md hover:bg-gray-light">
          Create Account
        </button>
      </div>
    </div>
  );
}
