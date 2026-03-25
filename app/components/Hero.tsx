"use client";

import Image from "next/image";
import { motion, easeInOut } from "framer-motion";
import {
  floatLoop,
  revealContainer,
  revealItem,
  revealSoft,
} from "./motion";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden py-12 md:py-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50/70 via-white to-white" />
      <motion.div
        aria-hidden
        className="absolute -left-16 top-8 -z-10 h-40 w-40 rounded-full bg-indigo-200/50 blur-3xl md:h-64 md:w-64"
        animate={floatLoop}
      />
      <motion.div
        aria-hidden
        className="absolute -right-20 bottom-4 -z-10 h-44 w-44 rounded-full bg-cyan-200/50 blur-3xl md:h-72 md:w-72"
        animate={{ ...floatLoop, transition: { ...floatLoop.transition, duration: 8.5, ease: easeInOut } }}
      />

      <motion.div
        className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-2 md:gap-12"
        variants={revealContainer}
        initial="hidden"
        animate="visible"
      >
        <div>
          <motion.h1
            variants={revealItem}
            className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Transformez l’expérience collaborateur grâce au partage de connaissances
          </motion.h1>

          <motion.p
            variants={revealItem}
            className="mt-5 max-w-xl text-base text-gray-600 sm:text-lg md:text-xl"
          >
            Une plateforme simple pour permettre à vos équipes d’échanger conseils,
            bonnes pratiques et retours d’expérience au quotidien.
          </motion.p>

          <motion.div variants={revealItem} className="mt-10 flex flex-wrap gap-4">
            <motion.a
              href="#contact"
              className="rounded-2xl bg-black px-8 py-4 font-semibold text-white shadow-sm transition hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Demander une démo
            </motion.a>
            <motion.a
              href="#contact"
              className="rounded-2xl border border-gray-300 px-8 py-4 font-semibold transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Nous contacter
            </motion.a>
          </motion.div>
        </div>

        <motion.div variants={revealSoft} className="relative md:pl-2">
          <motion.div
            aria-hidden
            className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-indigo-100 via-blue-100 to-cyan-100 blur-2xl"
            animate={{ opacity: [0.65, 0.95, 0.65] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-xl"
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
          >
            <Image
              src="/assets/12309.jpg"
              alt="Collaborateurs qui échangent des conseils"
              width={1200}
              height={800}
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
              priority
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}