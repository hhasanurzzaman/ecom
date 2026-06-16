"use client";

import { useEffect, useState } from "react";

export function StoreHydration({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="h-16 border-b border-gray-border bg-white" />
        <main className="flex-1" />
      </div>
    );
  }

  return <>{children}</>;
}
