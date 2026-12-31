"use client";

import Faq from "@/components/Faq";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/* =========================================================
   PRESIGN TECHNOLOGIES — ABOUT PAGE
   Visual language matched to the Home page:
   - Compact typography
   - Industrial / premium
   - Dark charcoal + white
   - Restrained orange accent
   - Thin borders
   - Technical details
   - Responsive
========================================================= */

const COLORS = {
  dark: "#121416",
  darkSoft: "#181A1D",
  white: "#F7F7F5",
  text: "#24272A",
  muted: "#777B80",
  line: "#D9D9D5",
  darkLine: "#292C30",
  accent: "#F26A1B",
};

/* =========================================================
   REVEAL ANIMATION
========================================================= */

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        margin: "-80px",
      }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================
   EYEBROW
========================================================= */

function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={`mb-5 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] sm:text-[10px] ${
        light ? "text-white/50" : "text-[#777B80]"
      }`}
    >
      <span
        className={`h-px w-6 ${
          light ? "bg-[#F26A1B]" : "bg-[#F26A1B]"
        }`}
      />

      <span>{children}</span>
    </div>
  );
}

/* =========================================================
   SMALL TECHNICAL LABEL
========================================================= */

function Meta({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <span
      className={`font-mono text-[8px] uppercase tracking-[0.16em] ${
        light ? "text-white/30" : "text-[#8A8E92]"
      }`}
    >
      {children}
    </span>
  );
}

/* =========================================================
   CORE VALUE ICONS
========================================================= */

const iconProps = {
  className: "h-5 w-5",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 32 32",
  "aria-hidden": true,
};

