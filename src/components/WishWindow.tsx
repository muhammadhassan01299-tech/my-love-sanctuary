import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Heart, ArrowRight, Sparkles } from "lucide-react";

interface WishWindowProps {
  onContinue: () => void;
  partnerName: string;
}

interface FloatingHeart {
  id: number;
  left: number;
  scale: number;
  duration: number;
  rotate: number;
  variant: number; // 0, 1, 2 for different sizes/colors
}

export default function WishWindow({ onContinue, partnerName }: WishWindowProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [heartsCounter, setHeartsCounter] = useState(0);

  // Continuously spawn floating hearts
  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => {
        const id = Date.now() + Math.random();
        const newHeart: FloatingHeart = {
          id,
          left: Math.random() * 90 + 5, // 5% to 95%
          scale: Math.random() * 0.6 + 0.4, // 0.4 to 1.0
          duration: Math.random() * 4 + 4, // 4s to 8s
          rotate: Math.random() * 60 - 30, // -30deg to 30deg
          variant: Math.floor(Math.random() * 3), // 0, 1, 2
        };
        // Keep only last 25 hearts to prevent DOM bloating
        if (prev.length > 25) {
          return [...prev.slice(1), newHeart];
        }
        return [...prev, newHeart];
      });
    }, 450);

    return () => clearInterval(interval);
  }, []);

  // Play envelope opening chime sound
  const playOpenChime = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // Bright uplifting arpeggio
      freqs.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.08);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + index * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + index * 0.08 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + index * 0.08);
        osc.stop(ctx.currentTime + index * 0.08 + 0.5);
      });
    } catch (e) {}
  };

  const handleOpenLetter = () => {
    if (isOpen) return;
    setIsOpen(true);
    playOpenChime();
  };

  return (
    <div className="fixed inset-0 min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#120124]/90 via-[#1c0835]/95 to-[#2c0022]/90 backdrop-blur-md z-45 overflow-hidden px-4 select-none">
      {/* Soft Glow Circles in Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-rose-500/20 rounded-full blur-[100px] pointer-events-none animate-pulse" />
        <div className="absolute top-[30%] left-[20%] w-[200px] h-[200px] bg-purple-600/15 rounded-full blur-[80px] pointer-events-none" />
      </div>

      {/* Floating Sparkle/Heart Particles Rendering */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: "105vh", x: "0vw", opacity: 0, scale: 0 }}
            animate={{
              y: "-15vh",
              x: [
                "0vw",
                `${Math.sin(heart.id) * 8}vw`,
                `${Math.cos(heart.id) * 8}vw`,
                "0vw"
              ],
              opacity: [0, 0.9, 0.9, 0],
              scale: [0, heart.scale, heart.scale, 0],
            }}
            transition={{
              duration: heart.duration,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              left: `${heart.left}%`,
              zIndex: 5,
            }}
          >
            <svg
              className={`w-10 h-10 ${
                heart.variant === 0
                  ? "text-rose-400 drop-shadow-[0_0_8px_#f43f5e]"
                  : heart.variant === 1
                  ? "text-pink-300 drop-shadow-[0_0_6px_#f472b6]"
                  : "text-red-400 drop-shadow-[0_0_8px_#ef4444]"
              }`}
              style={{ transform: `rotate(${heart.rotate}deg)` }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Main Interactive Container */}
      <div className="relative w-full max-w-lg z-20 flex flex-col items-center">
        
        {/* ENVELOPE (Show if not open, clicking triggers open) */}
        {!isOpen ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            onClick={handleOpenLetter}
            className="cursor-pointer flex flex-col items-center"
          >
            <span className="text-[11px] font-mono tracking-[0.2em] text-pink-300 mb-4 animate-bounce bg-pink-900/40 border border-pink-500/30 px-3 py-1.5 rounded-full backdrop-blur-sm self-center">
              YOU HAVE A NEW LOVE LETTER 💌
            </span>

            {/* Premium 3D Beveled Love Envelope */}
            <div
              className="relative w-72 h-44 bg-gradient-to-br from-pink-500 via-rose-500 to-rose-600 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-[0_15px_35px_rgba(244,63,94,0.4),_inset_0_2px_4px_rgba(255,255,255,0.4)]"
            >
              {/* Envelope flap lines in design */}
              <div className="absolute inset-0 bg-transparent rounded-2xl border-t-[88px] border-t-white/10 border-r-[144px] border-r-transparent border-l-[144px] border-l-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-transparent rounded-2xl border-b-[88px] border-b-rose-700/20 border-r-[144px] border-r-transparent border-l-[144px] border-l-transparent pointer-events-none" />

              {/* Pulsing visual seal */}
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-16 h-16 rounded-full bg-amber-400 flex items-center justify-center shadow-[0_5px_15px_rgba(251,191,36,0.6),_inset_0_1px_2px_rgba(255,255,255,0.4)] border border-amber-300"
              >
                <Heart className="w-8 h-8 text-rose-600 fill-rose-600 drop-shadow" />
              </motion.div>

              {/* Sparkle decorative icons on edges */}
              <Sparkles className="absolute left-4 top-4 w-4 h-4 text-amber-200 animate-spin [animation-duration:4s]" />
              <Sparkles className="absolute right-4 bottom-4 w-4 h-4 text-amber-200 animate-pulse" />
            </div>

            <p className="text-pink-200/70 text-sm font-sans font-medium mt-6 text-center animate-pulse">
              Click the wax seal to open my heart...
            </p>
          </motion.div>
        ) : (
          /* LETTER SLIDING OUT (Shown when opened) */
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="w-full relative"
          >
            {/* Ambient Back Glow */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-pink-500 via-purple-600 to-amber-300 opacity-30 blur-xl animate-pulse" />

            {/* Custom 3D Glass Note container */}
            <div
              className="relative p-8 md:p-10 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl text-center shadow-[0_20px_50px_rgba(0,0,0,0.5),_inset_0_2px_2px_rgba(255,255,255,0.08)] overflow-hidden"
            >
              {/* Soft decorative golden top margin */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400" />

              {/* Floating micro hearts behind text */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex flex-wrap gap-8 justify-center items-center">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Heart key={i} className="w-16 h-16 text-rose-500 fill-rose-500 animate-pulse" />
                ))}
              </div>

              {/* Decorative Header elements */}
              <div className="flex justify-center items-center gap-2 mb-6">
                <span className="h-px w-8 bg-pink-500/40" />
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
                <span className="h-px w-8 bg-pink-500/40" />
              </div>

              {/* Golden script introduction */}
              <span className="text-amber-300 font-dancing text-3xl font-bold block mb-2 select-text">
                My Darling {partnerName},
              </span>

              {/* Romantic Text: Glow and polished typeface */}
              <div className="max-h-[300px] overflow-y-auto pr-1 text-left my-6 smooth-scroll custom-scrollbar">
                <p className="font-serif text-lg md:text-xl text-pink-50/95 leading-relaxed tracking-wide select-text text-center first-letter:text-4xl first-letter:font-dancing first-letter:text-rose-400 first-letter:font-bold">
                  Happy Birthday / Special Day my love {partnerName} 💕 You are my sunshine, my heartbeat, my everything.
                </p>
                <p className="font-serif text-lg md:text-xl text-pink-50/95 leading-relaxed tracking-wide select-text text-center mt-3">
                  Every moment with you is magical. I love you more than words can say. You make my world complete.
                </p>
                <p className="font-dancing text-2xl text-amber-200/90 text-center font-semibold mt-4">
                  Forever yours. ❤️
                </p>
              </div>

              {/* Signature separator */}
              <div className="flex justify-center items-center gap-1.5 opacity-55 mb-8">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-pink-300">
                  Seal of Endorsement
                </span>
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              </div>

              {/* golden/pink magical button */}
              <motion.button
                onClick={() => {
                  playOpenChime(); // Warm arpeggio again
                  // Visual exit animation is handled by parent App.tsx removing state
                  onContinue();
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full relative group py-4 px-6 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 text-white font-sans font-semibold tracking-wide flex items-center justify-center gap-3 shadow-[0_4px_25px_rgba(244,63,94,0.45),_inset_0_1px_1px_rgba(255,255,255,0.3)] hover:brightness-110 active:brightness-95 transition-all outline-none"
              >
                {/* Button gloss sheen overlay */}
                <div className="absolute inset-x-0 top-0 h-1/2 bg-white/20 rounded-t-xl opacity-100" />
                
                <span className="text-sm tracking-widest font-bold font-sans">
                  PROCEED IN MY HEART
                </span>
                <ArrowRight className="w-4 h-4 animate-bounce-horizontal" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Bounce Animation Keyframe utilities added inline style */}
      <style>{`
        @keyframes bounce-horizontal {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(4px); }
        }
        .animate-bounce-horizontal {
          animation: bounce-horizontal 1s infinite;
        }
      `}</style>
    </div>
  );
}
