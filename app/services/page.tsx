
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { DM_Sans, Manrope } from "next/font/google";
import { motion, MotionConfig } from "framer-motion";

// --------------------------------------------------
// FONTS
// --------------------------------------------------

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "600"],
});

// --------------------------------------------------
// SERVICES DATA
// --------------------------------------------------

const SERVICES = [
  {
    title: "Sheet metal components",
    img: "Sheetmetal-components.webp",
    text: "We design and manufacture precision sheet metal components, including brackets, enclosures, panels, covers and custom-formed parts. From individual components to fabricated assemblies, our solutions are developed around your drawings, dimensions and application requirements.",
  },
  {
    title: "Machine components & guards",
    img: "Machine-guards.webp",
    text: "We manufacture machine components, protective guards, telescopic covers and customized safety enclosures for industrial machinery. Our solutions are designed to suit machine configurations, improve equipment protection and support reliable day-to-day operations. Installation and fitting support are also available.",
  },
  {
    title: "Pharma components",
    img: "Pharma-components.webp",
    text: "We manufacture and supply customized components for pharmaceutical industry applications. From equipment-related sheet metal parts to fabricated components, we focus on accurate manufacturing, functional design and meeting the specifications provided for each project.",
  },
  {
    title: "Material handling equipment",
    img: "Trollys.webp",
    text: "We design and manufacture practical material handling solutions, including industrial trolleys, transport carts and customized handling equipment. Each solution is developed around workplace requirements, material movement needs and operational convenience to support efficient shop-floor activities.",
  },
  {
    title: "Jigs, fixtures & custom design",
    img: "Fixtures-jigs.webp",
    text: "We develop customized jigs, fixtures and engineering solutions based on specific production and machining requirements. From concept development and design to fabrication, our approach focuses on functional accuracy, repeatability and simplifying manufacturing operations.",
  },
  {
    title: "Turning centre doors",
    img: "CNC-turning-doors.webp",
    text: "We provide newly manufactured and customized doors for CNC turning centres and industrial machines. Designed around machine dimensions and application requirements, these doors offer a practical replacement solution while supporting machine enclosure and operator protection.",
  },
];

// --------------------------------------------------
// ADDITIONAL SERVICES
// --------------------------------------------------

const MORE = [
  {
    title: "Laser cutting & bending job work",
    description:
      "Precision sheet metal cutting and bending services based on your drawings and dimensional requirements.",
  },
  {
    title: "Structural fabrication",
    description:
      "Customized fabricated structures and assemblies for industrial and engineering applications.",
  },
  {
    title: "Conveyor design & manufacture",
    description:
      "Material transportation solutions designed around production layouts and operational requirements.",
  },
];

// --------------------------------------------------
// FACILITIES
// --------------------------------------------------

const FACILITIES = [
  {
    title: "Laser cutting",
    text: "Accurate cutting of sheet metal profiles and customized shapes based on specified dimensions and drawings.",
  },
  {
    title: "Bending machines",
    text: "Sheet metal forming and bending to achieve required angles, profiles and component dimensions.",
  },
  {
    title: "CO₂ welding",
    text: "Welding support for fabrication, component joining and industrial assembly requirements.",
  },
  {
    title: "Bench drilling",
    text: "Drilling operations for component preparation, assembly and finishing applications.",
  },
  {
    title: "VMC & CNC turning",
    text: "Machining support through our business partners for precision engineering and component requirements.",
  },
  {
    title: "Skilled team",
    text: "Experienced engineers, trained fitters and machine operators supporting manufacturing and fabrication work.",
  },
];

// --------------------------------------------------
// ANIMATION SETTINGS
// --------------------------------------------------

const ease = [0.16, 1, 0.3, 1] as [
  number,
  number,
  number,
  number
];

const wrap = "mx-auto max-w-6xl px-6";

const h2 = `${dmSans.className} text-3xl tracking-tight md:text-5xl`;

const reveal = (delay = 0) => ({
  initial: {
    opacity: 0,
    y: 36,
  },
  whileInView: {
    opacity: 1,
    y: 0,
  },
  viewport: {
    once: true,
    amount: 0.2,
  },
  transition: {
    duration: 0.8,
    delay,
    ease,
  },
});

