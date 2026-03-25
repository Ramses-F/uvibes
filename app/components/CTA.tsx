"use client";

import { motion } from "framer-motion";
import { pulseGlow, revealItem } from "./motion";

export default function CTA() {
  return (
    <motion.section
      id="contact"
      className="relative mx-6 my-10 overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-600 to-indigo-600 py-14 text-center text-white md:mx-auto md:my-16 md:max-w-7xl md:py-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.2),transparent_35%)]"
        animate={pulseGlow}
      />

      <motion.h2
        variants={revealItem}
        className="relative mb-6 text-3xl font-bold md:text-4xl"
      >
        Prêt à transformer votre entreprise ?
      </motion.h2>

      <motion.a
        href="mailto:contact@knowledge-platform.fr"
        variants={revealItem}
        className="relative inline-flex rounded-2xl bg-white px-10 py-4 font-semibold text-black transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        whileHover={{ y: -3, scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        👉 Demander une démo
      </motion.a>
    </motion.section>
  );
}