"use client";

import { motion } from "framer-motion";
import { revealContainer, revealItem } from "./motion";

const stats = [
  { value: "50 000+", label: "utilisateurs" },
  { value: "120", label: "entreprises clientes" },
  { value: "+35%", label: "gain de temps moyen" },
  { value: "4.8/5", label: "satisfaction utilisateur" },
];

export default function Stats() {
  return (
    <section className="py-16 md:py-24">
      <motion.div
        className="mx-auto max-w-6xl px-6"
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 variants={revealItem} className="mb-10 text-3xl font-bold md:text-4xl">
          Chiffres clés
        </motion.h2>

        <motion.div variants={revealContainer} className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {stats.map((s) => (
            <motion.article
              key={s.label}
              variants={revealItem}
              className="rounded-3xl border border-black/5 bg-gradient-to-b from-gray-50 to-white p-5 text-center shadow-sm md:p-6"
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 170, damping: 14 }}
            >
              <p className="text-3xl font-bold md:text-4xl">{s.value}</p>
              <p className="mt-2 text-sm text-gray-600 md:text-base">{s.label}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}