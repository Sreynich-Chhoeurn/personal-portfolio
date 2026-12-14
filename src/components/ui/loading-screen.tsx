"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 1200);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence>
      {loading ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
        >
          <div className="flex flex-col items-center gap-5">
            <div className="h-16 w-16 rounded-full border border-white/10 bg-white/5 p-2">
              <motion.div
                className="h-full w-full rounded-full bg-gradient-to-br from-primary via-accent to-primary"
                animate={{ rotate: 360, scale: [0.95, 1, 0.95] }}
                transition={{
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 2.4,
                  ease: "linear",
                }}
              />
            </div>
            <motion.p
              className="text-xs uppercase tracking-[0.45em] text-muted"
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8 }}
            >
              Loading Portfolio
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
