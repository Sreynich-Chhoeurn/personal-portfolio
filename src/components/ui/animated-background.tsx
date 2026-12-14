"use client";

import { motion } from "framer-motion";

const blobs = [
  { className: "left-[8%] top-32 h-48 w-48 bg-primary/18", duration: 14 },
  { className: "right-[10%] top-[18rem] h-64 w-64 bg-accent/12", duration: 18 },
  { className: "left-[42%] top-[42rem] h-52 w-52 bg-primary/10", duration: 16 },
];

export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {blobs.map((blob) => (
        <motion.div
          key={blob.className}
          className={`absolute rounded-full blur-3xl ${blob.className}`}
          animate={{ y: [0, -30, 0], x: [0, 18, 0], scale: [1, 1.06, 1] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: blob.duration,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
