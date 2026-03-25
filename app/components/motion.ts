import type { TargetAndTransition, Variants } from "framer-motion";

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const revealContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

export const revealItem: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

export const revealSoft: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.65,
      ease: smoothEase,
    },
  },
};

export const floatLoop: TargetAndTransition = {
  y: [0, -12, 0],
  transition: {
    duration: 7,
    repeat: Infinity,
    ease: smoothEase,
  },
};

export const pulseGlow: TargetAndTransition = {
  opacity: [0.35, 0.75, 0.35],
  scale: [0.98, 1.03, 0.98],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: smoothEase,
  },
};
