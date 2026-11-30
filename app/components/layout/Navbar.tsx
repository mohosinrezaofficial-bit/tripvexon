
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  UserRound,
  Search,
  Menu,
  X,
  Luggage,
} from "lucide-react";

const navigation = [
  {
    name: "Home",
    href: "/",
    children: [
      { name: "Home One", href: "/" },
      { name: "Home Two", href: "/home-two" },
    ],
  },
  {
    name: "Destination",
    href: "/destination",
    children: [
      { name: "Australia", href: "/destination/australia" },
      { name: "Canada", href: "/destination/canada" },
      { name: "Greece", href: "/destination/greece" },
      { name: "Indonesia", href: "/destination/indonesia" },
      { name: "Los Angeles", href: "/destination/los-angeles" },
      { name: "Maldives", href: "/destination/maldives" },
      { name: "Switzerland", href: "/destination/switzerland" },
      { name: "Thailand", href: "/destination/thailand" },
      { name: "Turkey", href: "/destination/turkey" },
    ],
  },
  {
    name: "Tour Listing",
    href: "/tours",
    children: [
      { name: "Tour Listing", href: "/tours" },
      { name: "Tour Details", href: "/tours/details" },
    ],
  },
  {
    name: "Blog",
    href: "/blog",
    children: [
      { name: "Blog Grid", href: "/blog" },
      { name: "Blog Details", href: "/blog/details" },
    ],
  },
  {
    name: "Pages",
    href: "/pages",
    children: [
      { name: "About Us", href: "/about" },
      { name: "Contact Us", href: "/contact" },
      { name: "FAQ", href: "/faq" },
    ],
  },
];

