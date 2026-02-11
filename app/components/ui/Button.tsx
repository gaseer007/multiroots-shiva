"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/app/lib/utils";

type ButtonProps = React.ComponentPropsWithoutRef<typeof motion.button> & {
  variant?: "primary" | "secondary" | "ghost";
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className={cn(
          "group relative inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2",
          variant === "primary" &&
          "overflow-hidden bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 bg-[length:200%_100%] text-white shadow-lg shadow-emerald-600/25 hover:shadow-xl hover:shadow-emerald-600/40 hover:bg-[length:100%_100%]",
          variant === "secondary" &&
          "border-2 border-slate-200 bg-white text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50 hover:shadow-md",
          variant === "ghost" &&
          "bg-transparent text-slate-700 hover:bg-slate-100/80",
          className
        )}
        {...props}
      >
        {/* Shimmer effect for primary button */}
        {variant === "primary" && (
          <>
            <motion.div
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{
                translateX: ["100%", "100%"],
              }}
              transition={{
                duration: 0,
                delay: 0,
              }}
              whileHover={{
                translateX: ["-100%", "100%"],
                transition: {
                  duration: 0.6,
                  ease: "easeInOut",
                  delay: 0,
                },
              }}
            />
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </>
        )}

        {/* Subtle pulse for secondary button */}
        {variant === "secondary" && (
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-50 to-teal-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        )}

        {/* Content */}
        {children && <span className="relative z-10 flex items-center gap-2">
          {children as React.ReactNode}
        </span>}
      </motion.button>
    );
  }
);
Button.displayName = "Button";