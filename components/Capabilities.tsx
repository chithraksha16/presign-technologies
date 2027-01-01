"use client";

import { DM_Sans, Manrope } from "next/font/google";
import { motion, MotionConfig, type Variants } from "framer-motion";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["500", "700"] });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "600"] });

const CAPABILITIES = [
  { name: "Laser cutting & Bending", inHouse: true },
  { name: "CO₂ Welding", inHouse: true },
  { name: "Bench Drilling", inHouse: true },
  { name: "VMC Machining", inHouse: false },
  { name: "CNC Turning", inHouse: false },
];

const ease = [0.16, 1, 0.3, 1] as const;
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};
const line: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1, ease } },
};

export default function Capabilities() {
  return (
    <MotionConfig reducedMotion="user">
      <section className={`${manrope.className} bg-white px-6 py-24 text-[#14161A]`}>
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div variants={group} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <motion.p variants={rise} className="flex items-center gap-3 text-sm uppercase tracking-widest text-[#1778d6]">
              <span className="h-px w-8 bg-current" />
              Engineering & Manufacturing
            </motion.p>
            <motion.h2 variants={rise} className={`${dmSans.className} mt-4 text-3xl font-bold leading-tight tracking-tight md:text-5xl`}>
              Engineering knowledge, <br className="hidden sm:block" />
              Practical manufacturing.
            </motion.h2>
            <motion.p variants={rise} className="mt-7 text-lg leading-relaxed text-neutral-700">
              Presign Technologies combines experienced engineering personnel with trained fitters
              and machine operators to support fabrication and manufacturing requirements.
            </motion.p>
            <motion.p variants={rise} className="mt-6 text-lg leading-relaxed text-neutral-700">
              The company operates with laser cutting and bending capabilities, CO₂ welding and
              bench drilling, while also working with business partners for VMC and CNC turning
              machine support.
            </motion.p>
          </motion.div>

          <motion.ul variants={group} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            {CAPABILITIES.map((c, i) => (
              <motion.li key={c.name} variants={rise} className="group relative">
                <div className="relative flex items-center gap-4 overflow-hidden rounded-xl px-4 py-6">
                  <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-[#14161A] transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="relative w-7 text-sm text-[#1778d6] transition-colors group-hover:text-[#4aa8ff]">0{i + 1}</span>
                  <span className={`${dmSans.className} relative flex-1 text-lg font-medium transition duration-500 group-hover:translate-x-2 group-hover:text-white`}>
                    {c.name}
                  </span>
                  <span className={`relative flex shrink-0 items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${c.inHouse ? "bg-blue-50 text-[#0759a8]" : "bg-neutral-100 text-neutral-600"}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${c.inHouse ? "bg-[#1778d6]" : "bg-neutral-400"}`} />
                    {c.inHouse ? "In-house" : "Partner-supported"}
                  </span>
                </div>
                <motion.div variants={line} className="h-px origin-left bg-blue-100" />
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}