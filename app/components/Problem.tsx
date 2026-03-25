"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { revealContainer, revealItem, revealSoft } from "./motion";

export default function Problem() {
  return (
    <section id="probleme" className="py-16 md:py-24">
      <motion.div
        className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-14"
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div>
          <motion.h2 variants={revealItem} className="mb-6 text-3xl font-bold md:text-4xl">
            Aujourd’hui, les connaissances restent bloquées
          </motion.h2>
          <motion.ul variants={revealItem} className="list-disc space-y-3 pl-5 text-lg text-gray-600 marker:text-gray-500">
            <li className="transition hover:translate-x-1">dans les emails</li>
            <li className="transition hover:translate-x-1">dans les réunions</li>
            <li className="transition hover:translate-x-1">ou dans la tête des collaborateurs</li>
          </motion.ul>
          <motion.p variants={revealItem} className="mt-6 text-lg leading-relaxed">
            Résultat : perte de temps, frustration, et manque d’efficacité.
          </motion.p>
        </div>

        <motion.div variants={revealSoft} className="overflow-hidden rounded-3xl border border-black/5 shadow-lg">
          <Image
            src="/assets/3512711.jpg"
            alt="Informations dispersées dans les outils de travail"
            width={1200}
            height={800}
            className="h-72 w-full object-cover transition duration-700 hover:scale-105 md:h-96"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}