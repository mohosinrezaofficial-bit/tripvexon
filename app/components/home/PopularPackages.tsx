
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  CircleCheck,
  Users,
  ArrowUpRight,
} from "lucide-react";

interface Package {
  id: number;
  slug: string;
  title: string;
  image: string;
  location: string;
  duration: string;
  people: string;
  originalPrice: number;
  price: number;
  discount: number;
}

const packages: Package[] = [
  {
    id: 1,
    slug: "longtail-boats-crystal-beach",
    title: "Longtail Boats Crystal Beach Island",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=800&q=85",
    location: "Indonesia",
    duration: "1 Day",
    people: "1-10 People",
    originalPrice: 582,
    price: 427,
    discount: 27,
  },
  {
    id: 2,
    slug: "giant-ferris-wheel-sky-view",
    title: "Giant Ferris Wheel Sky View",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=85",
    location: "Los Angeles",
    duration: "1 Day",
    people: "1-10 People",
    originalPrice: 582,
    price: 511,
    discount: 12,
  },
  {
    id: 3,
    slug: "tropical-kite-surfing-beach",
    title: "Tropical Kite Surfing Beach Action",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=85",
    location: "Maldives",
    duration: "2 Days - 1 Night",
    people: "1-9 People",
    originalPrice: 425,
    price: 385,
    discount: 9,
  },
  {
    id: 4,
    slug: "coastal-mosque-by-the-sea",
    title: "Coastal Mosque By The Sea",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=85",
    location: "Thailand",
    duration: "1 Day",
    people: "1-10 People",
    originalPrice: 755,
    price: 685,
    discount: 9,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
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
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

export default function PopularPackages() {
  return (
    <section className="w-full overflow-hidden bg-white py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-5">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-12 text-center"
        >
          <p className="font-serif text-[23px] italic text-[#ff4829]">
            Popular Packages
          </p>

          <h2 className="mx-auto mt-2 max-w-[750px] text-[36px] font-semibold leading-[1.08] tracking-[-1.5px] text-[#0b1919] md:text-[48px]">
            Experience our most popular
            <br className="hidden sm:block" />
            travel packages
          </h2>
        </motion.div>

        {/* PACKAGE GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {packages.map((item) => (
            <motion.article
              key={item.id}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group overflow-hidden rounded-[17px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_12px_35px_rgba(0,0,0,0.10)]"
            >
              {/* IMAGE */}
              <Link
                href={`/tours/${item.slug}`}
                aria-label={`View ${item.title}`}
                className="relative block h-[232px] overflow-hidden"
              >
                <motion.div
                  className="relative h-full w-full"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </motion.div>

                {/* DISCOUNT */}
                <span className="absolute left-4 top-4 rounded-full bg-[#ff4829] px-4 py-[7px] text-[12px] font-semibold text-white">
                  -{item.discount}% OFF
                </span>
              </Link>

              {/* CONTENT */}
              <div className="px-6 pb-6 pt-4">

                {/* TITLE */}
                <Link href={`/tours/${item.slug}`}>
                  <h3 className="min-h-[58px] text-[20px] font-medium leading-[1.35] text-[#101b1b] transition-colors duration-300 group-hover:text-[#ff4829]">
                    {item.title}
                  </h3>
                </Link>

                {/* LOCATION */}
                <div className="mt-3 flex items-center gap-2 text-[14px] text-[#777084]">
                  <MapPin
                    size={17}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#ff4829]"
                  />
                  <span>{item.location}</span>
                </div>

                {/* DETAILS */}
                <div className="mt-3 flex flex-wrap items-center gap-3 text-[13px] text-[#777084]">

                  <div className="flex items-center gap-1.5 whitespace-nowrap">
                    <CircleCheck
                      size={17}
                      strokeWidth={1.7}
                      className="shrink-0 text-[#ff4829]"
                    />
                    {item.duration}
                  </div>

                  <div className="h-5 w-px bg-gray-200" />

                  <div className="flex items-center gap-1.5 whitespace-nowrap">
                    <Users
                      size={18}
                      strokeWidth={1.7}
                      className="shrink-0 text-[#ff4829]"
                    />
                    {item.people}
                  </div>
                </div>

                {/* PRICE */}
                <div className="mt-5 flex items-end justify-between gap-2 border-t border-gray-200 pt-4">

                  <div>
                    <p className="text-[14px] text-[#777084]">
                      From{" "}
                      <span className="line-through">
                        ${item.originalPrice}
                      </span>
                    </p>

                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="text-[28px] font-semibold leading-none text-[#ff4829]">
                        ${item.price}
                      </span>

                      <span className="text-[13px] text-[#777084]">
                        /person
                      </span>
                    </div>
                  </div>

                  {/* BOOK BUTTON */}
                  <Link
                    href={`/booking?tour=${item.slug}`}
                    className="mb-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border border-[#ff4829]/30 px-4 py-2 text-[13px] font-medium text-[#ff4829] transition-all duration-300 hover:border-[#ff4829] hover:bg-[#ff4829] hover:text-white"
                  >
                    Book Tour
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>

                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* VIEW ALL PACKAGES */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 rounded-full bg-[#ff4829] px-7 py-3.5 text-[14px] font-semibold text-white transition-all duration-300 hover:bg-[#e83c20] hover:shadow-lg"
          >
            Explore All Packages
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
