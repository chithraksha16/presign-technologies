"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { DM_Sans, Manrope } from "next/font/google";
import { animate, motion, stagger, useInView, useReducedMotion } from "framer-motion";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["500", "700"] });
const manrope = Manrope({ subsets: ["latin"], weight: ["400"] });

// Save your SVG as /public/who-we-are.svg
const DRAWING = "/svg/who-we-are.svg";
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

function Blueprint() {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState("");
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();

  useEffect(() => {
    fetch(DRAWING)
      .then((res) => (res.ok ? res.text() : ""))
      .then(setSvg)
      .catch(() => setSvg(""));
  }, []);

  useEffect(() => {
    if (!svg || reduce) return;
    const root = ref.current;
    if (!root) return;

    const shapes = [...root.querySelectorAll<SVGElement>("path, circle, ellipse")].filter((el) =>
      el.closest("[stroke]")
    );

    // Hide the lines until the section is on screen, then draw them.
    if (!inView) {
      shapes.forEach((el) => (el.style.opacity = "0"));
      return;
    }

    shapes.forEach((el) => {
      el.setAttribute("pathLength", "1");
      el.style.strokeDasharray = "1";
      el.style.strokeDashoffset = "1";
    });

    const controls = animate(
      shapes,
      { strokeDashoffset: [1, 0], opacity: [0, 1] },
      { duration: 1.4, delay: stagger(0.02), ease: "easeInOut" }
    );
    return () => controls.stop();
  }, [svg, inView, reduce]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Technical drawing of precision machine components"
      className="aspect-[780/641] w-full [&_svg]:h-full [&_svg]:w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

export default function WhoWeAre() {
  return (
    <section className={`${manrope.className} overflow-hidden bg-white px-6 py-20 text-neutral-900 md:px-[9vw] md:py-28`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.12 }}
        >
          <motion.p variants={item} className="flex items-center gap-3 text-sm uppercase tracking-widest text-[#1778d6]">
            <span className="h-px w-8 bg-current" />
            Who we are
          </motion.p>

          <motion.h2 variants={item} className={`${dmSans.className} mt-4 text-3xl font-bold leading-tight tracking-tight md:text-5xl`}>
            Engineered for Precision.
            <br />
            Built for Industry.
          </motion.h2>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-neutral-700 md:text-lg">
            Presign Technologies provides engineering and manufacturing solutions across sheet
            metal fabrication, machine components, structural fabrication and customized
            industrial requirements.
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-neutral-700 md:text-lg">
            Our approach combines engineering knowledge, trained manufacturing teams and
            practical fabrication capabilities to deliver solutions focused on quality,
            reliability and efficiency.
          </motion.p>

          <motion.div variants={item} className="mt-10">
            <Link href="/about" className={`${dmSans.className} group relative inline-flex items-center gap-2 pb-2 font-medium`}>
              Discover Presign
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-2">→</span>
              <span className="absolute inset-x-0 bottom-0 h-px bg-neutral-300" />
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#1778d6] transition-transform duration-500 group-hover:scale-x-100" />
            </Link>
          </motion.div>
        </motion.div>

        <Blueprint />
      </div>
    </section>
  );
}