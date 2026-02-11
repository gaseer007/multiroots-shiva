"use client";

import * as React from "react";
import { motion, animate, useInView } from "framer-motion";

export function Counter({
  to,
  suffix = "",
  duration = 1.2
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px", once: true });
  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v))
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <motion.span ref={ref} aria-label={`${to}${suffix}`}>
      {value}
      {suffix}
    </motion.span>
  );
}

