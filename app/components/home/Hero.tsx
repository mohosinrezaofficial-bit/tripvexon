
"use client";

import { motion, type Variants } from "framer-motion";
import { Trophy } from "lucide-react";
import HeroSearch from "./HeroSearch";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-[850px] w-full overflow-hidden bg-[#25251e] font-sans">

      {/* BACKGROUND VIDEO */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 2.5,
          ease: "easeOut",
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/travel-hero-poster.jpg"
          className="h-full w-full object-cover"
        >
          <source src="/videos/travel-hero.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 z-[1] bg-black/55" />

      {/* BOTTOM GRADIENT */}
      <div className="absolute inset-x-0 bottom-0 z-[1] h-[60%] bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* HERO CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-[850px] max-w-[1630px] flex-col px-5">

        {/* CENTER CONTENT */}
        <div className="flex flex-1 flex-col items-center pt-[225px] text-center sm:pt-[235px] md:pt-[260px] lg:pt-[265px]">

          {/* HEADING */}
          <motion.h1
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-[750px] text-[42px] font-semibold leading-[1.12] tracking-[-1.8px] text-white sm:text-[54px] md:text-[64px] lg:text-[68px]"
          >
            Do you more with
            <br />
            tuire today!
          </motion.h1>

          {/* SUBTITLE */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.45,
              ease: "easeOut",
            }}
            className="mt-5 text-[14px] font-medium text-white sm:text-[15px]"
          >
            Find Amazing Travel Spots Around The Globe
          </motion.p>

          {/* FUNCTIONAL SEARCH */}
          <HeroSearch />
        </div>

        {/* BOTTOM INFORMATION */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 items-center gap-7 pb-16 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.1fr_0.85fr_1fr_0.85fr] lg:gap-5"
        >

          {/* TRAVEL AWARD */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4"
          >
            <motion.div
              whileHover={{ rotate: 8, scale: 1.08 }}
              transition={{ duration: 0.3 }}
              className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border border-white/25"
            >
              <Trophy
                size={32}
                strokeWidth={1.4}
                className="text-white"
              />
            </motion.div>

            <h3 className="max-w-[180px] text-[17px] font-semibold leading-[25px] text-white">
              The world travel
              <br />
              Award
            </h3>
          </motion.div>

          {/* DESTINATION IMAGE */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden rounded-full"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600&q=85"
              alt="Beautiful travel destination"
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, delay: 0.7 }}
              className="h-[76px] w-full rounded-full object-cover"
            />
          </motion.div>

          {/* GUEST RATING */}
          <motion.div
            variants={itemVariants}
            className="border-r border-white/20 py-2 lg:px-5"
          >
            <div
              className="mb-1 flex gap-1 text-[19px] text-[#ff4829]"
              aria-label="5 out of 5 stars"
            >
              ★★★★★
            </div>

            <h3 className="text-[17px] font-semibold text-white">
              Guest Rating
            </h3>
          </motion.div>

          {/* EMAIL */}
          <motion.div
            variants={itemVariants}
            className="border-r border-white/20 py-2 lg:px-7"
          >
            <p className="mb-1 text-[14px] font-medium text-white/75">
              Email Now
            </p>

            <a
              href="mailto:admin@gmail.com"
              className="whitespace-nowrap text-[16px] font-semibold text-white transition-colors duration-300 hover:text-[#ff4829]"
            >
              admin@gmail.com
            </a>
          </motion.div>

          {/* CONTACT */}
          <motion.div
            variants={itemVariants}
            className="py-2 lg:px-5"
          >
            <p className="mb-1 text-[14px] font-medium text-white/75">
              Call Us
            </p>

            <a
              href="tel:+7045550127"
              className="whitespace-nowrap text-[16px] font-semibold text-white transition-colors duration-300 hover:text-[#ff4829]"
            >
              + (704) 555-0127
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* BOTTOM WHITE WAVE */}
      <div className="absolute bottom-[-1px] left-0 z-20 w-full">
        <svg
          className="h-[20px] w-full"
          viewBox="0 0 1440 30"
          preserveAspectRatio="none"
          fill="white"
          aria-hidden="true"
        >
          <path d="M0 17 C35 17 35 5 75 7 C115 9 120 18 165 17 C220 15 240 7 290 12 C340 17 375 22 430 17 C480 12 515 4 565 12 C620 20 650 20 700 13 C755 6 785 0 840 8 C900 17 925 22 980 16 C1030 10 1070 4 1125 12 C1180 20 1220 22 1280 13 C1340 5 1390 4 1440 12 V30 H0 Z" />
        </svg>
      </div>
    </section>
  );
}
