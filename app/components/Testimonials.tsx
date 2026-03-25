"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { revealContainer, revealItem, revealSoft } from "./motion";

const testimonials = [
  "Une solution qui transforme la collaboration en entreprise",
  "Un outil simple mais redoutablement efficace",
  "Le futur du knowledge sharing",
  "Avant, on perdait énormément d’informations. Aujourd’hui, tout est centralisé et accessible.",
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <motion.div
        className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-14"
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div>
          <motion.h2 variants={revealItem} className="mb-8 text-3xl font-bold md:text-4xl">
            Ils parlent de nous
          </motion.h2>

          <motion.div variants={revealContainer} className="space-y-4">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={i}
                variants={revealItem}
                className="rounded-2xl border border-black/5 bg-gray-50 p-5"
                whileHover={{ x: 4 }}
              >
                <p className="italic leading-relaxed">&ldquo;{t}&rdquo;</p>
              </motion.blockquote>
            ))}
          </motion.div>

          <motion.p variants={revealItem} className="mt-6 text-gray-500">
            — DRH, entreprise cliente
          </motion.p>
        </div>

        <motion.div variants={revealSoft} className="overflow-hidden rounded-3xl border border-black/5 shadow-lg">
          <Image
            src="/assets/tips-playing-online-games-with-moderation.png"
            alt="Retours d'expérience des équipes"
            width={1200}
            height={800}
            className="h-80 w-full object-cover transition duration-700 hover:scale-105 md:h-[520px]"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}