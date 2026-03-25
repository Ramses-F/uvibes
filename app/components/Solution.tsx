"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { revealContainer, revealItem, revealSoft } from "./motion";

function Card({ text }: { text: string }) {
  return (
    <motion.div
      variants={revealItem}
      className="rounded-3xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg md:p-6"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 170, damping: 16 }}
    >
      <p className="text-base font-medium text-gray-900 md:text-lg">{text}</p>
    </motion.div>
  );
}

export default function Solution() {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <motion.div
        className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-14"
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div>
          <motion.h2
            variants={revealItem}
            className="mb-8 text-3xl font-bold leading-tight md:text-4xl"
          >
            Notre plateforme permet de
          </motion.h2>

          <motion.div variants={revealContainer} className="grid gap-3.5 md:gap-4">
            <Card text="poser des questions simplement" />
            <Card text="partager des conseils utiles" />
            <Card text="valoriser les experts internes" />
          </motion.div>
        </div>

        <motion.div variants={revealSoft} className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-xl">
          <Image
            src="/assets/3765686.jpg"
            alt="Collègues qui collaborent autour d'une base de connaissances"
            width={1200}
            height={800}
            className="h-80 w-full object-cover transition duration-700 hover:scale-105 md:h-[540px]"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}