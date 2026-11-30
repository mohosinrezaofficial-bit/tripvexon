
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  MapPin,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#fff4ef] px-5 py-20">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#ff4829]/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#ff4829]/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[900px] text-center">

        {/* ICON */}
        <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
          <Compass
            size={32}
            strokeWidth={1.5}
            className="text-[#ff4829]"
          />
        </div>

        {/* 404 NUMBER */}
        <h1 className="select-none text-[120px] font-extrabold leading-none tracking-[-8px] text-[#172326] sm:text-[180px] lg:text-[220px]">
          4<span className="text-[#ff4829]">0</span>4
        </h1>

        {/* CONTENT */}
        <div className="mx-auto mt-5 max-w-[560px]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ff4829]/20 bg-white px-4 py-2 text-[12px] font-semibold uppercase tracking-[2px] text-[#ff4829]">
            <MapPin size={14} />
            Lost Your Destination?
          </div>

          <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#172326] sm:text-4xl">
            Oops! You&apos;re Off the Map.
          </h2>

          <p className="mx-auto max-w-[470px] text-[15px] leading-7 text-[#696579] sm:text-base">
            Looks like this destination doesn&apos;t exist.
            Don&apos;t worry, every great journey has a few
            unexpected turns. Let&apos;s get you back on track!
          </p>
        </div>

        {/* BUTTONS */}
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex h-[54px] items-center justify-center gap-3 rounded-full bg-[#ff4829] px-8 text-[14px] font-semibold text-white transition duration-300 hover:bg-[#df351c] hover:shadow-lg hover:shadow-[#ff4829]/20"
          >
            <ArrowLeft
              size={17}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back To Homepage
          </Link>

          <Link
            href="/destination"
            className="group inline-flex h-[54px] items-center justify-center gap-3 rounded-full border border-[#ded8d5] bg-white px-8 text-[14px] font-semibold text-[#172326] transition duration-300 hover:border-[#ff4829] hover:text-[#ff4829]"
          >
            Explore Destinations
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* BOTTOM TEXT */}
        <div className="mt-16 border-t border-[#e9ddd7] pt-7">
          <p className="text-[13px] text-[#696579]">
            Need help finding your way?{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#ff4829] transition hover:underline"
            >
              Contact Our Team
            </Link>
          </p>
        </div>

      </div>
    </main>
  );
}