// --------------------------------------------------
// SERVICE ROW
// --------------------------------------------------

type Service = {
  title: string;
  img: string;
  text: string;
};

function ServiceRow({
  s,
  i,
}: {
  s: Service;
  i: number;
}) {
  const flip = i % 2 === 1;

  return (
    <article className="grid items-center gap-8 md:grid-cols-2 md:gap-16">

      {/* Service image */}

      <motion.div
        initial={{
          opacity: 0,
          x: flip ? 40 : -40,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: 0.9,
          ease,
        }}
        className={`relative ${flip ? "md:order-2" : ""}`}
      >
        <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-neutral-100">

          <Image
            src={`/services/${s.img}`}
            alt={s.title}
            fill
            priority={i === 0}
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

        </div>
      </motion.div>

      {/* Service information */}

      <motion.div {...reveal(0.2)}>

        <span
          className={`${dmSans.className} block text-7xl text-neutral-200 md:text-9xl`}
        >
          0{i + 1}
        </span>

        <h3
          className={`${dmSans.className} -mt-4 text-2xl md:text-4xl`}
        >
          {s.title}
        </h3>

        <p className="mt-4 max-w-xl text-base leading-8 text-neutral-600 md:text-lg">
          {s.text}
        </p>

        <Link
          href="/contact"
          className="group mt-6 inline-flex items-center gap-2 border-b-2 border-[#1778d6] pb-1 font-semibold"
        >
          Enquire about this

          <span
            aria-hidden
            className="transition-transform group-hover:translate-x-2"
          >
            →
          </span>
        </Link>

      </motion.div>

    </article>
  );
}

// --------------------------------------------------
// BEFORE & AFTER COMPARISON
// --------------------------------------------------

function Compare() {
  const [pos, setPos] = useState(50);

  const photo = (state: "before" | "after") => (
    <Image
      src={`/services/guard-${state}.webp`}
      alt={`Telescopic guard ${state} our work`}
      fill
      sizes="(min-width: 640px) 512px, 100vw"
      className="object-cover"
    />
  );

  return (
    <div className="relative mx-auto mt-10 aspect-[3/4] max-w-lg select-none overflow-hidden rounded-3xl">

      {/* After image */}

      {photo("after")}

      {/* Before image */}

      <div
        className="absolute inset-0"
        style={{
          clipPath: `inset(0 ${100 - pos}% 0 0)`,
        }}
      >
        {photo("before")}
      </div>

      {/* Slider indicator */}

      <div
        className="absolute inset-y-0 w-0.5 bg-white"
        style={{
          left: `${pos}%`,
        }}
      >
        <span className="absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#14161A] shadow-xl">
          ↔
        </span>
      </div>

      {/* Labels */}

      <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs text-white">
        Before
      </span>

      <span className="absolute right-4 top-4 rounded-full bg-[#1778d6] px-3 py-1 text-xs text-white">
        After
      </span>

      {/* Slider input */}

      <input
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and after"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />

    </div>
  );
}

// --------------------------------------------------
// ENGINEERING GEAR DRAWING
// --------------------------------------------------

const gear = (
  cx: number,
  cy: number,
  r: number,
  teeth: number
) =>
  Array.from({ length: teeth * 4 }, (_, i) => {
    const a = (i / (teeth * 4)) * Math.PI * 2;
    const d = i % 4 < 2 ? r : r - 14;

    return `${i ? "L" : "M"}${(
      cx + Math.cos(a) * d
    ).toFixed(1)} ${(cy + Math.sin(a) * d).toFixed(1)}`;
  }).join("") + "Z";

const draw = (delay: number) => ({
  initial: {
    pathLength: 0,
    opacity: 0,
  },
  animate: {
    pathLength: 1,
    opacity: 1,
  },
  transition: {
    delay,
    duration: 1.8,
    ease: "easeInOut" as const,
  },
});

type GearProps = {
  cx: number;
  cy: number;
  r: number;
  teeth: number;
  turn: number;
  delay: number;
};

