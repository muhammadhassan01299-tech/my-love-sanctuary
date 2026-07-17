import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";
import { Sparkles } from "lucide-react";

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
}

interface GlassyHeartProps {
  partnerName?: string;
}

export default function GlassyHeart({ partnerName }: GlassyHeartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [particles, setParticles] = useState<SparkleParticle[]>([]);

  // 3D Mouse Parallax Tilt Variables via framer-motion Spring
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [18, -18]), { stiffness: 60, damping: 15 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-18, 18]), { stiffness: 60, damping: 15 });

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Normalized position from -0.5 to 0.5 in both axes
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    
    x.set(normX);
    y.set(normY);

    // Occassionally emit romantic glitter particles on pointer move
    if (Math.random() < 0.28) {
      spawnSparkle(e.clientX - rect.left, e.clientY - rect.top);
    }
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const spawnSparkle = (clickX?: number, clickY?: number) => {
    const parentWidth = containerRef.current?.clientWidth || 280;
    const parentHeight = containerRef.current?.clientHeight || 280;

    const startX = clickX ?? parentWidth / 2;
    const startY = clickY ?? parentHeight / 2;

    const newParticle: SparkleParticle = {
      id: Date.now() + Math.random(),
      x: startX,
      y: startY,
      size: Math.random() * 8 + 4,
      speedX: (Math.random() - 0.5) * 4,
      speedY: (Math.random() - 0.5) * 4 - 1, // Slight upwards bias
      color: ["#ff0a54", "#ff477e", "#ff85a1", "#f72585", "#ffd166"][Math.floor(Math.random() * 5)],
    };

    setParticles((prev) => [...prev.slice(-20), newParticle]); // Caps at 20 particles
  };

  // Keep sparkles drifting and evaporating
  useEffect(() => {
    if (particles.length === 0) return;
    const frame = requestAnimationFrame(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.speedX,
            y: p.y + p.speedY,
            size: Math.max(0, p.size - 0.25),
          }))
          .filter((p) => p.size > 0.5)
      );
    });
    return () => cancelAnimationFrame(frame);
  }, [particles]);

  const triggerHeartbeatSound = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      // Warm twin heartbeat beat synth sounds
      const playBeat = (time: number, tone: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(tone, time);
        
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.3, time + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.15);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + 0.18);
      };

      const now = ctx.currentTime;
      playBeat(now, 55);       // Thud 1 (Lows)
      playBeat(now + 0.12, 50); // Thud 2 (Lows)
    } catch (e) {}
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerEnter={() => {
        setIsHovered(true);
        triggerHeartbeatSound();
      }}
      onClick={() => {
        triggerHeartbeatSound();
        // Burst 8 sparkles
        for (let i = 0; i < 8; i++) spawnSparkle();
      }}
      className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center cursor-pointer select-none"
      style={{ perspective: 1000 }}
    >
      {/* Decorative Outer Aura */}
      <motion.div
        animate={{
          scale: isHovered ? [1.1, 1.25, 1.1] : [1, 1.15, 1],
          opacity: isHovered ? [0.4, 0.6, 0.4] : [0.25, 0.35, 0.25],
        }}
        transition={{
          duration: isHovered ? 0.75 : 1.75,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-56 h-56 rounded-full bg-rose-500/20 blur-[50px] mix-blend-screen pointer-events-none"
      />

      {/* Embedded Sparkles */}
      <div className="absolute inset-0 pointer-events-none z-30">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full shadow-[0_0_8px_currentColor]"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              color: p.color,
            }}
          />
        ))}
      </div>

      {/* Main Glass Heart 3D Shell */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          y: [-8, 8, -8],
          // Slow 3D ambient tilt
          rotateZ: [-3, 3, -3],
        }}
        transition={{
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          rotateZ: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative w-64 h-64 md:w-72 md:h-72 flex items-center justify-center pointer-events-none"
      >
        <svg
          className="w-full h-full filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.65)]"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Glossy radial glass fill */}
            <radialGradient id="glassBody" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="rgba(255, 235, 240, 0.45)" />
              <stop offset="40%" stopColor="rgba(255, 105, 135, 0.25)" />
              <stop offset="85%" stopColor="rgba(244, 63, 94, 0.12)" />
              <stop offset="100%" stopColor="rgba(120, 10, 40, 0.4)" />
            </radialGradient>

            {/* Pulsing inner core gradient */}
            <radialGradient id="heartCore" cx="40%" cy="40%" r="50%">
              <stop offset="0%" stopColor="#ff4d6d" />
              <stop offset="70%" stopColor="#c9184a" />
              <stop offset="100%" stopColor="#590d22" />
            </radialGradient>

            {/* Highlight sheer gradient */}
            <linearGradient id="shimmerAngle" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.65)" stopOpacity="0.8" />
              <stop offset="35%" stopColor="rgba(255, 255, 255, 0.2)" stopOpacity="0.2" />
              <stop offset="65%" stopColor="rgba(255, 255, 255, 0)" stopOpacity="0" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.25)" stopOpacity="0.3" />
            </linearGradient>

            <clipPath id="heartClip">
              <path d="M100 170 C95 165 20 100 20 60 C20 35 40 15 65 15 C80 15 93 23 100 35 C107 23 120 15 135 15 C160 15 180 35 180 60 C180 100 105 165 100 170 Z" />
            </clipPath>
          </defs>

          {/* BACKGROUND EDGE SHINE (Double Bevel border) */}
          <path
            d="M100 172 C95 167 18 102 18 60 C18 33 38 13 65 13 C81 13 95 21 100 33 C105 21 119 13 135 13 C162 13 182 33 182 60 C182 102 105 167 100 172 Z"
            fill="none"
            stroke="url(#shimmerAngle)"
            strokeWidth="1.8"
            opacity="0.65"
            strokeLinecap="round"
          />

          {/* 1. GLASS CASING HEART */}
          <path
            d="M100 170 C95 165 20 100 20 60 C20 35 40 15 65 15 C80 15 93 23 100 35 C107 23 120 15 135 15 C160 15 180 35 180 60 C180 100 105 165 100 170 Z"
            fill="url(#glassBody)"
          />

          {/* 2. HEART CORE (Living, pulsing inner furnace) */}
          <motion.path
            d="M100 145 C97 141 45 95 45 65 C45 48 58 35 75 35 C85 35 94 40 100 48 C106 40 115 35 125 35 C142 35 155 48 155 65 C155 95 103 141 100 145 Z"
            fill="url(#heartCore)"
            animate={{
              scale: isHovered ? [0.85, 1.05, 0.88, 1.05, 0.85] : [0.9, 1.0, 0.92, 1.0, 0.9],
            }}
            transition={{
              duration: isHovered ? 0.85 : 1.7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "100px 85px" }}
          />

          {/* 3. SHIMMER SPECULAR REFLECTION (Moving shiny diagonal sweep) */}
          <g clipPath="url(#heartClip)">
            <motion.rect
              x="-150"
              y="-150"
              width="500"
              height="80"
              fill="url(#shimmerAngle)"
              transform="rotate(22 100 100)"
              animate={{
                x: [-150, 320],
              }}
              transition={{
                duration: isHovered ? 2.5 : 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                repeatDelay: 0.5,
              }}
              style={{ mixBlendMode: "overlay" }}
            />
          </g>

          {/* 4. UPPER PORTION WHITE SPECULAR HIGHLIGHT (Creates glass curvature) */}
          <path
            d="M40 55 C40 45 53 30 70 30 C72 30 75 31 75 33 C75 36 60 48 50 56 C46 59 40 58 40 55 Z"
            fill="white"
            opacity="0.38"
          />

          <path
            d="M130 30 C145 30 160 45 160 55 C160 58 154 59 150 56 C140 48 125 36 125 33 C125 31 128 30 130 30 Z"
            fill="white"
            opacity="0.25"
          />
        </svg>

        {/* Floating text badge only on hover inside heart center */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute pointer-events-none text-center bg-black/55 backdrop-blur-md px-3 py-1.5 border border-pink-400/30 rounded-full flex items-center gap-1.5 shadow-lg select-none"
              style={{ transform: "translateZ(30px)" }} // Pop forward in 3D
            >
              <span className="text-[10px] uppercase font-mono tracking-widest text-pink-300 font-bold block">
                {partnerName ? `${partnerName}'s Heartbeat` : "Love Heartbeat"}
              </span>
              <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300 animate-spin" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
