"use client";

import { useState } from "react";
import Link from "next/link";
import { DM_Sans, Manrope } from "next/font/google";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["700"] });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "600"] });

const FAQS = [
  ["What does Presign Technologies make?", "Sheet metal components, machine components and guards, pharma components, material handling equipment, conveyors, jigs, fixtures and customized solutions."],
  ["Can you work on a custom design?", "Yes. We design and manufacture customized solutions. Share your drawing, sample or requirement with us."],
  ["Do you take job work?", "Yes, we take up laser cutting and bending job work."],
  ["What facilities do you have?", "Laser cutting, bending machines, CO₂ welding and bench drilling, with VMC and CNC turning support through our business partners."],
  ["Do you fix machine guards on site?", "Yes, our work includes fixing machine guards at the customer’s place."],
  ["How do I request a quote?", "Send an enquiry with your drawing details, material and quantity, and our team will get back to you."],
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <section className={`${manrope.className} bg-white px-6 py-24 text-[#14161A]`}>
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.5fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }} className="self-start lg:sticky lg:top-24">
            <p className="text-sm uppercase tracking-widest text-[#1778d6]">FAQ</p>
            <h2 className={`${dmSans.className} mt-4 text-4xl leading-tight tracking-tight md:text-5xl`}>Questions, answered.</h2>
            <p className="mt-5 max-w-sm text-neutral-600">Cannot find what you need? Talk to our team about your requirement.</p>
            <Link href="/contact" className="mt-8 inline-block rounded-full bg-[#14161A] px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-[#1778d6]">
              Contact us →
            </Link>
          </motion.div>

          <ul className="space-y-3">
            {FAQS.map(([q, a], i) => {
              const active = open === i;
              return (
                <motion.li
                  key={q}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease }}
                  className={`relative overflow-hidden rounded-2xl border transition-shadow duration-500 ${active ? "border-blue-200 shadow-xl shadow-blue-900/10" : "border-neutral-200 hover:shadow-md"}`}
                >
                  <motion.span aria-hidden initial={false} animate={{ scaleY: active ? 1 : 0 }} className="absolute inset-y-0 left-0 w-1 bg-[#1778d6]" />
                  <h3>
                    <button type="button" id={`faq-q${i}`} aria-expanded={active} aria-controls={`faq-a${i}`} onClick={() => setOpen(active ? null : i)} className="flex w-full items-center gap-4 p-6 text-left">
                      <span className={`text-sm ${active ? "text-[#1778d6]" : "text-neutral-400"}`}>0{i + 1}</span>
                      <span className={`${dmSans.className} flex-1 text-lg`}>{q}</span>
                      <motion.span aria-hidden animate={{ rotate: active ? 45 : 0 }} className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xl transition-colors ${active ? "bg-[#1778d6] text-white" : "bg-neutral-100"}`}>
                        +
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                        <p className="px-6 pb-6 pl-[3.75rem] leading-relaxed text-neutral-600">{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}