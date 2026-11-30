
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Career", href: "/career" },
      { label: "Blog", href: "/blog" },
      { label: "Partner", href: "/partner" },
    ],
  },
  {
    title: "Useful Links",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Register", href: "/register" },
      { label: "Stories", href: "/stories" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Tour Packages", href: "/tours" },
      { label: "Travel Guides & Tips", href: "/guides" },
      { label: "Local Experiences", href: "/experiences" },
      { label: "Travel Insurance", href: "/insurance" },
    ],
  },
];

const bottomLinks = [
  { label: "Terms of USA", href: "/terms" },
  { label: "Privacy and cookies", href: "/privacy-policy" },
  { label: "How the site works", href: "/how-it-works" },
];

function FooterLogo() {
  return (
    <Link href="/" className="mb-6 inline-flex items-center gap-1">
      <svg
        className="h-8 w-8"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="8"
          y="13"
          width="23"
          height="20"
          rx="4"
          fill="#ff4829"
        />
        <path
          d="M15 13V9H25V13"
          stroke="#252525"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M7 17L4 30L9 32"
          stroke="#252525"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M30 17L35 29L30 32"
          stroke="#252525"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M12 17V29M27 17V29"
          stroke="white"
          strokeWidth="1.2"
        />
      </svg>

      <span className="text-[27px] font-bold tracking-[-1.5px] text-[#151515]">
        Turie<sup className="text-[11px]">✈</sup>
      </span>
    </Link>
  );
}