export default function HeroNavbar() {
  const pathname = usePathname();

  const isHomePage = pathname === "/";
  const [hasScrolled, setHasScrolled] = useState(false);

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Homepage: transparent initially, sticky after scrolling.
  // Other pages: sticky from the beginning.
  const isSticky = !isHomePage || hasScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 70);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  // Reset mobile menu after route change.
  useEffect(() => {
    setMobileOpen(false);
    setMobileDropdown(null);
    setActiveDropdown(null);
  }, [pathname]);

  // Prevent background scrolling when mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileDropdown(null);
  };

  return (
    <>
      {/* MAIN HEADER */}
      <header className="fixed inset-x-0 top-0 z-[100]">

        {/* TOPBAR */}
        <div
          className={`overflow-hidden transition-[height,opacity,transform] duration-500 ease-in-out ${
            isSticky
              ? "h-0 -translate-y-3 opacity-0"
              : "h-[53px] translate-y-0 opacity-100"
          }`}
        >
          <div className="mx-auto flex h-[53px] max-w-[1600px] items-center justify-between px-5 text-white lg:px-0">

            {/* LEFT */}
            <div className="flex items-center gap-5 text-[14px] font-medium">
              <a
                href="tel:+0012345688"
                className="transition-colors hover:text-[#ff4525]"
              >
                +00(123)45688
              </a>

              <span className="h-[25px] w-px bg-white/25" />

              <a
                href="mailto:turie@gmail.com"
                className="transition-colors hover:text-[#ff4525]"
              >
                turie@gmail.com
              </a>
            </div>

            {/* CENTER OFFER */}
            <p className="hidden text-[14px] font-semibold md:block">
              50% Special Offers On all world Tours
            </p>

            {/* RIGHT */}
            <button className="flex items-center gap-1.5 text-[14px] font-semibold transition-colors hover:text-[#ff4525]">
              English
              <ChevronDown size={15} />
            </button>
          </div>
        </div>

        {/* NAVIGATION WRAPPER */}
        <div
          className={`transition-[background-color,border-radius,box-shadow] duration-500 ease-in-out ${
            isSticky
              ? "w-full rounded-none bg-[#efedeb] shadow-[0_2px_15px_rgba(0,0,0,0.05)]"
              : "mx-auto max-w-[1600px] rounded-full bg-white shadow-none"
          }`}
        >
          <div
            className={`relative mx-auto flex items-center justify-between transition-[height,padding] duration-500 ease-in-out ${
              isSticky
                ? "h-[68px] max-w-[1520px] px-5 lg:px-0"
                : "h-[70px] px-7"
            }`}
          >

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden items-center gap-[30px] lg:flex">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-1.5 whitespace-nowrap text-[15px] font-medium text-[#111c20] transition-colors hover:text-[#ff4525]"
                  >
                    {item.name}

                    <ChevronDown
                      size={15}
                      strokeWidth={1.7}
                      className={`transition-transform duration-300 ${
                        activeDropdown === item.name ? "rotate-180" : ""
                      }`}
                    />
                  </Link>

                  {/* DROPDOWN */}
                  <div
                    className={`absolute left-0 top-full z-50 min-w-[210px] pt-4 transition-[opacity,transform,visibility] duration-200 ${
                      activeDropdown === item.name
                        ? "visible translate-y-0 opacity-100"
                        : "invisible translate-y-2 opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          onClick={() => setActiveDropdown(null)}
                          className="block px-5 py-3 text-[14px] font-medium text-[#172126] transition-all duration-200 hover:bg-[#fff3ef] hover:pl-7 hover:text-[#ff4525]"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </nav>

            {/* LOGO */}
            <Link
              href="/"
              aria-label="Turie Home"
              className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5 text-[#101010]"
            >
              <Luggage
                size={27}
                strokeWidth={2.2}
                className="text-[#ff4525]"
              />

              <span className="text-[27px] font-bold tracking-[-1.5px]">
                Turie
              </span>

              <span className="-ml-1 -mt-3 text-[14px] font-bold">
                ✈
              </span>
            </Link>

            {/* DESKTOP ACTIONS */}
            <div className="hidden items-center gap-5 lg:flex">

              <Link
                href="/login"
                aria-label="Login"
                className="flex h-[26px] w-[26px] items-center justify-center rounded-full border border-[#172126] text-[#172126] transition-colors hover:border-[#ff4525] hover:text-[#ff4525]"
              >
                <UserRound size={17} strokeWidth={1.5} />
              </Link>

              <Link
                href="/tours"
                className="flex h-[43px] items-center justify-center rounded-full bg-[#ff4525] px-[26px] text-[15px] font-medium text-white transition-colors duration-300 hover:bg-[#172126]"
              >
                Book a Tour
              </Link>

              <span className="h-[33px] w-px bg-[#d1d1d1]" />

              <Link
                href="/search"
                className="flex items-center gap-2 text-[13px] font-medium text-[#525252] transition-colors hover:text-[#ff4525]"
              >
                <Search size={16} strokeWidth={1.5} />
                Search For
              </Link>
            </div>

            {/* MOBILE BUTTON */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              className="ml-auto flex h-10 w-10 items-center justify-center rounded-full text-[#172126] lg:hidden"
            >
              {mobileOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE OVERLAY */}
      <div
        onClick={closeMobileMenu}
        className={`fixed inset-0 z-[110] bg-black/40 transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* MOBILE SIDEBAR */}
      <aside
        className={`fixed right-0 top-0 z-[120] h-dvh w-[85%] max-w-[380px] overflow-y-auto bg-white px-6 pb-10 pt-24 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col">
          {navigation.map((item) => (
            <div key={item.name} className="border-b border-gray-100">

              <div className="flex items-center justify-between py-4">
                <Link
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="text-[16px] font-semibold text-[#172126]"
                >
                  {item.name}
                </Link>

                <button
                  onClick={() =>
                    setMobileDropdown(
                      mobileDropdown === item.name ? null : item.name
                    )
                  }
                  aria-label={`Toggle ${item.name} submenu`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100"
                >
                  <ChevronDown
                    size={17}
                    className={`transition-transform duration-300 ${
                      mobileDropdown === item.name ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              <div
                className={`grid transition-all duration-300 ${
                  mobileDropdown === item.name
                    ? "grid-rows-[1fr] pb-3 opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  {item.children.map((child) => (
                    <Link
                      key={child.name}
                      href={child.href}
                      onClick={closeMobileMenu}
                      className="block py-2 pl-4 text-[14px] text-gray-600 transition-colors hover:text-[#ff4525]"
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* MOBILE ACTIONS */}
          <div className="mt-7 flex flex-col gap-4">
            <Link
              href="/login"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 text-[15px] font-medium text-[#172126]"
            >
              <UserRound size={19} />
              Login / Register
            </Link>

            <Link
              href="/tours"
              onClick={closeMobileMenu}
              className="flex h-[48px] items-center justify-center rounded-full bg-[#ff4525] text-[15px] font-semibold text-white transition-colors hover:bg-[#172126]"
            >
              Book a Tour
            </Link>

            <Link
              href="/search"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 text-[14px] text-gray-600"
            >
              <Search size={18} />
              Search For
            </Link>
          </div> 
        </div>
      </aside>
    </>
  );
}
