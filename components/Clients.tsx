"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { DM_Sans } from "next/font/google";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["500"] });

// Put your logo files in /public/clients/ using these names.
const CLIENTS = [
  { name: "Ace Micromatic Group", src: "/clients/Ace micromatic logo.webp" },
  { name: "CoreTec", src: "/clients/coretec-logo.webp" },
  { name: "Chaithanya Tech", src: "/clients/Chaithanya tech logo.webp" },
  { name: "ETA", src: "/clients/ETA logo.webp" },
  { name: "Effee Induction", src: "/clients/effee induction logo.webp" },
  { name: "Minebea Intec", src: "/clients/Minebea intec logo.webp" },
  { name: "Rapsri", src: "/clients/RAPSRI-Logo.webp" },
  
];

const SECONDS_PER_LOOP = 35; // higher = slower

function Logo({ name, src, hidden }: { name: string; src: string; hidden: boolean }) {
  const [missing, setMissing] = useState(false);

  return (
    <li aria-hidden={hidden || undefined} className="w-44 shrink-0 px-4 md:w-60 md:px-6">
      <div className="relative h-16 transition duration-500 hover:-translate-y-1 md:h-20">
        {missing ? (
          <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-neutral-300 text-center text-xs text-neutral-400">
            {name}
          </div>
        ) : (
          <Image
            src={src}
            alt={hidden ? "" : name}
            fill
            sizes="240px"
            loading="eager"
            onError={() => setMissing(true)}
            className="object-contain opacity-70  transition duration-500 hover:opacity-100 "
          />
        )}
      </div>
    </li>
  );
}

export default function Clients() {
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  const x = useTransform(progress, (v) => `${v}%`);
  const paused = useRef(false);
  const speed = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const dt = Math.min(delta, 50);
    // Ease to a stop on hover instead of freezing abruptly.
    speed.current += ((paused.current ? 0 : 1) - speed.current) * Math.min(dt / 250, 1);
    const next = progress.get() - (50 / SECONDS_PER_LOOP) * (dt / 1000) * speed.current;
    progress.set(next <= -50 ? next + 50 : next);
  });

  // Four copies keep wide screens filled and make the loop seamless.
  const track = Array.from({ length: 4 }, () => CLIENTS).flat();

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`${dmSans.className} overflow-hidden bg-white py-16 md:py-20`}
    >
      <h2 className="text-center text-lg font-medium text-neutral-900 md:text-xl">
        Some of our clients
      </h2>

      <div
        className="relative mt-10"
        onPointerEnter={(e) => e.pointerType === "mouse" && (paused.current = true)}
        onPointerLeave={() => (paused.current = false)}
      >
        <div className="overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]">
          <motion.ul style={{ x }} className="flex w-max items-center">
            {track.map((client, i) => (
              <Logo key={i} {...client} hidden={i >= CLIENTS.length} />
            ))}
          </motion.ul>
        </div>

        {/* Soft blur on both ends */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 backdrop-blur-[3px] [mask-image:linear-gradient(to_right,black,transparent)]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 backdrop-blur-[3px] [mask-image:linear-gradient(to_left,black,transparent)]" />
      </div>
    </motion.section>
  );
}