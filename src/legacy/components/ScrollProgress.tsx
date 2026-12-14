import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);
    const observer = new ResizeObserver(updateScrollProgress);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <motion.div
      className="from-primary-600 via-mint-500 to-neon-500 fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r"
      style={{ scaleX: scrollProgress }}
    />
  );
};

export default ScrollProgress;