function Gear({
  cx,
  cy,
  r,
  teeth,
  turn,
  delay,
}: GearProps) {
  return (
    <motion.g
      animate={{
        rotate: turn,
      }}
      transition={{
        duration: teeth * 2.5,
        ease: "linear",
        repeat: Infinity,
      }}
      style={{
        transformBox: "fill-box",
        transformOrigin: "center",
      }}
    >
      <motion.path
        {...draw(delay)}
        d={gear(cx, cy, r, teeth)}
      />

      <motion.circle
        {...draw(delay + 0.3)}
        cx={cx}
        cy={cy}
        r={r * 0.55}
      />

      <motion.circle
        {...draw(delay + 0.5)}
        cx={cx}
        cy={cy}
        r={r * 0.18}
      />

      <path
        d={`M${cx} ${cy - r * 0.55}V${cy - r * 0.18}M${cx} ${cy + r * 0.18}V${cy + r * 0.55}M${cx - r * 0.55} ${cy}H${cx - r * 0.18}M${cx + r * 0.18} ${cy}H${cx + r * 0.55}`}
      />
    </motion.g>
  );
}

// --------------------------------------------------
// DRAWING COMPONENT
// --------------------------------------------------

function Drawing() {
  return (
    <svg
      viewBox="0 0 520 520"
      fill="none"
      stroke="#4aa8ff"
      strokeWidth="1.8"
      strokeLinejoin="round"
      role="img"
      aria-label="Animated engineering drawing of meshing gears"
      className="mx-auto w-full max-w-xl"
    >
      <motion.circle
        cx="260"
        cy="260"
        r="240"
        stroke="white"
        strokeOpacity="0.2"
        strokeDasharray="4 10"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 90,
          ease: "linear",
          repeat: Infinity,
        }}
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
        }}
      />

      <path
        d="M20 260H500M260 20V500"
        stroke="white"
        strokeOpacity="0.1"
      />

      <Gear
        cx={215}
        cy={285}
        r={130}
        teeth={18}
        turn={360}
        delay={0.4}
      />

      <Gear
        cx={367}
        cy={157}
        r={75}
        teeth={10}
        turn={-360}
        delay={0.9}
      />

      <g stroke="white" strokeOpacity="0.5">

        <motion.path
          {...draw(1.6)}
          d="M85 440H345M85 428V452M345 428V452"
        />

        <motion.path
          {...draw(1.8)}
          d="M460 82V232M448 82H472M448 232H472"
        />

      </g>
    </svg>
  );
}

// --------------------------------------------------
// HERO SECTION
// --------------------------------------------------

function Hero() {
  return (
    <header className="relative flex min-h-screen items-center overflow-hidden bg-[#14161A] py-24 text-white">

      {/* Background grid */}

      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
      />

      <div
        className={`${wrap} relative grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_1fr]`}
      >

        {/* Hero content */}

        <div>

          <motion.p
            {...reveal()}
            className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest backdrop-blur"
          >
            Services & facilities
          </motion.p>

          <h1
            className={`${dmSans.className} mt-7 text-5xl leading-[1.05] tracking-tight md:text-7xl`}
          >
            {["From drawing", "to finished part."].map(
              (line, i) => (
                <span
                  key={line}
                  className="block overflow-hidden pb-2"
                >
                  <motion.span
                    initial={{
                      y: "110%",
                    }}
                    animate={{
                      y: 0,
                    }}
                    transition={{
                      delay: 0.3 + i * 0.18,
                      duration: 1.1,
                      ease,
                    }}
                    className={`block ${
                      i
                        ? "bg-gradient-to-r from-[#4aa8ff] to-white bg-clip-text text-transparent"
                        : ""
                    }`}
                  >
                    {line}
                  </motion.span>
                </span>
              )
            )}
          </h1>

          <motion.p
            {...reveal(0.7)}
            className="mt-6 max-w-lg text-lg leading-relaxed text-white/70"
          >
            Sheet metal, machine components, structural
            fabrication and customized industrial solutions.
            Engineering ideas into practical solutions.
          </motion.p>

          <motion.div
            {...reveal(0.9)}
            className="mt-10 flex flex-wrap gap-4"
          >

            <Link
              href="/contact"
              className="rounded-full bg-[#1778d6] px-8 py-4 font-semibold shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:shadow-blue-600/50"
            >
              Send an enquiry →
            </Link>

            <a
              href="#services"
              className="rounded-full border border-white/20 px-8 py-4 font-semibold transition hover:bg-white hover:text-[#14161A]"
            >
              Explore services
            </a>

          </motion.div>

        </div>

        {/* Engineering illustration */}

        <Drawing />

      </div>
    </header>
  );
}

