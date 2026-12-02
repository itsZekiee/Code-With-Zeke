"use client";

import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-[3px] w-full origin-left bg-[var(--accent-selection)]"
    />
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  x = 0,
  className = "",
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
  className?: string;
}

export function StaggerGroup({
  children,
  stagger = 0.08,
  delayChildren = 0.04,
  className = "",
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: prefersReduced
        ? { staggerChildren: 0 }
        : { staggerChildren: stagger, delayChildren },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  y?: number;
  className?: string;
}

export function StaggerItem({
  children,
  y = 20,
  className = "",
}: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  const itemVariants: Variants = {
    hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.45, ease: EASE_OUT },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

interface DraggableStickerProps {
  children: ReactNode;
  className?: string;
  initialRotate?: number;
  duration?: number;
}

/**
 * Tactile scrapbook sticker that visitors can grab, drag, and release with spring snap-back.
 */
export function DraggableSticker({
  children,
  className = "",
  initialRotate = 0,
  duration = 0.45,
}: DraggableStickerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      drag={!prefersReduced}
      dragSnapToOrigin
      dragElastic={0.35}
      dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
      initial={
        prefersReduced
          ? { opacity: 1, rotate: 0 }
          : { opacity: 0, scale: 0.85, rotate: initialRotate * 1.4 }
      }
      animate={{ opacity: 1, scale: 1, rotate: prefersReduced ? 0 : initialRotate }}
      transition={{ duration: prefersReduced ? 0 : duration, ease: EASE_OUT }}
      whileHover={prefersReduced ? undefined : { scale: 1.08, rotate: 0, zIndex: 20 }}
      whileTap={prefersReduced ? undefined : { scale: 0.96, cursor: "grabbing" }}
      title="Drag me!"
      className={`select-none ${prefersReduced ? "" : "cursor-grab"} ${className}`}
    >
      {children}
    </motion.div>
  );
}
