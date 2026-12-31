"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * SECTION 04 — WHAT WE BUILD
 * Presign Technologies homepage
 *
 * Replaces a "Projects" page with an in-page grid of actual work.
 * Framed as "Selected Work" — not "Case Studies" — since these are
 * representative jobs, not documented client/problem/solution write-ups.
 *
 * Drop-in usage:
 *   import { WhatWeBuild } from "@/components/WhatWeBuild";
 *   <WhatWeBuild />
 *
 * Placeholder photography comes from Lorem Picsum (picsum.photos) — free,
 * license-free placeholder images, seeded per item so they stay stable
 * across reloads. Swap the `image` field on each item for real shop-floor
 * photography when you have it, and remove the picsum entry from
 * next.config.js at that point.
 *
 * REQUIRED: add this to next.config.js while picsum images are in use:
 *   images: {
 *     remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }],
 *   }
 */

type WorkItem = {
  number: string;
  title: string;
  category: string;
  image?: string;
  span: "large" | "standard";
};

const WORK_ITEMS: WorkItem[] = [
  {
    number: "01",
    title: "Pharma Products",
    category: "Pharma components",
    image: "/home/pharma-components.webp",
    span: "large",
  },
  {
    number: "02",
    title: "Machinery Door and Guard",
    category: "Machine Door",
    image: "/home/machine-door.webp",
    span: "standard",
  },
  {
    number: "03",
    title: "Telescopic Guard",
    category: "Machine components",
    image: "/home/telescopic-guard.webp",
    span: "standard",
  },
  {
    number: "04",
    title: "Material Handling Trolleys",
    category: "Material handling",
    image: "/home/trollys.webp",
    span: "large",
  },
  {
    number: "05",
    title: "Sheet Metal Components",
    category: "Sheet metal",
    image: "/home/sheetmetal.webp",
    span: "standard",
  },
  {
    number: "06",
    title: "Customized Design",
    category: "Custom engineering",
    image: "/home/custom-design.webp",
    span: "standard",
  },
];

function WorkTile({ item }: { item: WorkItem }) {
  return (
    <motion.a
      href="#contact"
      className={`group relative flex flex-col justify-end overflow-hidden border border-[#2C2E31] bg-[#1A1B1D] ${
        item.span === "large"
          ? "sm:col-span-2 sm:row-span-2 aspect-[4/3] sm:aspect-auto"
          : "aspect-[4/3]"
      }`}
      initial={false}
      whileHover="hover"
    >
      {/* Visual — real photography goes here */}
      <div className="absolute inset-0">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes={
              item.span === "large"
                ? "(min-width: 640px) 66vw, 100vw"
                : "(min-width: 640px) 33vw, 100vw"
            }
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              backgroundColor: "#212327",
              backgroundImage:
                "linear-gradient(rgba(217,162,44,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(217,162,44,0.06) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1012] via-[#0F1012]/10 to-transparent" />
      </div>

      {/* Index bar — slides in on hover, doesn't fade the whole card */}
      <motion.div
        className="absolute left-0 top-0 h-full w-[3px] bg-[#0878DC]"
        variants={{ hover: { scaleY: 1 }, rest: { scaleY: 0 } }}
        initial="rest"
        style={{ originY: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-start justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="font-mono text-[11px] tracking-wide text-[#0878DC]">
            {item.number}
          </p>
          <h3 className="mt-2 max-w-[16ch] font-sans text-lg font-medium leading-snug text-[#F2F1ED] sm:text-xl">
            {item.title}
          </h3>
          <p className="mt-2 inline-block border border-[#3A4A57] px-2 py-1 text-[11px] font-medium tracking-wide text-[#9FB0BD]">
            {item.category}
          </p>
        </div>
      </div>
    </motion.a>
  );
}

export function WhatWeBuild() {
  return (
    <section className="bg-[#0F1012] px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        {/* Header block */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-wide text-[#9FB0BD]">
            Selected work
          </p>
          <h2 className="mt-4 font-sans text-3xl font-medium leading-tight text-[#F2F1ED] sm:text-4xl">
            Built for real-world industrial applications.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B7B6AF]">
            Our work spans fabricated components, machine accessories,
            material handling solutions and customized engineering
            requirements.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:grid-rows-2">
          {WORK_ITEMS.map((item) => (
            <WorkTile key={item.number} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatWeBuild;