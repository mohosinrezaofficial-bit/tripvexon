
"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Santorini",
    category: "island",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=900&q=85",
    alt: "Beautiful coastal village in Italy",
  },
  {
    id: 2,
    name: "Jungle Adventure",
    category: "adventure",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900&q=85",
    alt: "Tropical jungle adventure",
  },
  {
    id: 3,
    name: "Los Angeles",
    category: "city",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900&q=85",
    alt: "Los Angeles city skyline",
  },
  {
    id: 4,
    name: "Maldives",
    category: "beach",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&q=85",
    alt: "Maldives tropical resort",
  },
  {
    id: 5,
    name: "Mountain Escape",
    category: "mountain",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85",
    alt: "Beautiful mountain landscape",
  },
  {
    id: 6,
    name: "Desert Safari",
    category: "desert",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900&q=85",
    alt: "Golden desert landscape",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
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

export default function DiscoverCategories() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = useCallback((index: number) => {
    const slider = sliderRef.current;
    const card = slider?.children[index] as HTMLElement | undefined;

    if (!slider || !card) return;

    slider.scrollTo({
      left: card.offsetLeft - slider.offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(index);
  }, []);

  const handleScroll = () => {
    const slider = sliderRef.current;

    if (!slider) return;

    const cards = Array.from(slider.children) as HTMLElement[];

    let closestIndex = 0;
    let smallestDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(
        card.offsetLeft - slider.offsetLeft - slider.scrollLeft
      );

      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  return (
    <section className="w-full overflow-hidden bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1620px] px-5 lg:px-8">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="mb-2 font-serif text-[22px] italic text-[#ff4829] md:text-[24px]">
            Wonderful place for you
          </p>

          <h2 className="text-[34px] font-semibold leading-tight tracking-[-1.5px] text-[#0b1919] sm:text-[40px] md:text-[48px]">
            Discover trips by category
          </h2>

          <p className="mx-auto mt-5 max-w-[500px] text-[14px] leading-[26px] text-[#777084] md:text-[15px]">
            Since our journey began, we’ve inspired countless travelers to
            explore breathtaking destinations, creating memories.
          </p>
        </motion.div>

        {/* CATEGORY CAROUSEL */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          ref={sliderRef}
          onScroll={handleScroll}
          className="
            grid auto-cols-[85%] grid-flow-col gap-5
            overflow-x-auto scroll-smooth pb-3
            snap-x snap-mandatory
            sm:auto-cols-[48%]
            lg:auto-cols-[calc((100%-72px)/4)]
            lg:gap-6
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          {categories.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="snap-start"
            >
              <Link
                href={`/tours?category=${encodeURIComponent(item.category)}`}
                aria-label={`Explore ${item.name} tours`}
                className="group relative block h-[390px] overflow-hidden rounded-[16px] bg-gray-100"
              >
                {/* IMAGE */}
                <motion.img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* CATEGORY LABEL */}
                <div
                  className="
                    absolute bottom-[14px] left-[14px] right-[14px]
                    flex h-[52px] translate-y-3 items-center
                    justify-between rounded-full bg-white
                    pl-5 pr-2 opacity-0
                    transition-all duration-500
                    group-hover:translate-y-0 group-hover:opacity-100
                  "
                >
                  <span className="text-[15px] font-medium text-[#101b1b]">
                    {item.name}
                  </span>

                  <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#ff4829] text-white transition-transform duration-300 group-hover:rotate-[-45deg]">
                    <ArrowUpRight size={21} strokeWidth={1.8} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* SLIDER DOTS */}
        <div
          className="mt-8 flex items-center justify-center gap-3"
          aria-label="Choose a category slide"
        >
          {categories.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToCard(index)}
              aria-label={`Go to ${item.name}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`
                h-3 rounded-full border transition-all duration-300
                ${
                  activeIndex === index
                    ? "w-7 border-[#ff4829] bg-[#ff4829]"
                    : "w-3 border-[#d2d2d2] bg-transparent hover:border-[#ff4829]"
                }
              `}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
