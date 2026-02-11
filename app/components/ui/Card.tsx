"use client";

import { motion } from "framer-motion";
import { cn } from "@/app/lib/utils";

export function Card({
  className,
  children
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
        boxShadow: "0 22px 45px rgba(15,23,42,0.18)"
      }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-white/80 p-6 ring-1 ring-black/5 backdrop-blur-md",
        "shadow-[0_1px_0_rgba(0,0,0,0.04),0_24px_80px_rgba(0,0,0,0.08)]",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute -left-24 -top-24 h-48 w-48 rounded-full bg-brand-green-700/10 blur-2xl" />
        <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-brand-orange-500/10 blur-2xl" />
      </div>
      <div className="relative">{children}</div>
    </motion.div>
  );
}

