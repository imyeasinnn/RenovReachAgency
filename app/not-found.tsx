import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BookButton } from "@/components/booking/Booking";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[22rem] w-[34rem] -translate-x-1/2 rounded-full bg-emerald/10 blur-[100px]" />
      </div>
      <div className="wrap relative flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-sage">
          Page not found
        </span>
        <h1 className="display mt-4">404</h1>
        <p className="lead mt-4 max-w-md">That page is not here.</p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <BookButton />
          <Link href="/" className="btn btn-ghost">
            <ArrowLeft size={15} /> Home
          </Link>
        </div>
      </div>
    </section>
  );
}