const values = [
  {
    number: "01",
    title: "Quality",
    text: "We focus on delivering work that meets the requirements of the application.",
    icon: (
      <svg {...iconProps}>
        <circle cx="16" cy="13" r="8" />
        <path d="m12.5 13 2.5 2.5 4.5-5" />
        <path d="m11 20-2 8 7-3.5 7 3.5-2-8" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Safety",
    text: "We treat safety as an essential part of responsible manufacturing.",
    icon: (
      <svg {...iconProps}>
        <path d="M16 3 6 7v8c0 6.5 4.2 11.2 10 14 5.8-2.8 10-7.5 10-14V7L16 3Z" />
        <path d="m11.5 16 3.5 3.5 6-7" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Teamwork",
    text: "We believe strong results come from people working together.",
    icon: (
      <svg {...iconProps}>
        <circle cx="11" cy="11" r="3.5" />
        <circle cx="22" cy="12" r="3" />
        <path d="M4 25c0-4.4 3.1-7.5 7-7.5s7 3.1 7 7.5" />
        <path d="M19.5 18.2c.8-.4 1.6-.6 2.5-.6 3.3 0 6 2.6 6 6.4" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Reliability",
    text: "We aim to be a dependable manufacturing partner for our customers.",
    icon: (
      <svg {...iconProps}>
        <circle cx="16" cy="16" r="4" />
        <path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M25.2 6.8l-2.8 2.8M9.6 22.4l-2.8 2.8" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Trust",
    text: "We value long-term relationships built through reliable work.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 16.5 10 11l5 3 5-3 8 6.5" />
        <path d="m4 16.5 8 8c1.3 1.3 3.3 1.3 4.6 0l1.4-1.4" />
        <path d="m20 20 3.5 3.5M17 23l2.5 2.5" />
      </svg>
    ),
  },
];

/* =========================================================
   ABOUT PAGE
========================================================= */

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#F7F7F5] text-[#24272A]">
      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#121416] text-white">
        {/* Technical grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)
            `,
            backgroundSize: "55px 55px",
          }}
        />

        {/* Right technical line */}
        <div className="pointer-events-none absolute right-[10%] top-0 hidden h-full w-px bg-white/[0.06] lg:block" />

        {/* Orange glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-[#F26A1B]/[0.07] blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1180px] px-5 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:px-10 lg:pb-20 lg:pt-40">
          {/* Top */}
          <Reveal>
            <div className="flex items-center justify-between">
              <Eyebrow light>About Presign</Eyebrow>

              <Meta light>01 / ABOUT</Meta>
            </div>
          </Reveal>

          {/* Heading */}
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-8">
              <h1 className="max-w-4xl text-[clamp(2.6rem,5vw,4.7rem)] font-medium leading-[0.98] tracking-[-0.045em]">
                Engineering Built Around
                <span className="block text-white/45">
                  Real-World Requirements.
                </span>
              </h1>
            </Reveal>

            <Reveal className="lg:col-span-4 lg:flex lg:items-end" delay={0.1}>
              <div className="border-l border-[#F26A1B] pl-5 lg:mb-1">
                <p className="max-w-sm text-[11px] leading-[1.8] text-white/55 sm:text-xs">
                  Presign Technologies provides engineering and manufacturing
                  solutions across sheet metal, machine components, structural
                  fabrication and customized industrial applications.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Bottom metadata */}
          <Reveal className="mt-20" delay={0.15}>
            <div className="flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <Meta light>Engineering</Meta>
                <Meta light>Fabrication</Meta>
                <Meta light>Machining</Meta>
                <Meta light>Industrial Solutions</Meta>
              </div>

              <Meta light>Presign Technologies</Meta>
            </div>
          </Reveal>
        </div>

        {/* Accent line */}
        <div className="h-0.5 w-full bg-linear-to-r from-[#F26A1B] via-[#F26A1B]/60 to-transparent" />
      </section>

      {/* =====================================================
          ABOUT COMPANY
      ====================================================== */}

      <section className="bg-[#F7F7F5]">
        <div className="mx-auto max-w-295 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
            {/* Left */}
            <Reveal className="lg:col-span-4">
              <Eyebrow>Who We Are</Eyebrow>

              <h2 className="max-w-sm text-[clamp(1.9rem,3vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                Practical Engineering for Industrial Requirements.
              </h2>

              <div className="mt-8 hidden lg:block">
                <Meta>02 / COMPANY</Meta>
              </div>
            </Reveal>

            {/* Right */}
            <Reveal className="lg:col-span-8" delay={0.08}>
              <div className="border-t border-[#D9D9D5]">
                {/* Main statement */}
                <div className="py-7 sm:py-8">
                  <p className="max-w-3xl text-[17px] font-medium leading-[1.55] tracking-[-0.015em] text-[#24272A] sm:text-[20px]">
                    Presign Technologies is engaged in the design and
                    manufacture of sheet metal components, machine components
                    and structural fabrication.
                  </p>
                </div>

                {/* Details */}
                <div className="grid border-t border-[#D9D9D5] sm:grid-cols-2">
                  <div className="border-b border-[#D9D9D5] py-7 sm:border-b-0 sm:border-r sm:pr-8">
                    <Meta>Capabilities</Meta>

                    <p className="mt-4 text-[11px] leading-[1.8] text-[#777B80] sm:text-xs">
                      The company also provides laser cutting and bending job
                      work and manufactures and supplies pharma components,
                      material handling equipment, conveyors, jigs and
                      fixtures.
                    </p>
                  </div>

                  <div className="py-7 sm:pl-8">
                    <Meta>Our Approach</Meta>

                    <p className="mt-4 text-[11px] leading-[1.8] text-[#777B80] sm:text-xs">
                      With engineering personnel, trained fitters and machine
                      operators, Presign approaches manufacturing requirements
                      with a focus on quality, safety, reliability and customer
                      needs.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================
          OBJECTIVE
      ====================================================== */}

      <section className="bg-[#121416] text-white">
        <div className="mx-auto max-w-295 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-3">
                <Eyebrow light>Our Objective</Eyebrow>

                <Meta light>03 / OBJECTIVE</Meta>
              </div>

              <div className="lg:col-span-9">
                <h2 className="max-w-4xl text-[clamp(2rem,4vw,3.8rem)] font-medium leading-[1.03] tracking-[-0.045em]">
                  Make Every Engineering Requirement a{" "}
                  <span className="text-[#F26A1B]">
                    More Assured Experience.
                  </span>
                </h2>

                <div className="mt-9 grid gap-8 sm:grid-cols-2">
                  <div className="border-l border-white/10 pl-5">
                    <p className="text-[11px] leading-[1.85] text-white/45 sm:text-xs">
                      To provide clients with an assured experience through
                      innovation and sustainability while working to reduce
                      process and cost.
                    </p>
                  </div>

                  <div className="border-l border-white/10 pl-5">
                    <p className="text-[11px] leading-[1.85] text-white/45 sm:text-xs">
                      To build and maintain solutions wherever and whenever
                      required.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          VISION + MISSION
      ====================================================== */}

      <section className="bg-[#F7F7F5]">
        <div className="mx-auto max-w-285 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <Reveal>
            <div className="mb-10 flex items-end justify-between">
              <div>
                <Eyebrow>Direction</Eyebrow>

                <h2 className="text-[clamp(1.9rem,3vw,2.8rem)] font-medium leading-tight tracking-[-0.04em]">
                  Vision & Mission
                </h2>
              </div>

              <Meta>04 / DIRECTION</Meta>
            </div>
          </Reveal>

          <div className="grid border border-[#D9D9D5] md:grid-cols-2">
            {/* Vision */}
            <Reveal>
              <article className="group relative min-h-75 border-b border-[#D9D9D5] bg-[#121416] p-7 text-white sm:p-9 md:border-b-0 md:border-r">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#F26A1B]">
                    Vision
                  </span>

                  <Meta light>01</Meta>
                </div>

                <div className="mt-20">
                  <h3 className="max-w-md text-[23px] font-medium leading-[1.15] tracking-tight">
                    Creating a Positive Impact Through Better Engineering.
                  </h3>

                  <p className="mt-5 max-w-md text-[11px] leading-[1.8] text-white/45 sm:text-xs">
                    Our vision is to create a positive impact on the lives of
                    our customers and team.
                  </p>
                </div>

                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#F26A1B] transition-all duration-500 group-hover:w-full" />
              </article>
            </Reveal>

            {/* Mission */}
            <Reveal delay={0.08}>
              <article className="group relative min-h-75 bg-white p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#F26A1B]">
                    Mission
                  </span>

                  <Meta>02</Meta>
                </div>

                <div className="mt-20">
                  <h3 className="max-w-md text-[23px] font-medium leading-[1.15] tracking-tight">
                    Continually Improving the Way We Work.
                  </h3>

                  <p className="mt-5 max-w-md text-[11px] leading-[1.8] text-[#777B80] sm:text-xs">
                    Our mission is built around time study, work study and
                    continual technology development—improving processes and
                    developing better ways to deliver manufacturing solutions.
                  </p>
                </div>

                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#F26A1B] transition-all duration-500 group-hover:w-full" />
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================
          CORE VALUES
      ====================================================== */}

      <section className="bg-[#121416] text-white">
        <div className="mx-auto max-w-295 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <Eyebrow light>Core Values</Eyebrow>

                <h2 className="max-w-xl text-[clamp(1.9rem,3vw,2.8rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                  The principles behind every job.
                </h2>
              </div>

              <Meta light>05 / PRINCIPLES</Meta>
            </div>
          </Reveal>

          {/* Desktop */}
          <Reveal className="mt-12 hidden lg:block" delay={0.08}>
            <div className="grid grid-cols-5 border-t border-white/10">
              {values.map((value) => (
                <article
                  key={value.title}
                  className="group relative min-h-70 border-l border-white/10 p-6 first:border-l-0"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/65 transition-colors duration-300 group-hover:border-[#F26A1B] group-hover:text-[#F26A1B]">
                      {value.icon}
                    </div>

                    <Meta light>{value.number}</Meta>
                  </div>

                  <div className="mt-16">
                    <h3 className="text-[15px] font-medium tracking-tight">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-[10px] leading-[1.75] text-white/40">
                      {value.text}
                    </p>
                  </div>

                  <span className="absolute bottom-0 left-0 h-px w-0 bg-[#F26A1B] transition-all duration-500 group-hover:w-full" />
                </article>
              ))}
            </div>
          </Reveal>

          {/* Mobile / Tablet */}
          <Reveal className="mt-10 lg:hidden" delay={0.08}>
            <div className="grid border-t border-white/10 sm:grid-cols-2">
              {values.map((value) => (
                <article
                  key={value.title}
                  className="relative border-b border-white/10 p-6 sm:border-r sm:last:border-r-0"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/65">
                      {value.icon}
                    </div>

                    <Meta light>{value.number}</Meta>
                  </div>

                  <div className="mt-10">
                    <h3 className="text-[15px] font-medium">
                      {value.title}
                    </h3>

                    <p className="mt-3 max-w-sm text-[10px] leading-[1.75] text-white/40">
                      {value.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>

      <div>
        <Faq/>
      </div>


        {/* Bottom line */}
        <div className="h-0.5 bg-linear-to-r from-[#F26A1B] via-[#F26A1B]/50 to-transparent" />
      </section>
    </main>
  );
}