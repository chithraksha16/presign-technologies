"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { DM_Sans, Manrope } from "next/font/google";
import { motion, MotionConfig, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Clients from "@/components/Clients";
import WhoWeAre from "@/components/WhoWeAre";
import WhatWeDo from "@/components/WhatWeDo";
import HowWeWork from "@/components/HowWeWork"
import WhatWeBuild from "@/components/WhatWeBuild";
import Capabilities from "@/components/Capabilities";

const dmSans = DM_Sans({ subsets: ["latin"], weight: "700" });
const manrope = Manrope({ subsets: ["latin"], weight: ["300", "400", "600"] });


// Put your photo in /public and set its name here.
const IMAGE = "/presign-hero.webp";
const LINES = ["Engineering & Manufacturing", "Solutions, Built Around Your", "Requirements."];
const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease },
});

export default function Home() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 60, damping: 20 });
  const y = useSpring(my, { stiffness: 60, damping: 20 });

  // Subtle depth: the photo drifts against the mouse.
  const handleMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * -16);
    my.set(((e.clientY - r.top) / r.height - 0.5) * -12);
  };
  return (
    <>
   <main>
    <MotionConfig reducedMotion="user">
      <section
        onPointerMove={handleMove}
        className={`${manrope.className} relative isolate flex min-h-screen flex-col overflow-hidden bg-[#0a0d10] text-white`}
      >
        <motion.div style={{ x, y }} className="absolute -inset-4 -z-10">
          <motion.div
            className="relative h-full w-full"
            initial={{ scale: 1.14, opacity: 0.3 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.6, ease }}
          >
            <Image
              src={IMAGE}
              alt="Engineer operating a CNC milling machine"
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/10" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent" />
        </motion.div>

        <div className="flex flex-1 flex-col items-start justify-center px-6 pb-10 pt-24 md:px-[6vw]">
          <motion.p
            {...fade(0.3)}
            className="rounded-full border border-white/20 px-4 py-2 text-xs backdrop-blur-md"
          >
            Precision engineering · Fabrication · Industrial solutions
          </motion.p>

          <h1
            className={`${dmSans.className} mt-7 text-[clamp(2.1rem,4.6vw,4.5rem)] font-bold leading-[1.16] tracking-tight`}
          >
            {LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.45 + i * 0.13, duration: 1.1, ease }}
                >
                  {line}{" "}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="mt-5 h-[3px] w-24 origin-left bg-[#2f8fe8]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.95, duration: 0.9, ease }}
          />

          <motion.p
            {...fade(1.1)}
            className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/90 md:text-xl"
          >
            We design and manufacture sheet metal components, machine components, structural
            fabrication and customized industrial solutions, backed by practical engineering and
            manufacturing capabilities.
          </motion.p>

          <motion.div {...fade(1.3)} className="mt-9">
            <motion.a
              href="#services"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block rounded-lg bg-[#0759a8] px-5 py-3 font-semibold transition-colors hover:bg-[#1473cf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore services
            </motion.a>
          </motion.div>
        </div>

        <motion.p
          {...fade(1.6)}
          className="px-4 pb-7 text-center text-xs uppercase tracking-widest text-white/75"
        >
          Design • Fabrication • Manufacturing
        </motion.p>
      </section>
    </MotionConfig>
   </main>
   <section>
    <Clients/>
    <WhoWeAre/>
   </section>
   <section>
    <WhatWeDo/>
   </section>
   <section>
    <WhatWeBuild/>
   </section>
   <section>
    <Capabilities/>
   </section>
   <section>
    <HowWeWork/>
   </section>
    </>
  );
}
