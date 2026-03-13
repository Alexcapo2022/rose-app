"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { HighFidelityRose } from "./Bouquet";

export default function RoseBouquet() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 50]);

  // Floating petals logic entirely CSS
  const [petals, setPetals] = useState<Array<{ id: number; left: string; duration: number; delay: number }>>([]);

  useEffect(() => {
    // Generate random petals
    const newPetals = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: 8 + Math.random() * 12,
      delay: Math.random() * 5,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="relative flex justify-center items-center w-full h-[60vh] md:h-[80vh] overflow-hidden">
      {/* Background Glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-[var(--color-rose-glow)] blur-[120px] rounded-full z-0"
      />

      {/* Main High Fidelity SVG Rose */}
      <motion.div
        style={{ scale, y }}
        animate={{ y: [0, -10, 0] }}
        transition={{
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative z-10"
      >
        <HighFidelityRose />
      </motion.div>

      {/* Falling CSS Petals */}
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: "-10vh", x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: "110vh",
            x: [0, -60, 40, -30, 0],
            opacity: [0, 0.8, 0.8, 0],
            rotate: [0, 180, 540],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute z-20 pointer-events-none"
          style={{ left: petal.left }}
        >
          {/* A small shape imitating a falling petal */}
          <div className="w-5 h-5 bg-gradient-to-br from-[#d60029] to-[#7f0015] rounded-[60%_20%_60%_40%] shadow-[0_2px_5px_rgba(0,0,0,0.5)] opacity-80" />
        </motion.div>
      ))}
    </div>
  );
}
