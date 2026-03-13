"use client";

import { motion } from "framer-motion";

// Mathmatically arranged for exactly 3 elegant, distinct roses.
// Base coordinates are strictly matching the ribbon knot to ensure perfect connection.
// Matemáticamente diseñado para garantizar un nacimiento perfecto en el lazo y simetría total
const bouquetConfig = [
  // Izquierda: Menor escala, inclinación medida
  { id: "left", scale: 0.85, rotate: -23, delay: 0.3 },
  // Centro: Rosa principal (La heroína), erguida y mayor escala
  { id: "center", scale: 1.0, rotate: 0, delay: 0.8 },
  // Derecha: Simetría matemática absoluta a la Izquierda
  { id: "right", scale: 0.85, rotate: 23, delay: 0.5 },
];

function PremiumRose({ scale, rotate, delay, id }: any) {
  // EL SECRETO ESTRUCTURAL:
  // Englobamos toda la rama en un grupo SVG cuyo origen (0,0) local 
  // ha sido trasladado EXACTAMENTE al nudo del lazo (400, 750).
  // La rotación también sucede aquí, garantizando que el tallo jamás se despegue.
  return (
    <g transform={`translate(400, 750) rotate(${rotate}) scale(${scale})`}>
      {/* Framer motion solo anima una oscilación menor desde este eje inflexible */}
      <motion.g
        animate={{ rotate: [-1, 1] }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 4 + delay * 0.5,
          ease: "easeInOut",
        }}
        style={{ originX: "0px", originY: "0px" }}
      >
        {/* --- TALLO --- */}
        {/* Desde el origen absoluto (0,0) hasta la cabeza floral en (0,-450) */}
        <path 
          d="M 0,0 C -20,-150 20,-300 0,-450" 
          fill="none" 
          stroke="url(#stem-gradient)" 
          strokeWidth="10" 
          strokeLinecap="round" 
        />
        
        {/* --- ESPINAS --- */}
        <path d="M -5,-120 Q -25,-130 -15,-150" fill="#143011" />
        <path d="M 6,-260 Q 25,-270 15,-290" fill="#143011" />
        <path d="M -4,-380 Q -20,-390 -10,-410" fill="#143011" />

        {/* --- HOJAS --- */}
        {/* Si es la flor derecha, espejamos internamente para mantener balance visual */}
        <g transform={id === "right" ? "scale(-1, 1)" : ""}>
          <path d="M -8,-180 Q -60,-160 -80,-200" fill="none" stroke="url(#stem-gradient)" strokeWidth="3" />
          <ellipse cx="-70" cy="-185" rx="18" ry="9" transform="rotate(25 -70 -185)" fill="url(#leaf-dark)" />
          
          <path d="M 5,-320 Q 50,-300 70,-340" fill="none" stroke="url(#stem-gradient)" strokeWidth="3" />
          <ellipse cx="60" cy="-325" rx="14" ry="7" transform="rotate(-25 60 -325)" fill="url(#leaf-dark)" />
        </g>

        {/* --- CABEZA DE LA ROSA (Ilustración Vectorial Perfecta) --- */}
        {/* Ubicada en el tope exacto del tallo local (0, -450) */}
        <g transform="translate(0, -450)">
          
          {/* Sépalos Base */}
          <path d="M -5,-5 Q -30,20 -40,10 Q -15,0 0,-15" fill="url(#leaf-dark)" />
          <path d="M 5,-5 Q 30,20 40,10 Q 15,0 0,-15" fill="url(#leaf-dark)" />

          {/* Sombra de suelo floral */}
          <ellipse cx="0" cy="0" rx="65" ry="55" fill="#2a0004" className="drop-shadow-2xl" />

          {/* CAPA 1: Pétalos exteriores anchos (Suaves y elípticos) */}
          <ellipse cx="-40" cy="-40" rx="60" ry="45" transform="rotate(-35 -40 -40)" fill="url(#petal-1)" />
          <ellipse cx="40" cy="-30" rx="55" ry="40" transform="rotate(35 40 -30)" fill="url(#petal-2)" />
          <ellipse cx="0" cy="30" rx="65" ry="35" transform="rotate(0 0 30)" fill="url(#petal-1)" />
          <ellipse cx="-40" cy="20" rx="50" ry="30" transform="rotate(-65 -40 20)" fill="url(#petal-3)" />

          {/* CAPA 2: Pétalos intermedios abrazando el núcleo */}
          <ellipse cx="-20" cy="-20" rx="40" ry="25" transform="rotate(-20 -20 -20)" fill="url(#petal-3)" />
          <ellipse cx="25" cy="-10" rx="35" ry="20" transform="rotate(40 25 -10)" fill="url(#petal-1)" />
          <ellipse cx="0" cy="15" rx="40" ry="20" transform="rotate(0 0 15)" fill="url(#petal-2)" />
          
          {/* CORAZÓN OSCURO (Profundidad óptica) */}
          <circle cx="-5" cy="-5" r="20" fill="#3d0006" />

          {/* CAPA 3: Remolinos interiores apretados */}
          <ellipse cx="-12" cy="-12" rx="18" ry="9" transform="rotate(-45 -12 -12)" fill="url(#petal-3)" />
          <ellipse cx="10" cy="-5" rx="16" ry="8" transform="rotate(30 10 -5)" fill="url(#petal-2)" />
          <ellipse cx="-4" cy="5" rx="16" ry="8" transform="rotate(0 -4 5)" fill="url(#petal-1)" />

          {/* CENTRO: El capullo doblado final */}
          <ellipse cx="-2" cy="-2" rx="10" ry="5" transform="rotate(-20 -2 -2)" fill="url(#petal-3)" />
          <ellipse cx="2" cy="2" rx="6" ry="3" transform="rotate(40 2 2)" fill="#ff3352" />
        </g>
      </motion.g>
    </g>
  );
}

