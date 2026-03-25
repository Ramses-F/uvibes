"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { revealContainer, revealItem, revealSoft } from "./motion";

const features = [
  {
    title: "Fil de conseils",
    desc: "Publiez et consultez des conseils en temps réel.",
  },
  {
    title: "Recherche intelligente",
    desc: "Trouvez rapidement les réponses déjà partagées.",
  },
  {
    title: "Profils experts",
    desc: "Identifiez facilement les personnes ressources.",
  },
  {
    title: "Notifications ciblées",
    desc: "Recevez uniquement les contenus pertinents.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24">
      <motion.div
        className="mx-auto max-w-7xl px-6"
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:mb-12 md:flex-row md:items-end md:gap-8">
          <motion.h2 variants={revealItem} className="text-3xl font-bold md:text-4xl">
            Fonctionnalités
          </motion.h2>
          <motion.div variants={revealSoft} className="overflow-hidden rounded-2xl border border-black/5 shadow-md">
            <Image
              src="/assets/5231.jpg"
              alt="Interface de collaboration entre salariés"
              width={480}
              height={280}
              className="h-36 w-full object-cover md:h-28 md:w-72"
            />
          </motion.div>
        </div>

        <motion.div variants={revealContainer} className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, index) => (
            <motion.article
              key={f.title}
              variants={revealItem}
              className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 160, damping: 15 }}
            >
              <p className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold">
                {index + 1}
              </p>
              <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}