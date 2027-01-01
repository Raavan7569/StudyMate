"use client";

import { useOffline } from "next/offline";

export function OfflineBanner() {
  const isOffline = useOffline();

  if (!isOffline) {
    return null;
  }

  return (
    <div
      role="status"
      className="w-full bg-amber-100 px-4 py-3 text-center text-sm font-medium text-amber-950"
    >
      You are offline. New AI answers and file uploads may be unavailable
      until your connection returns.
    </div>
  );
}
