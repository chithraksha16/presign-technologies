"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Manrope } from "next/font/google";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll } from "framer-motion";

const manrope = Manrope({ subsets: ["latin"] });

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

const shapes = [
  "80,97 170,97 126,172",
  "181,97 270,97 141,311 51,311",
  "278,97 355,97 272,239 193,239",
];

const ease: [number, number, number, number] = [0.2, 0.8, 0.2, 1];

export default function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 10));
  useEffect(() => setOpen(false), [pathname]);

  const current = hovered ?? pathname;

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        layoutRoot
        className={`${manrope.className} sticky top-0 z-50 text-[#e8f1fb] transition-all duration-300 ${
          scrolled ? "bg-[#080d16]/80 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-[14px]" : "bg-[#080d16]"
        }`}
      >
        <div
          className={`mx-auto flex max-w-270 items-center justify-between px-5 transition-[height] duration-300 sm:px-18 ${
            scrolled ? "h-13.5" : "h-16"
          }`}
        >
          <Link href="/" aria-label="Presign Technologies, home" className="group flex items-center gap-2">
            <svg
              viewBox="50 96 306 216"
              aria-hidden="true"
              className="h-9 w-12.75 overflow-visible transition duration-300 group-hover:-translate-y-px group-hover:drop-shadow-[0_0_9px_rgba(0,140,255,0.75)]"
            >
              <defs>
                <linearGradient id="presign-g" gradientUnits="userSpaceOnUse" x1="200" y1="97" x2="140" y2="311">
                  <stop offset="0" stopColor="#00a8ff" />
                  <stop offset=".5" stopColor="#0060e8" />
                  <stop offset="1" stopColor="#06207a" />
                </linearGradient>
              </defs>
              {shapes.map((points, i) => (
                <motion.polygon
                  key={points}
                  points={points}
                  fill="url(#presign-g)"
                  initial={{ opacity: 0, x: -40, y: 60 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.12, ease }}
                />
              ))}
            </svg>
            <motion.span
              className="text-[15px] font-bold leading-5.25"
              initial={{ clipPath: "inset(0 100% 0 0)", x: -8 }}
              animate={{ clipPath: "inset(0 0% 0 0)", x: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease }}
            >
              Presign
              <br />
              Technologies
            </motion.span>
          </Link>

          {/* Desktop menu */}
          <nav className="hidden sm:block" onMouseLeave={() => setHovered(null)}>
            <ul className="flex gap-px">
              {links.map(({ href, label }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.45 + i * 0.09, ease }}
                >
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    onMouseEnter={() => setHovered(href)}
                    onFocus={() => setHovered(href)}
                    onBlur={() => setHovered(null)}
                    className="relative block px-2.5 py-2 text-base text-[#dfe6ef] transition-colors hover:text-white"
                  >
                    {label}
                    {current === href && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-2.5 bottom-0 h-0.5 rounded-full bg-linear-to-r from-[#00b2ff] to-[#0057e6] shadow-[0_0_12px_#0a8cff]"
                        transition={{ type: "spring", stiffness: 420, damping: 30 }}
                      />
                    )}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.25 sm:hidden"
          >
            <motion.span className="h-0.5 w-5.5 bg-current" animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} />
            <motion.span className="h-0.5 w-5.5 bg-current" animate={{ opacity: open ? 0 : 1 }} />
            <motion.span className="h-0.5 w-5.5 bg-current" animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} />
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              className="absolute inset-x-0 top-full bg-[#080d16] px-5 pb-4 pt-2 sm:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <ul>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className={`block py-2 ${pathname === href ? "text-[#27a8ff]" : "text-[#dfe6ef]"}`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Light sweep on the bottom edge */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden motion-reduce:hidden">
          <motion.div
            className="h-full w-1/3 bg-linear-to-r from-transparent via-[#0a8cff] to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "300%" }}
            transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
          />
        </div>
      </motion.header>
    </MotionConfig>
  );
}