import { useLanguage } from "../context/LanguageContext";
import React from "react";
import { motion } from "framer-motion";

const Preloader = () => {
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="from-primary-600 via-mint-500 to-neon-500 fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="font-poppins mb-4 text-6xl font-bold text-white"
        >
          SC
        </motion.div>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: 0.5, duration: 1.5 }}
          className="mx-auto h-1 rounded-full bg-white"
          style={{ maxWidth: "200px" }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-4 text-lg text-white/80"
        >
          {t("Loading amazing experiences...")}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default Preloader;
