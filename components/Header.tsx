
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Manrope } from "next/font/google";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";

const manrope = Manrope({ subsets: ["latin"] });

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

const ease: [number, number, number, number] = [0.2, 0.8, 0.2, 1];

export default function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 10));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const current = hovered ?? pathname;

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        layoutRoot
        className={`${manrope.className} sticky top-0 z-50 text-[#e8f1fb] transition-all duration-300 ${
          scrolled
            ? "bg-[#080d16]/80 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-[14px]"
            : "bg-[#080d16]"
        }`}
      >
        <div
          className={`mx-auto flex max-w-350 items-center justify-between px-5 py-2 transition-[height] duration-300 sm:px-18 ${
            scrolled ? "h-13.5" : "h-16"
          }`}
        >
          {/* Logo + Brand Name */}
          <Link
            href="/"
            aria-label="Presign Technologies, home"
            className="group flex shrink-0 items-center gap-2.5"
          >
            <motion.div
             initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.35,
                ease,
              }}>
            <Image
              src="/presign-logo.webp"
              alt="Presign logo"
              width={62}
              height={62}
              priority
              className="h-10 w-10 object-contain transition-all duration-300 group-hover:-translate-y-px group-hover:drop-shadow-[0_0_9px_rgba(0,140,255,0.45)] sm:h-10 sm:w-10"
            />
            </motion.div>

            <motion.span
              className="text-[15px] font-bold leading-5.25 tracking-tight text-white"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.35,
                ease,
              }}
            >
              Presign
              <br />
              Technologies
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden sm:block"
            onMouseLeave={() => setHovered(null)}
          >
            <ul className="flex gap-2">
              {links.map(({ href, label }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.45 + i * 0.09,
                    ease,
                  }}
                >
                  <Link
                    href={href}
                    aria-current={
                      pathname === href ? "page" : undefined
                    }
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
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.25 sm:hidden"
          >
            <motion.span
              className="h-0.5 w-5.5 bg-current"
              animate={
                open
                  ? { rotate: 45, y: 7 }
                  : { rotate: 0, y: 0 }
              }
            />

            <motion.span
              className="h-0.5 w-5.5 bg-current"
              animate={{ opacity: open ? 0 : 1 }}
            />

            <motion.span
              className="h-0.5 w-5.5 bg-current"
              animate={
                open
                  ? { rotate: -45, y: -7 }
                  : { rotate: 0, y: 0 }
              }
            />
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {open && (
            <motion.nav
              className="absolute inset-x-0 top-full bg-[#080d16] px-5 pb-4 pt-2 shadow-lg sm:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <ul>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={
                        pathname === href ? "page" : undefined
                      }
                      className={`block py-2 transition-colors ${
                        pathname === href
                          ? "text-[#27a8ff]"
                          : "text-[#dfe6ef] hover:text-white"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Light Sweep on Bottom Edge */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden motion-reduce:hidden">
          <motion.div
            className="h-full w-1/3 bg-linear-to-r from-transparent via-[#0a8cff] to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "300%" }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              repeatDelay: 2.4,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.header>
    </MotionConfig>
  );
}