// --------------------------------------------------
// MAIN SERVICES PAGE
// --------------------------------------------------

export default function ServicesPage() {
  return (
    <MotionConfig reducedMotion="user">

      <main
        className={`${manrope.className} bg-white text-[#14161A]`}
      >

        {/* Hero */}

        <Hero />

        {/* Main services */}

        <section
          id="services"
          className={`${wrap} scroll-mt-8 py-24`}
        >

          <motion.h2
            {...reveal()}
            className={h2}
          >
            What we make
          </motion.h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-neutral-500 md:text-lg">
            Explore our range of industrial manufacturing,
            sheet metal fabrication and customized engineering
            solutions developed around your project requirements.
          </p>

          <div className="mt-16 space-y-24">

            {SERVICES.map((service, i) => (
              <ServiceRow
                key={service.title}
                s={service}
                i={i}
              />
            ))}

          </div>

          {/* Additional services */}

          <div className="mt-24">

            <motion.h2
              {...reveal()}
              className={`${h2} mb-10`}
            >
              More capabilities
            </motion.h2>

            <div className="border-t border-neutral-200">

              {MORE.map((item, i) => (
                <motion.div
                  key={item.title}
                  {...reveal(i * 0.1)}
                  className="group grid gap-3 border-b border-neutral-200 px-2 py-7 transition-colors hover:bg-neutral-50 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-8"
                >

                  <h3
                    className={`${dmSans.className} text-xl transition-colors group-hover:text-[#1778d6] md:text-2xl`}
                  >
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-neutral-600 md:text-base">
                    {item.description}
                  </p>

                  <Link
                    href="/contact"
                    aria-label={`Enquire about ${item.title}`}
                    className="inline-flex items-center gap-2 font-semibold text-[#1778d6]"
                  >
                    Enquire
                    <span className="transition-transform group-hover:translate-x-2">
                      →
                    </span>
                  </Link>

                </motion.div>
              ))}

            </div>
          </div>

        </section>

        {/* Before and after comparison */}

        <section className="bg-[#14161A] py-24 text-white">

          <div className={wrap}>

            <motion.h2
              {...reveal()}
              className={`${h2} text-center`}
            >
              See the difference
            </motion.h2>

            <p className="mx-auto mt-4 max-w-xl text-center leading-7 text-white/60">
              Explore the transformation of industrial machine
              guarding with our before-and-after comparison.
            </p>

            <Compare />

          </div>

        </section>

        {/* Facilities */}

        <section className={`${wrap} py-24`}>

          <motion.h2
            {...reveal()}
            className={h2}
          >
            Facilities & machinery
          </motion.h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-neutral-500 md:text-lg">
            Our manufacturing capabilities and technical
            resources support a range of sheet metal,
            fabrication and engineering requirements.
          </p>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">

            {FACILITIES.map((item, i) => (
              <motion.div
                key={item.title}
                {...reveal((i % 3) * 0.1)}
                className="bg-white p-8 transition-colors duration-300 hover:bg-blue-50"
              >

                <span className="text-sm text-[#1778d6]">
                  0{i + 1}
                </span>

                <h3
                  className={`${dmSans.className} mt-6 text-xl`}
                >
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-neutral-600">
                  {item.text}
                </p>

              </motion.div>
            ))}

          </div>

        </section>

        {/* Final CTA */}

        <motion.section
          {...reveal()}
          className={`${wrap} pb-24`}
        >

          <div className="rounded-3xl bg-[#14161A] px-6 py-16 text-center text-white md:px-12">

            <h2 className={h2}>
              Have a requirement?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-8 text-white/70">
              Looking for customized sheet metal components,
              machine guards or industrial fabrication?
              Share your drawings or project requirements
              with our team.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#1778d6] px-8 py-4 font-semibold transition hover:-translate-y-1 hover:bg-blue-600"
            >
              Discuss your project
              <span>→</span>
            </Link>

          </div>

        </motion.section>

      </main>

    </MotionConfig>
  );
}