export function HighFidelityRose() {
  return (
    // Contenedor principal ajustado simétricamente con amplio espacio para no tocar texto
    <div className="relative flex justify-center items-end w-[350px] h-[480px] md:w-[450px] md:h-[600px] xl:w-[500px] xl:h-[700px] mt-10 mb-6 z-10 pointer-events-none">
      
      {/* Halo de luz mística vino tinto en el fondo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.15, 0.35, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[280px] h-[280px] md:w-[350px] md:h-[350px] bg-rose-900 blur-[90px] rounded-full z-0 pointer-events-none"
      />

      <motion.svg
        // Viewbox enfocado: X100 al X700 (centrado en 400).
        viewBox="100 0 600 1000" 
        className="relative w-full h-full drop-shadow-2xl overflow-visible z-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <defs>
          {/* GRADIENTES FLORALES: Simulan texturas fotorealistas superpuestas en las elipses */}
          <linearGradient id="petal-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e6002b" />
            <stop offset="100%" stopColor="#8a0018" />
          </linearGradient>
          
          <linearGradient id="petal-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff1a3c" />
            <stop offset="100%" stopColor="#a30018" />
          </linearGradient>
          
          <linearGradient id="petal-3" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#b3001b" />
            <stop offset="100%" stopColor="#ff3352" />
          </linearGradient>

          {/* GRADIENTE PARA TALLO (Orgánico profundo) */}
          <linearGradient id="stem-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#142e12" />
            <stop offset="50%" stopColor="#245220" />
            <stop offset="100%" stopColor="#0f240e" />
          </linearGradient>

          <linearGradient id="leaf-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e451b" />
            <stop offset="100%" stopColor="#081707" />
          </linearGradient>

          {/* GRADIENTE PARA LISTÓN (Tela satinada brillante) */}
          <linearGradient id="ribbon-satin" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3d000b" />
            <stop offset="20%" stopColor="#8f001f" />
            <stop offset="40%" stopColor="#e60036" />
            <stop offset="60%" stopColor="#8f001f" />
            <stop offset="85%" stopColor="#4a0010" />
            <stop offset="100%" stopColor="#240006" />
          </linearGradient>
        </defs>

        {/* Renderizado de rosas: Abajo las laterales, arriba la heroína tapando */}
        <PremiumRose {...bouquetConfig[0]} /> {/* Izquierda */}
        <PremiumRose {...bouquetConfig[2]} /> {/* Derecha */}
        <PremiumRose {...bouquetConfig[1]} /> {/* Centro Hero */}

        {/* --- MOÑO SATINADO ABSOLUTO --- */}
        {/* Origen impecable en (400, 750), garantizando amarre de los 3 tallos */}
        <motion.g
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 1.5 }}
          style={{ originX: "400px", originY: "750px" }}
        >
          {/* Anillo de envoltura rodeando los tallos */}
          <path d="M 370,740 Q 400,730 430,740 L 435,760 Q 400,770 365,760 Z" fill="url(#ribbon-satin)" />
          
          {/* Orejas sedosas del lazo */}
          <path d="M 380,750 C 310,720 280,780 320,800 C 360,820 380,770 400,755 Z" fill="url(#ribbon-satin)" />
          <path d="M 420,750 C 490,720 520,780 480,800 C 440,820 420,770 400,755 Z" fill="url(#ribbon-satin)" />

          {/* Colas largas curvas cayendo a los bordes */}
          <path d="M 390,760 C 360,850 320,900 280,950 C 310,950 340,900 370,860 C 380,830 400,780 400,760 Z" fill="url(#ribbon-satin)" />
          <path d="M 410,760 C 440,850 480,900 520,950 C 490,950 460,900 430,860 C 420,830 400,780 400,760 Z" fill="url(#ribbon-satin)" />

          {/* Nudo central redondeado */}
          <ellipse cx="400" cy="753" rx="14" ry="12" fill="url(#ribbon-satin)" />
        </motion.g>
      </motion.svg>
    </div>
  );
}
