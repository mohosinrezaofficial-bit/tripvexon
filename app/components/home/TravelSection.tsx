
"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const imageVariants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    y: 30,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut" as const,
    },
  },
};

function TravelFeature({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <motion.div
      variants={fadeUpVariants}
      className="flex items-start gap-5"
    >
      <div className="flex h-[65px] w-[65px] shrink-0 items-center justify-center text-[#ff4829]">
        {icon}
      </div>

      <div>
        <h3 className="text-[18px] font-semibold text-[#0b1919] md:text-[19px]">
          {title}
        </h3>

        <p className="mt-1 max-w-[390px] text-[14px] leading-[26px] text-[#777084] md:text-[15px]">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function TravelSection() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-20 lg:py-[120px]">

      {/* BACKGROUND MAP */}
      <div className="pointer-events-none absolute -left-16 bottom-0 hidden opacity-[0.055] lg:block">
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
          alt=""
          width={950}
          height={620}
          className="h-auto w-[350px]"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1620px] px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.12fr] lg:gap-16">

          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative z-10"
          >
            {/* SUBTITLE */}
            <motion.p
              variants={fadeUpVariants}
              className="mb-3 font-serif text-[22px] italic text-[#ff4829] md:text-[24px]"
            >
              Dream Your Next Trip
            </motion.p>

            {/* HEADING */}
            <motion.h2
              variants={fadeUpVariants}
              className="max-w-[520px] text-[34px] font-semibold leading-[1.15] tracking-[-1.5px] text-[#0b1919] sm:text-[40px] md:text-[48px]"
            >
              Discover When Even
              <br className="hidden sm:block" />
              You Want To Go
            </motion.h2>

            {/* DESCRIPTION */}
            <motion.p
              variants={fadeUpVariants}
              className="mt-5 max-w-[500px] text-[14px] leading-[26px] text-[#777084] md:text-[15px]"
            >
              Whether you are looking for a romantic getaway,
              family-friendly solo journey to explore the world,
              a travel agency can provide tailored itinerary that
              exceeds your expectations.
            </motion.p>

            {/* FEATURES */}
            <motion.div
              variants={containerVariants}
              className="mt-8 space-y-7"
            >
              {/* FEATURE 1 */}
              <TravelFeature
                title="Best Travel Agency"
                description="Explore amazing destinations and discover unique experiences beyond the typical tourist attractions."
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="62"
                    height="62"
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="32" cy="32" r="29" />
                    <path d="M8 34l12-7 9 8 10-10 17-6" />
                    <path d="M18 13l7 8-8 8-7-7" />
                    <path d="M35 48l8-9 11 6" />
                    <path d="M27 56l5-11 8-3" />
                    <path d="M38 10l7 8-7 8-7-8z" />
                    <circle cx="38" cy="18" r="2" />
                    <path d="M18 39a7 7 0 1 0 0-14 7 7 0 0 0 0 14z" />
                    <circle cx="18" cy="32" r="2" />
                    <path d="M46 48l4 5" />
                  </svg>
                }
              />

              {/* FEATURE 2 */}
              <TravelFeature
                title="Secure Journey With Us"
                description="Travel with confidence knowing every detail of your journey is planned with comfort, safety and care."
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="62"
                    height="62"
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 7h22" />
                    <path d="M24 7v8h16V7" />
                    <path d="M27 15v-8M37 15v-8" />
                    <rect x="18" y="17" width="28" height="39" rx="4" />
                    <path d="M24 23v26M32 23v26M40 23v26" />
                    <path d="M23 56v3M41 56v3" />
                    <path d="M47 30l11 4v9c0 7-5 11-11 14-6-3-11-7-11-14v-9z" />
                    <path d="M42 42l4 4 7-9" />
                  </svg>
                }
              />
            </motion.div>

            {/* CTA BUTTON */}
            <motion.div variants={fadeUpVariants} className="mt-12">
              <motion.div
                whileHover={{
                  y: -4,
                  boxShadow: "0 12px 25px rgba(255,72,41,0.22)",
                }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex rounded-full"
              >
                <Link
                  href="/tours"
                  className="group inline-flex items-center gap-4 rounded-full bg-[#ff4829] px-8 py-[17px] text-[13px] font-semibold tracking-[0.4px] text-white transition-colors duration-300 hover:bg-[#e83d21]"
                >
                  BOOK YOUR TRIP

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={19} strokeWidth={2} />
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE CONTENT */}
          <div className="relative mx-auto w-full max-w-[650px] lg:ml-auto">

            {/* COMPASS DECORATION */}
            <motion.div
              initial={{ opacity: 0, rotate: -45 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="absolute -left-4 -top-2 z-0 hidden text-[#e8e8e8] lg:block"
            >
              <svg
                width="125"
                height="125"
                viewBox="0 0 120 120"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              >
                <circle cx="60" cy="60" r="55" />
                <path d="M60 8L70 49L110 20L81 60L112 100L70 72L60 112L50 72L10 100L39 60L10 20L50 49Z" />
                <circle cx="60" cy="60" r="8" />
              </svg>
            </motion.div>

            {/* MAIN IMAGE */}
            <motion.div
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative ml-auto h-[420px] w-[76%] overflow-hidden rounded-[16px] sm:h-[500px] lg:h-[560px]"
            >
              <motion.img
                src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1100&q=85"
                alt="Beautiful tropical beach"
                initial={{ scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* OVERLAPPING IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: -55, scale: 0.92 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.9,
                delay: 0.25,
                ease: "easeOut",
              }}
              className="absolute -left-1 top-[30%] z-10 h-[220px] w-[55%] overflow-hidden rounded-[16px] border-[6px] border-white sm:-left-2 sm:h-[270px] lg:-left-3 lg:h-[280px]"
            >
              <motion.img
                src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=800&q=85"
                alt="Travelers enjoying their vacation"
                whileHover={{ scale: 1.07 }}
                transition={{ duration: 0.6 }}
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* VERTICAL TEXT */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -right-[65px] top-[5%] hidden h-[90%] items-center justify-center lg:flex"
            >
              <span
                className="select-none font-medium text-transparent"
                style={{
                  fontSize: "105px",
                  letterSpacing: "5px",
                  WebkitTextStroke: "1px #999",
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                }}
              >
                TRAVEL
              </span>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
