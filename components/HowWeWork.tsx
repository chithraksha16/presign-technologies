"use client";

import { motion } from "framer-motion";
import type { SVGProps } from "react";

const NAVY = "#0f172a";
const ORANGE = "#f97316";

const svgBase = {
  viewBox: "0 0 48 48",
  fill: "none",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/* ---------- Icons ---------- */

function UnderstandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...svgBase} {...props} aria-hidden>
      <rect x="10" y="6" width="22" height="34" rx="3" stroke={NAVY} />
      <path d="M16 15h10M16 21h10M16 27h6" stroke={NAVY} />
      <circle cx="32" cy="32" r="6" fill="white" stroke={ORANGE} />
      <path d="M36.5 36.5 42 42" stroke={ORANGE} />
    </svg>
  );
}

function EngineerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...svgBase} {...props} aria-hidden>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <rect
          key={deg}
          x="21.5"
          y="4"
          width="5"
          height="9"
          rx="1"
          stroke={NAVY}
          transform={`rotate(${deg} 24 24)`}
        />
      ))}
      <circle cx="24" cy="24" r="12" fill="white" stroke={NAVY} />
      <circle cx="24" cy="24" r="4.5" stroke={ORANGE} />
    </svg>
  );
}

function ManufactureIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...svgBase} {...props} aria-hidden>
      <path d="M6 40V22l11 6v-6l11 6V8h10v32z" stroke={NAVY} />
      <rect x="9" y="33" width="3.5" height="3" rx="0.5" stroke={ORANGE} strokeWidth={1.5} />
      <rect x="16" y="33" width="3.5" height="3" rx="0.5" stroke={ORANGE} strokeWidth={1.5} />
      <rect x="23" y="33" width="3.5" height="3" rx="0.5" stroke={ORANGE} strokeWidth={1.5} />
    </svg>
  );
}

function DeliverIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...svgBase} {...props} aria-hidden>
      <path d="M22 5 38 13v16L22 37 6 29V13z" stroke={NAVY} />
      <path d="M6 13l16 8 16-8M22 21v16" stroke={NAVY} />
      <circle cx="37" cy="36" r="8" fill="white" stroke={ORANGE} />
      <path d="m33 36 3 3 5-6" stroke={ORANGE} />
    </svg>
  );
}

/* ---------- Content ---------- */

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding your requirement, application and expected outcome.",
    Icon: UnderstandIcon,
  },
  {
    number: "02",
    title: "Engineer",
    description:
      "The requirement is evaluated from a practical engineering and manufacturing perspective.",
    Icon: EngineerIcon,
  },
  {
    number: "03",
    title: "Manufacture",
    description:
      "Components and assemblies are produced using the appropriate fabrication and manufacturing processes.",
    Icon: ManufactureIcon,
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "The finished solution is prepared to meet the agreed requirements.",
    Icon: DeliverIcon,
  },
];

/* ---------- Section ---------- */

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative w-full overflow-hidden bg-white py-20 sm:py-28 lg:py-32"
    >
      {/* faint grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-4">
            <span className="h-0.5 w-10 bg-orange-500 sm:w-12" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500 sm:text-sm">
              How We Work
            </p>
          </div>

          <h2 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            From Requirement to
            <span className="block text-slate-400">Manufacturing.</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="mt-14 sm:mt-16 lg:mt-20">
          <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* mobile: vertical line */}
            <div
              aria-hidden
              className="absolute bottom-10 left-[22px] top-10 w-px bg-neutral-200 sm:hidden"
            />
            {/* desktop: horizontal line through the number circles */}
            <div
              aria-hidden
              className="absolute left-[calc(12.5%-9px)] right-[calc(12.5%-9px)] top-7 hidden h-px bg-neutral-200 lg:block"
            />

            {steps.map(({ number, title, description, Icon }, i) => (
              <motion.li
                key={number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
                className="group relative flex pl-16 sm:pl-0 sm:pt-7"
              >
                {/* number circle */}
                <div className="absolute left-0 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-sm font-semibold text-slate-900 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.2)] transition-colors duration-300 group-hover:border-orange-400 group-hover:text-orange-600 sm:left-1/2 sm:top-0 sm:h-14 sm:w-14 sm:-translate-x-1/2 sm:text-base">
                  {number}
                </div>

                {/* card */}
                <div className="flex w-full flex-col rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-[0_10px_30px_-14px_rgba(15,23,42,0.15)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_-16px_rgba(15,23,42,0.22)] sm:px-6 sm:pb-8 sm:pt-11 lg:px-7">
                  <Icon className="h-11 w-11 sm:h-12 sm:w-12" />
                  <h3 className="mt-5 text-xl font-semibold text-slate-900 sm:text-[22px]">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-7 text-slate-500">
                    {description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}