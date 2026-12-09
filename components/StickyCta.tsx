"use client";

import { BookButton } from "@/components/booking/Booking";

export function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line/80 bg-[#080d0b]/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl lg:hidden">
      <BookButton full />
      <p className="mt-1.5 text-center text-[0.7rem] text-muted/80">
        Free 15-minute call · $0 setup fee
      </p>
    </div>
  );
}
