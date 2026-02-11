"use client";

import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-1 bg-gradient-to-r from-brand-green-700 via-brand-teal to-brand-orange-500"
      style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
    />
  );
}

