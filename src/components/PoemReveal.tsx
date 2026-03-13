"use client";

import { motion } from "framer-motion";

const stanzas = [
  {
    text: "Esa madera\nNecesita un corazón\nQue la humedezca",
    delay: 0,
  },
  {
    text: "Llena de polvo\nAguardaba en un rincón\nMi canción seca",
    delay: 0.5,
  },
  {
    text: "Será la cura para todo\nLa cura para todo mal\nQue no merezcas",
    delay: 1,
  },
  {
    text: "Ojalá tuviera la energía que hay en vos\nPara romper cadenas",
    delay: 1.5,
  },
  {
    text: "Como se quiebra\nEl pavimento con el Sol\nY brota la tierra fiel\nComo esas piedras perfectas\nImaginarnos de viejos\nSin ganas de volver",
    delay: 2,
  },
  {
    text: "Sé que lo que esperas\nSé que me esperas...",
    delay: 2.5,
  },
  {
    text: "Quiero que vuelvas a confiar, que vuelvas a creer y, sobre todo, que puedas ser tú otra vez.\nEstoy para ti.",
    delay: 3.5,
  },
];

export default function PoemReveal() {
  return (
    <div className="relative w-full max-w-3xl mx-auto py-20 px-6 sm:px-12 z-20 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="w-full text-center space-y-16 lg:space-y-24"
      >
        {stanzas.map((stanza, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 1.5,
              delay: stanza.delay * 0.5,
              ease: "easeOut",
            }}
            className={`whitespace-pre-line text-xl md:text-2xl lg:text-3xl font-serif tracking-wide leading-relaxed ${
              idx === stanzas.length - 1
                ? "text-rose-400 font-bold mt-20"
                : "text-stone-300"
            }`}
          >
            {stanza.text}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
