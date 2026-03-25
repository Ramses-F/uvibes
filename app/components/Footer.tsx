"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      className="border-t border-black/5 py-10 text-sm text-gray-500"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.55 }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 md:flex-row">
        <p>© 2026 Knowledge Platform</p>
        <div className="flex items-center gap-5">
          <a href="#features" className="rounded-md px-1 py-0.5 transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20">
            Fonctionnalités
          </a>
          <a href="#partenaires" className="rounded-md px-1 py-0.5 transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20">
            Partenaires
          </a>
          <a href="#contact" className="rounded-md px-1 py-0.5 transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20">
            Contact
          </a>
        </div>
      </div>
    </motion.footer>
  );
}