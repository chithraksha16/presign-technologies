
"use client";

import { useState, type FormEvent } from "react";
import { DM_Sans, Manrope } from "next/font/google";
import { motion, MotionConfig } from "framer-motion";
import { LuClock, LuMail, LuMapPin, LuPhone } from "react-icons/lu";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["700"] });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "600"] });

const EMAIL = "presigntechn@gmail.com";
const ADDRESS = "Peenya, Bengaluru, Karnataka 560058";

// Exact Google Maps coordinates
const LATITUDE = 13.012319;
const LONGITUDE = 77.496386;

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${LATITUDE},${LONGITUDE}`;

const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${LATITUDE},${LONGITUDE}&z=17&output=embed`;

const CARDS = [
  { Icon: LuMail, title: "Email", text: EMAIL, href: `mailto:${EMAIL}` },
  {
    Icon: LuPhone,
    title: "Phone",
    text: "+91 86601 00332",
    href: "tel:+918660100332",
  },
  {
    Icon: LuMapPin,
    title: "Location",
    text: ADDRESS,
    href: MAPS_URL,
  },
  {
    Icon: LuClock,
    title: "Working days",
    text: "Monday – Saturday, 9:00 AM – 6:00 PM. Sunday closed.",
  },
];

const FIELDS = [
  { name: "company", label: "Company name", auto: "organization" },
  { name: "name", label: "Your name", auto: "name" },
  { name: "email", label: "Email", type: "email", auto: "email" },
  { name: "phone", label: "Phone", type: "tel", auto: "tel" },
];

const ease = [0.16, 1, 0.3, 1] as const;

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, delay, ease },
});

const input =
  "mt-2 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none transition focus:border-[#1778d6] focus:bg-white focus:ring-4 focus:ring-blue-500/10";

export default function ContactPage() {
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const d = Object.fromEntries(new FormData(e.currentTarget));

    const body = `Company: ${d.company}
Name: ${d.name}
Email: ${d.email}
Phone: ${d.phone}

${d.description}`;

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `Enquiry from ${d.company}`
    )}&body=${encodeURIComponent(body)}`;

    setOpened(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className={`${manrope.className} bg-white text-neutral-700`}>
        <header className="relative overflow-hidden bg-[#090d15] px-6 pb-36 pt-28 text-center text-white">
          <motion.div
            aria-hidden
            animate={{ scale: [1, 1.25, 1], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600 blur-[120px]"
          />

          <motion.div {...reveal()} className="relative">
            <p className="text-sm uppercase tracking-widest text-[#4aa8ff]">
              Contact us
            </p>

            <h1
              className={`${dmSans.className} mt-4 text-4xl tracking-tight md:text-6xl`}
            >
              Let’s build it together.
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-slate-300">
              Share your requirement, drawing details or quantity, and tell us
              what you want to make.
            </p>
          </motion.div>
        </header>

        <section className="relative mx-auto -mt-20 grid max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ Icon, title, text, href }, i) => (
            <motion.div key={title} {...reveal(i * 0.1)}>
              <motion.a
                href={href}
                target={title === "Location" ? "_blank" : undefined}
                rel={title === "Location" ? "noopener noreferrer" : undefined}
                whileHover={{ y: -6 }}
                className="block h-full rounded-2xl border border-neutral-100 bg-white p-6 shadow-xl shadow-slate-900/5"
              >
                <Icon aria-hidden className="text-2xl text-[#1778d6]" />

                <h2 className={`${dmSans.className} mt-4 text-neutral-900`}>
                  {title}
                </h2>

                <p className="mt-2 break-words text-sm leading-relaxed">
                  {text}
                </p>
              </motion.a>
            </motion.div>
          ))}
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-[1.2fr_1fr]">
          <motion.form {...reveal()} onSubmit={handleSubmit}>
            <h2 className={`${dmSans.className} text-3xl text-neutral-900`}>
              Send an enquiry
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {FIELDS.map(({ name, label, type = "text", auto }) => (
                <label key={name} className="text-sm font-semibold">
                  {label}

                  <input
                    name={name}
                    type={type}
                    autoComplete={auto}
                    required
                    className={input}
                  />
                </label>
              ))}

              <label className="text-sm font-semibold sm:col-span-2">
                Description

                <textarea
                  name="description"
                  rows={5}
                  required
                  className={`${input} resize-y`}
                />
              </label>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-7 rounded-lg bg-[#0759a8] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#1473cf]"
            >
              Send enquiry →
            </motion.button>

            <p role="status" className="mt-4 text-sm">
              {opened &&
                `Press send in your email app to finish. If nothing opened, write to ${EMAIL}.`}
            </p>
          </motion.form>

          {/* Exact Peenya location on Google Maps */}
          <motion.div
            {...reveal(0.15)}
            className="min-h-[420px] overflow-hidden rounded-2xl border border-neutral-200"
          >
            <iframe
              title="Presign Technologies exact location in Peenya, Bengaluru"
              src={MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full min-h-[420px] w-full border-0"
            />
          </motion.div>
        </section>
      </main>
    </MotionConfig>
  );
}