function SocialLinks() {
  return (
    <div className="flex items-center gap-4 text-[#56546b]">
      {/* FACEBOOK */}
      <Link
        href="https://facebook.com"
        aria-label="Facebook"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-[#ff4829]"
      >
        <svg
          className="h-[18px] w-[18px]"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
        </svg>
      </Link>

      {/* X / TWITTER */}
      <Link
        href="https://x.com"
        aria-label="X"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-[#ff4829]"
      >
        <svg
          className="h-[18px] w-[18px]"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
        </svg>
      </Link>

      {/* INSTAGRAM */}
      <Link
        href="https://instagram.com"
        aria-label="Instagram"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-[#ff4829]"
      >
        <svg
          className="h-[18px] w-[18px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="1"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </Link>

      {/* DRIBBBLE */}
      <Link
        href="https://dribbble.com"
        aria-label="Dribbble"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-[#ff4829]"
      >
        <svg
          className="h-[18px] w-[18px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M7 4.5c4 4 7 9 9 15M3.5 9.5c5 0 11-2 14-5M5 18c3-5 9-7 15-6" />
        </svg>
      </Link>
    </div>
  );
}

function PaymentMethods() {
  return (
    <div>
      <h4 className="mb-3 text-[14px] font-semibold text-[#172326]">
        Payment Channels :
      </h4>

      <div className="flex flex-wrap items-center gap-2">
        {/* VISA */}
        <div className="flex h-[42px] w-[73px] items-center justify-center rounded-lg border border-[#ededed] bg-[#f8f9fa] shadow-sm">
          <span className="text-[23px] font-black italic tracking-[-1.5px] text-[#19348d]">
            VISA
          </span>
        </div>

        {/* DINERS CLUB */}
        <div className="flex h-[42px] w-[61px] items-center justify-center rounded-lg border border-[#ededed] bg-[#f8f9fa] shadow-sm">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#168bd1] text-[15px] font-bold text-[#168bd1]">
            D
          </span>
        </div>

        {/* DISCOVER */}
        <div className="relative flex h-[42px] w-[62px] items-center justify-center overflow-hidden rounded-lg border border-[#ededed] bg-[#f8f9fa] shadow-sm">
          <span className="text-[9px] font-black tracking-[-0.5px] text-black">
            DISC<span className="text-[#ff4829]">O</span>VER
          </span>

          <div className="absolute bottom-0 right-0 h-0 w-0 border-b-[10px] border-l-[40px] border-b-[#ff4829] border-l-transparent" />
        </div>

        {/* MASTERCARD */}
        <div className="flex h-[42px] w-[61px] items-center justify-center rounded-lg border border-[#ededed] bg-[#f8f9fa] shadow-sm">
          <div className="flex -space-x-2">
            <span className="h-[19px] w-[19px] rounded-full bg-[#eb001b]" />
            <span className="h-[19px] w-[19px] rounded-full bg-[#f79e1b]" />
          </div>
        </div>

        {/* GOOGLE PAY */}
        <div className="flex h-[42px] w-[61px] items-center justify-center gap-0.5 rounded-lg border border-[#ededed] bg-[#f8f9fa] shadow-sm">
          <span className="text-[16px] font-bold text-[#4285f4]">G</span>
          <span className="text-[12px] font-medium text-[#454545]">
            Pay
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-[#fff4ef]">
      <div className="mx-auto max-w-[1630px] px-5 pt-20 lg:px-0">

        {/* TOP FOOTER */}
        <div className="grid grid-cols-1 gap-12 pb-20 sm:grid-cols-2 lg:grid-cols-[1.8fr_0.8fr_1fr_1fr_1.05fr] lg:gap-10">

          {/* BRAND COLUMN */}
          <div className="max-w-[370px]">
            <FooterLogo />

            <p className="mb-5 text-[15px] leading-[25px] text-[#696579]">
              This service has taken my business to a
              whole new level. The design and functionality
              are both outstanding and user friendly.
            </p>

            <SocialLinks />
          </div>

          {/* FOOTER LINKS */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-5 text-[16px] font-semibold text-[#172326]">
                {group.title}
              </h3>

              <ul className="space-y-4 text-[15px] text-[#44494a]">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition hover:text-[#ff4829]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CONTACT COLUMN */}
          <div>
            <h3 className="mb-5 text-[16px] font-semibold text-[#172326]">
              Contact
            </h3>

            <address className="mb-5 text-[17px] font-medium not-italic leading-[26px] text-[#172326]">
              4140 Parker Rd. Allentown
              <br />
              New Mexico 31134
            </address>

            <p className="mb-2 text-[15px] text-[#44494a]">
              Supporter :
            </p>

            <Link
              href="tel:+17045550127"
              className="text-[18px] font-medium text-[#ff4829] transition hover:text-[#df351c]"
            >
              +(704) 555-0127
            </Link>
          </div>
        </div>

        {/* NEWSLETTER & PAYMENT CARD */}
        <div className="rounded-[32px] bg-white px-7 py-10 md:px-12">

          {/* NEWSLETTER TOP */}
          <div className="grid grid-cols-1 gap-10 pb-10 md:grid-cols-2 md:items-start">

            {/* TESTIMONIAL */}
            <div className="max-w-[370px]">
              <p className="text-[15px] leading-[26px] text-[#59566d]">
                This service has taken my business to a
                whole new level. The design and functionality
                are both outstanding and user friendly.
              </p>
            </div>

            {/* NEWSLETTER FORM */}
            <div className="w-full max-w-[505px] md:ml-auto">
              <h3 className="mb-7 text-[19px] font-semibold text-[#172326]">
                Your Newsletter
              </h3>

              <form
                action="#"
                method="POST"
                className="flex h-[60px] items-center rounded-full bg-[#f6f7f7] p-[8px]"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  required
                  className="h-full min-w-0 flex-1 bg-transparent px-6 text-[13px] text-[#172326] outline-none placeholder:text-[#777184]"
                />

                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full bg-[#ff4829] text-white transition hover:bg-[#e63a20]"
                >
                  <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>

          {/* DIVIDER */}
          <div className="h-px w-full bg-[#e7e7e7]" />

          {/* BOTTOM CARD */}
          <div className="flex flex-col gap-8 pt-8 lg:flex-row lg:items-end lg:justify-between">

            <PaymentMethods />

            {/* BOTTOM LINKS */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-[15px] text-[#172326]">
              {bottomLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="transition hover:text-[#ff4829]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="flex min-h-[72px] items-center justify-center text-center">
          <p className="text-[15px] text-[#696579]">
            2026{" "}
            <Link
              href="/"
              className="font-medium text-[#ff4829] hover:underline"
            >
              Turie
            </Link>{" "}
            © All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
