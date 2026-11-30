
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, CalendarDays, Search } from "lucide-react";

export default function HeroSearch() {
  const router = useRouter();

  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [error, setError] = useState("");

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!destination.trim()) {
      setError("Please enter your destination.");
      return;
    }

    if (!duration) {
      setError("Please select your tour duration.");
      return;
    }

    setError("");

    const params = new URLSearchParams({
      destination: destination.trim(),
      duration,
    });

    router.push(`/tours?${params.toString()}`);
  };

  return (
    <motion.div
      className="w-full max-w-[480px]"
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
    >
      <form
        onSubmit={handleSearch}
        className="mt-8 flex flex-col gap-2 rounded-[30px] bg-white p-2 shadow-2xl sm:flex-row sm:items-center sm:gap-0 sm:rounded-full"
      >
        {/* DESTINATION */}
        <div className="flex h-[56px] flex-1 items-center gap-2 rounded-full bg-[#eef4fa] px-6 sm:rounded-l-full sm:rounded-r-none">
          <MapPin
            size={19}
            strokeWidth={1.6}
            className="shrink-0 text-[#172326]"
          />

          <input
            type="text"
            name="destination"
            value={destination}
            onChange={(e) => {
              setDestination(e.target.value);
              setError("");
            }}
            placeholder="Australia"
            aria-label="Destination"
            className="w-full min-w-0 bg-transparent text-[14px] font-medium text-[#172326] outline-none placeholder:text-[#172326]"
          />
        </div>

        {/* DURATION */}
        <div className="flex h-[56px] flex-1 items-center gap-2 px-5">
          <CalendarDays
            size={18}
            strokeWidth={1.5}
            className="shrink-0 text-[#444]"
          />

          <select
            name="duration"
            value={duration}
            onChange={(e) => {
              setDuration(e.target.value);
              setError("");
            }}
            aria-label="Tour duration"
            className="w-full min-w-0 cursor-pointer bg-transparent text-[14px] text-[#777184] outline-none"
          >
            <option value="">Select Duration</option>
            <option value="1-2">1 Day - 2 Days</option>
            <option value="3-5">3 Days - 5 Days</option>
            <option value="6-7">6 Days - 7 Days</option>
            <option value="8-14">8 Days - 14 Days</option>
            <option value="15+">15+ Days</option>
          </select>
        </div>

        {/* SEARCH BUTTON */}
        <motion.button
          type="submit"
          aria-label="Search tours"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="flex h-[48px] w-full shrink-0 items-center justify-center rounded-full bg-[#ff4829] text-white transition-colors duration-300 hover:bg-[#e83a1e] sm:w-[48px]"
        >
          <Search size={21} strokeWidth={1.7} />
        </motion.button>
      </form>

      {error && (
        <motion.p
          role="alert"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-left text-sm font-medium text-red-200"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}
