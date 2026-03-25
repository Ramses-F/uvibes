"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#top" className="text-base font-bold tracking-tight">
          Knowledge
        </a>
        <nav className="hidden items-center gap-6 text-sm text-gray-600 md:flex">
          <a href="#probleme" className="relative rounded-md px-1 py-0.5 transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 after:absolute after:-bottom-1 after:left-1 after:h-0.5 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-[calc(100%-0.5rem)]">
            Problème
          </a>
          <a href="#features" className="relative rounded-md px-1 py-0.5 transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 after:absolute after:-bottom-1 after:left-1 after:h-0.5 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-[calc(100%-0.5rem)]">
            Fonctionnalités
          </a>
          <a href="#partenaires" className="relative rounded-md px-1 py-0.5 transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 after:absolute after:-bottom-1 after:left-1 after:h-0.5 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-[calc(100%-0.5rem)]">
            Partenaires
          </a>
          <a href="#contact" className="relative rounded-md px-1 py-0.5 transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 after:absolute after:-bottom-1 after:left-1 after:h-0.5 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-[calc(100%-0.5rem)]">
            Contact
          </a>
        </nav>
        <a
          href="#contact"
          className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
        >
          Démo
        </a>
      </div>
    </motion.header>
  );
}