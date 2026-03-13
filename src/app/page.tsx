"use client";

import RoseBouquet from "@/components/RoseBouquet";
import PoemReveal from "@/components/PoemReveal";
import { useEffect, useRef, useState } from "react";
import { Music, Play, Pause } from "lucide-react";

export default function Home() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Attempt autoplay on mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      
      // Auto-play attempt
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setHasInteracted(true);
          })
          .catch((error) => {
            console.log("Auto-play prevented. User interaction required.");
            setIsPlaying(false);
          });
      }
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
      setHasInteracted(true);
    }
  };

  return (
    <main className="min-h-screen bg-[#0c0a09] overflow-hidden flex flex-col items-center">
      {/* Background Audio Player */}
      <audio ref={audioRef} loop src="/llegaste.mp3" preload="auto" />

      {/* Subtle Audio Trigger (if blocked) */}
      <button 
        onClick={togglePlay}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full bg-stone-900/40 backdrop-blur-md border border-stone-800 text-stone-300 transition-all duration-700 hover:bg-rose-900/30 hover:text-rose-200 shadow-2xl ${
          !hasInteracted ? "animate-pulse ring-2 ring-rose-500/50" : "opacity-40 hover:opacity-100"
        }`}
        aria-label="Toggle music"
      >
        {isPlaying ? <Music size={18} /> : <Play size={18} className="translate-x-[1px]" />}
      </button>

      {/* 
        Hero Section: Full screen height to ensure the user's first impression
        is purely the beautifully animated rose with falling petals. 
      */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center pt-10">
        
        {/* Premium Title */}
        <div className="absolute top-20 z-30 flex flex-col items-center animate-fade-in-down">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-200 tracking-widest drop-shadow-lg opacity-90">
            Para ti...
          </h1>
        </div>

        <RoseBouquet />
        
        {/* Subtle scroll indicator */}
        <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 animate-bounce">
          <span className="text-xs md:text-sm font-serif italic text-stone-400">Desliza hacia abajo</span>
          <svg className="w-4 h-4 md:w-5 md:h-5 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* 
        Poem Section: Starts revealing as the user scrolls down,
        creating an intimate reading experience.
      */}
      <section className="relative w-full bg-gradient-to-b from-transparent to-[#0a0505] pb-32">
        <PoemReveal />
      </section>
    </main>
  );
}

