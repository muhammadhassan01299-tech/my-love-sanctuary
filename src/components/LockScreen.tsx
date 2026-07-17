import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, ArrowRight, Camera } from "lucide-react";

interface LockScreenProps {
  onUnlock: (name: string) => void;
}

// Simple browser AudioContext synthesizer for crystal bell chime sound effects
const playBellTone = (freq: number, type: OscillatorType = "sine", duration: number = 0.3) => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    // Smooth decay for dreamlike bell chimes
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    // Graceful omission if audio is blocked or unsupported
  }
};

export default function LockScreen({ onUnlock }: LockScreenProps) {
  const [name, setName] = useState<string>("");
  const [errorWord, setErrorWord] = useState<string>("");
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleKeyPress = () => {
    // Play warm tactile bell tone when they type/press keys
    const randomFreq = 500 + Math.random() * 600;
    playBellTone(randomFreq, "sine", 0.2);

    // Add visual sparkle around the passcode bar
    const id = Date.now();
    setSparkles((prev) => [...prev, { id, x: Math.random() * 120 - 60, y: Math.random() * 40 - 20 }]);
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== id));
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setErrorWord("Please enter your lovely name first! 💕");
      playBellTone(220, "sawtooth", 0.4);
      setTimeout(() => setErrorWord(""), 2000);
      return;
    }

    // Success sequence
    // Success romantic chord arpeggio
    playBellTone(523.25, "sine", 0.4);  // C5
    setTimeout(() => playBellTone(659.25, "sine", 0.4), 80);  // E5
    setTimeout(() => playBellTone(783.99, "sine", 0.4), 160); // G5
    setTimeout(() => playBellTone(1046.50, "sine", 0.6), 240); // C6
    
    setTimeout(() => {
      onUnlock(trimmed);
    }, 350);
  };

  return (
    <div className="fixed inset-0 min-h-screen w-full flex flex-col items-center justify-center bg-[#0d0221] overflow-hidden select-none z-50 px-4 border-[12px] border-[#2d1b4d]">
      {/* Background/Backdrop Overlay grids */}
      <div className="absolute inset-0 opacity-40 editorial-grid pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,77,109,0.12)_0%,_transparent_70%)] pointer-events-none" />
      
      {/* Soft color glowing spheres */}
      <div className="absolute top-10 left-10 w-8 h-8 rounded-full bg-[#ff4d6d] opacity-50 blur-sm pointer-events-none animate-pulse" />
      <div className="absolute top-40 right-20 w-12 h-12 rounded-full bg-[#ff758f] opacity-30 blur-md pointer-events-none" />
      <div className="absolute bottom-20 left-1/4 w-10 h-10 rounded-full bg-[#c9184a] opacity-40 blur-lg pointer-events-none animate-pulse [animation-duration:6s]" />

      {/* Main Form container */}
      <div className="relative flex flex-col items-center max-w-sm w-full pt-6 z-10">
        
        {/* Glowing Heart Logo */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            rotate: [0, 2, -2, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative mb-6 cursor-pointer group"
          onClick={() => playBellTone(523.25 + Math.random() * 300, "sine", 0.4)}
        >
          {/* Heart Outer Glow */}
          <div className="absolute inset-x-0 top-0 -m-6 w-24 h-24 bg-[#ff4d6d]/30 rounded-full blur-2xl group-hover:bg-[#ff4d6d]/50 transition-all duration-500" />
          
          <svg
            className="w-16 h-16 text-[#ff4d6d] filter drop-shadow-[0_0_15px_rgba(255,77,109,0.7)]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          
          {/* Little interior heart outline */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Heart className="w-5 h-5 text-white animate-ping opacity-75" />
          </div>
        </motion.div>

        {/* Elegant Header Text */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-6"
        >
          <span className="font-sans text-xs tracking-[0.4em] text-[#ff4d6d] font-bold uppercase block mb-2">
            A Personalized Devotion
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-[#ff4d6d] select-none filter drop-shadow-[0_2px_10px_rgba(251,113,133,0.3)]">
            Open Your Gift
          </h1>
          <p className="text-xs italic text-[#ffb3c1] leading-relaxed max-w-[240px] mx-auto mt-3">
            Enter your name to reveal the custom cosmic magic built especially for you.
          </p>
        </motion.div>

        {/* Name Input Form */}
        <form onSubmit={handleSubmit} className="w-full px-5 flex flex-col gap-4">
          <div className="relative">
            {/* Interactive typing sparkles visual feedback */}
            <AnimatePresence>
              {sparkles.map((s) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 1, scale: 0.2 }}
                  animate={{ opacity: 0, scale: 1.5, x: s.x, y: s.y }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute left-1/2 top-1/2 text-pink-300 pointer-events-none z-20"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
                </motion.div>
              ))}
            </AnimatePresence>

            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                handleKeyPress();
              }}
              placeholder="What is your lovely name? 💕"
              className="w-full text-center py-3.5 px-4 rounded-lg bg-[#0d0221] border-2 border-[#2d1b4d] text-white placeholder-[#ffb3c1]/40 focus:border-[#ff4d6d] transition-all outline-none text-base font-sans font-medium tracking-wide shadow-inner"
              maxLength={20}
              autoFocus
            />
          </div>

          <AnimatePresence mode="wait">
            {errorWord && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-center text-xs text-rose-400 font-sans font-medium"
              >
                {errorWord}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3.5 px-6 rounded-lg bg-gradient-to-r from-[#ff4d6d] to-[#ff758f] text-white font-sans font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-2 group cursor-pointer shadow-[0_4px_15px_rgba(255,77,109,0.3)] hover:brightness-110 active:brightness-95 transition-all outline-none"
          >
            <span>Unwrap Secret Sanctuary</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </form>

        <div className="mt-8 flex justify-center items-center gap-1.5 opacity-30">
          <Heart className="w-3.5 h-3.5 text-[#ff4d6d] animate-pulse" />
          <span className="text-[9px] font-sans tracking-widest text-white uppercase">Made with love</span>
          <Heart className="w-3.5 h-3.5 text-[#ff4d6d] animate-pulse" />
        </div>

      </div>
    </div>
  );
}
