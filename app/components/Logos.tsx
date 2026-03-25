"use client";

import { motion } from "framer-motion";
import { revealContainer, revealItem } from "./motion";

export default function Logos() {
  return (
    <section id="partenaires" className="py-16 md:py-24">
      <motion.div
        className="mx-auto max-w-6xl px-6"
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
      >
        <motion.h2 variants={revealItem} className="text-center text-3xl font-bold md:text-4xl">
          Ils nous font confiance
        </motion.h2>

        <motion.p variants={revealItem} className="mt-3 text-center text-gray-500">
          Partenaires
        </motion.p>

        <motion.div variants={revealContainer} className="mt-8 flex flex-wrap justify-center gap-4 md:gap-6">
          <motion.div
            variants={revealItem}
            className="rounded-2xl border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm md:text-base"
            whileHover={{ y: -6 }}
          >
            grandes entreprises
          </motion.div>
          <motion.div
            variants={revealItem}
            className="rounded-2xl border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm md:text-base"
            whileHover={{ y: -6 }}
          >
            scale-ups
          </motion.div>
          <motion.div
            variants={revealItem}
            className="rounded-2xl border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm md:text-base"
            whileHover={{ y: -6 }}
          >
            PME innovantes
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}