"use client";

import Image from "next/image";
import Link from "next/link";
import { useState,useEffect, type ReactNode } from "react";
import { DM_Sans, Manrope } from "next/font/google";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { LuMail, LuMapPin, LuPhone } from "react-icons/lu";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["700"] });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500"] });

// Replace "#" with your profile links.
const SOCIALS = [
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "X", href: "#", Icon: FaXTwitter },
  { label: "YouTube", href: "#", Icon: FaYoutube },
];

const EXPLORE = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Contact", "/contact"],
];

const SERVICES = [
  "Sheet Metal components",
  "Laser cutting & Bending",
  "Structural Fabrication",
  "Pharma components",
  "Material handling & equipments",
  "Conveyors",
  "Jigs & fixtures",
].map((name) => [name, "/services"]);

const CONTACT = [
  { Icon: LuMail, text: "info@presigntechnologies.com", href: "mailto:info@presigntechnologies.com" },
  { Icon: LuPhone, text: "+91 98765 43210", href: "tel:+919876543210" },
  { Icon: LuMapPin, text: "Peenya, Bengaluru, Karnataka 560058" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function Heading({ children }: { children: ReactNode }) {
  return <h3 className={`${dmSans.className} mb-5 text-lg text-white`}>{children}</h3>;
}

function LinkColumn({ title, links }: { title: string; links: string[][] }) {
  return (
    <motion.nav variants={fadeUp} aria-label={title}>
      <Heading>{title}</Heading>
      <ul className="space-y-3.5">
        {links.map(([name, href]) => (
          <li key={name}>
            <Link href={href} className="group inline-flex items-center transition-colors hover:text-white">
              <span className="h-px w-0 bg-[#1e90ff] transition-all duration-300 group-hover:mr-2 group-hover:w-4" />
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}

export default function Footer() {
 const [year, setYear] = useState<number | null>(null);

useEffect(() => {
  setYear(new Date().getFullYear());
}, []);

  return (
    <MotionConfig reducedMotion="user">
      <footer className={`${manrope.className} relative overflow-hidden bg-[#090d15] text-sm text-slate-300`}>
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#1e90ff] to-transparent" />
        <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.1 }}
          className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.4fr_1.3fr]"
        >
          <motion.div variants={fadeUp}>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/presign-logo.webp" alt="" width={70} height={50} className="h-12 w-auto" />
              <span className={`${dmSans.className} text-lg leading-tight text-white`}>
                Presign
                <br />
                Technologies
              </span>
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed">
              Presign Technologies delivers engineering and manufacturing solutions across sheet
              metal, fabrication, machine components and customized industrial requirements.
            </p>
            <div className="mt-7 flex gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ y: -4 }}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white transition-colors hover:border-[#1e90ff] hover:bg-[#1e90ff]"
                >
                  <Icon aria-hidden />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <LinkColumn title="Explore" links={EXPLORE} />
          <LinkColumn title="Services" links={SERVICES} />

          <motion.div variants={fadeUp}>
            <Heading>Contact</Heading>
            <ul className="space-y-4">
              {CONTACT.map(({ Icon, text, href }) => (
                <li key={text} className="flex gap-3">
                  <Icon aria-hidden className="mt-0.5 shrink-0 text-base text-[#1e90ff]" />
                  {href ? (
                    <a href={href} className="break-all transition-colors hover:text-white">{text}</a>
                  ) : (
                    <address className="not-italic">{text}</address>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <div className="relative mx-auto max-w-7xl border-t border-white/10 px-6 py-8 text-center text-xs text-slate-500">
          © {year ?? "2026"} Presign Technologies. Engineered for precision. Built for performance.
        </div>
      </footer>
    </MotionConfig>
  );
}