import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface FallingLeaf {
  id: number;
  x: number;
  y: number;
  rotate: number;
  scale: number;
  speedX: number;
  speedY: number;
  color: string;
}

export default function LoveTree() {
  const [fallingLeaves, setFallingLeaves] = useState<FallingLeaf[]>([]);

  // Periodically release a leaf from specific coordinates mapping to branch positions
  useEffect(() => {
    const leafSinks = [
      { x: 140, y: 70 }, // Branch left-mid
      { x: 190, y: 55 }, // Branch top-left
      { x: 260, y: 45 }, // Branch top-mid
      { x: 300, y: 70 }, // Branch top-right
      { x: 340, y: 95 }, // Branch right-mid
      { x: 220, y: 95 }, // Branch center-cluster
    ];

    const interval = setInterval(() => {
      // 55% chance to release a falling heart leaf
      if (Math.random() > 0.45) {
        const source = leafSinks[Math.floor(Math.random() * leafSinks.length)];
        const colors = ["#ff4d6d", "#ff0a54", "#ff85a1", "#f72585", "#ffb5a7"];
        
        const newLeaf: FallingLeaf = {
          id: Date.now() + Math.random(),
          x: source.x,
          y: source.y,
          rotate: Math.random() * 360,
          scale: Math.random() * 0.45 + 0.35,
          speedX: (Math.random() - 0.4) * 1.5,
          speedY: Math.random() * 1.2 + 0.8,
          color: colors[Math.floor(Math.random() * colors.length)],
        };

        setFallingLeaves((prev) => [...prev.slice(-15), newLeaf]); // Cap at 15 falling leaves at once
      }
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  // Update position of falling leaves
  useEffect(() => {
    if (fallingLeaves.length === 0) return;
    const animation = requestAnimationFrame(() => {
      setFallingLeaves((prev) =>
        prev
          .map((leaf) => ({
            ...leaf,
            y: leaf.y + leaf.speedY,
            x: leaf.x + leaf.speedX + Math.sin(leaf.y * 0.05) * 0.8, // Drifting wave
            rotate: leaf.rotate + 1.5,
          }))
          .filter((leaf) => leaf.y < 350) // Bounds of the SVG is 0 to 350
      );
    });
    return () => cancelAnimationFrame(animation);
  }, [fallingLeaves]);

  // Leaf positions on tree coordinates
  // Width: 480, Height: 350
  const treeLeaves = [
    // Left cluster
    { x: 120, y: 150, r: 8, scale: 0.8, delay: 0.1, color: "#ff4d6d" },
    { x: 135, y: 130, r: -5, scale: 0.9, delay: 0.5, color: "#ff758f" },
    { x: 115, y: 110, r: 12, scale: 0.7, delay: 1.2, color: "#f72585" },
    { x: 150, y: 100, r: -22, scale: 1.1, delay: 0.3, color: "#ff85a1" },
    { x: 130, y: 80, r: 5, scale: 0.85, delay: 1.9, color: "#ff4d6d" },
    { x: 165, y: 70, r: 15, scale: 0.75, delay: 0.7, color: "#ffccd5" },
    
    // Top-left cluster
    { x: 180, y: 110, r: -11, scale: 1.0, delay: 1.5, color: "#ff4d6d" },
    { x: 175, y: 80, r: 24, scale: 0.8, delay: 0.4, color: "#ff758f" },
    { x: 195, y: 55, r: -8, scale: 1.15, delay: 2.2, color: "#ff0a54" },
    { x: 210, y: 75, r: 18, scale: 0.9, delay: 1.1, color: "#ff0054" },

    // Middle/Center top cluster
    { x: 220, y: 95, r: -14, scale: 0.8, delay: 0.8, color: "#ffb5a7" },
    { x: 235, y: 70, r: 5, scale: 1.0, delay: 1.7, color: "#f72585" },
    { x: 240, y: 110, r: 22, scale: 0.7, delay: 0.2, color: "#ff85a1" },
    { x: 250, y: 85, r: -30, scale: 1.2, delay: 2.5, color: "#ff4d6d" },
    { x: 260, y: 45, r: 10, scale: 0.95, delay: 0.6, color: "#ffccd5" },
    { x: 275, y: 65, r: -15, scale: 0.85, delay: 1.4, color: "#ff758f" },

    // Right cluster
    { x: 285, y: 95, r: 27, scale: 1.05, delay: 1.9, color: "#ff0a54" },
    { x: 300, y: 70, r: -18, scale: 0.9, delay: 0.3, color: "#ff4d6d" },
    { x: 310, y: 115, r: 12, scale: 0.8, delay: 1.0, color: "#f72585" },
    { x: 320, y: 90, r: -5, scale: 1.1, delay: 2.1, color: "#ff85a1" },
    { x: 335, y: 130, r: 22, scale: 0.75, delay: 0.5, color: "#ffb5a7" },
    { x: 350, y: 110, r: -12, scale: 0.9, delay: 1.6, color: "#ff4d6d" },
    { x: 360, y: 140, r: 18, scale: 0.8, delay: 0.9, color: "#ff758f" },
  ];

  // Specific red/pink flashing heart light ornaments
  const treeLights = [
    { x: 160, y: 125, color: "#ff0054" },
    { x: 215, y: 115, color: "#ff758f" },
    { x: 270, y: 105, color: "#ffebd5" },
    { x: 310, y: 135, color: "#f72585" },
    { x: 240, y: 60, color: "#ff0a54" },
  ];

  return (
    <div className="relative w-full max-w-[480px] h-[340px] mx-auto select-none mt-auto overflow-visible mb-[-2px]">
      {/* Absolute floating leaf debris layer inside container bounds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-25">
        <AnimatePresence>
          {fallingLeaves.map((leaf) => (
            <motion.div
              key={leaf.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              className="absolute pointer-events-none filter drop-shadow-[0_2px_4px_rgba(244,63,94,0.3)]"
              style={{
                left: leaf.x,
                top: leaf.y,
                transform: `scale(${leaf.scale}) rotate(${leaf.rotate}deg)`,
                color: leaf.color,
              }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <svg
        className="w-full h-full overflow-visible"
        viewBox="0 0 480 350"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Bark texture gradient */}
          <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3d1e2b" />
            <stop offset="60%" stopColor="#250d18" />
            <stop offset="100%" stopColor="#12030a" />
          </linearGradient>

          {/* Golden bark accent */}
          <linearGradient id="glowingGrip" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#7c1e34" />
            <stop offset="100%" stopColor="#9a1f40" />
          </linearGradient>

          {/* Ground dust glow */}
          <radialGradient id="groundGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(244, 63, 94, 0.15)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>

        {/* Ambient Ground Glow base */}
        <ellipse cx="240" cy="315" rx="160" ry="25" fill="url(#groundGlow)" />

        {/* 1. MAIN BARK & BRANCH STRUCTURE (Whimsical Art-Nouveau branches) */}
        <path
          d="M 230 330 
             C 230 310, 205 280, 205 250 
             C 205 230, 180 200, 155 185
             C 145 180, 130 185, 125 180
             C 120 175, 125 165, 135 170
             C 155 178, 185 190, 210 215
             C 215 220, 220 200, 220 180
             C 220 145, 185 125, 160 115
             C 150 110, 140 120, 135 110
             C 130 100, 145 100, 155 105
             C 185 118, 225 140, 225 175
             C 230 175, 235 140, 240 125
             C 245 110, 230 85, 215 75
             C 210 70, 220 62, 225 65
             C 240 78, 255 100, 255 128
             C 255 140, 260 145, 265 145
             C 265 115, 280 90, 295 72
             C 300 65, 308 72, 303 78
             C 290 95, 275 120, 275 155
             C 280 155, 290 175, 300 175
             C 315 175, 345 148, 360 140
             C 368 135, 375 145, 365 150
             C 345 160, 315 190, 305 198
             C 300 202, 270 215, 265 240
             C 265 270, 250 310, 250 330
             Z"
          fill="url(#trunkGrad)"
          stroke="#12030a"
          strokeWidth="1.5"
          filter="drop-shadow(0 3px 5px rgba(0,0,0,0.5))"
        />

        {/* Accent Root Lines */}
        <path
          d="M 224 330 C 224 315, 235 290, 238 270"
          fill="none"
          stroke="url(#glowingGrip)"
          strokeWidth="2.5"
          opacity="0.35"
        />

        <path
          d="M 248 330 C 248 318, 242 300, 246 280"
          fill="none"
          stroke="url(#glowingGrip)"
          strokeWidth="2"
          opacity="0.3"
        />

        {/* 2. CHERRY FLIGHT/GLOW LIGHT ORNAMENTS (Blinking red neon buds) */}
        {treeLights.map((light, i) => (
          <motion.g key={i}>
            {/* Soft outer blink aura */}
            <motion.circle
              cx={light.x}
              cy={light.y}
              r="6"
              fill={light.color}
              animate={{ opacity: [0.15, 0.75, 0.15] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
              className="mix-blend-screen filter blur-[2px]"
            />
            
            {/* Sharp inner heart bud detail */}
            <path
              d={`M ${light.x} ${light.y + 4} 
                  C ${light.x - 3} ${light.y + 1}, ${light.x - 4} ${light.y - 1}, ${light.x - 4} ${light.y - 3}
                  C ${light.x - 4} ${light.y - 5}, ${light.x - 2} ${light.y - 6}, ${light.x} ${light.y - 4}
                  C ${light.x + 2} ${light.y - 6}, ${light.x + 4} ${light.y - 5}, ${light.x + 4} ${light.y - 3}
                  C ${light.x + 4} ${light.y - 1}, ${light.x + 3} ${light.y + 1}, ${light.x} ${light.y + 4} Z`}
              fill={light.color}
              className="filter drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]"
            />
          </motion.g>
        ))}

        {/* 3. HEART SHAPED SWAYING LEAVES (Staggered wind swaying) */}
        {treeLeaves.map((leaf, index) => {
          return (
            <motion.g
              key={index}
              transform-origin={`${leaf.x} px ${leaf.y} px`}
              animate={{
                // Swaying rotation centered at the leaf branch joint
                rotate: [leaf.r - 5, leaf.r + 5, leaf.r - 5],
                y: [0, 1.5, -1, 0],
              }}
              transition={{
                duration: 2.8 + (index % 3) * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: leaf.delay,
              }}
              style={{
                transformOrigin: `${leaf.x}px ${leaf.y}px`,
              }}
            >
              {/* Double shadow for 3D leaf depth */}
              <motion.path
                d={`M ${leaf.x} ${leaf.y + 12} 
                    C ${leaf.x - 9} ${leaf.y + 5}, ${leaf.x - 11} ${leaf.y - 1}, ${leaf.x - 9} ${leaf.y - 6}
                    C ${leaf.x - 8} ${leaf.y - 10}, ${leaf.x - 4} ${leaf.y - 11}, ${leaf.x} ${leaf.y - 6}
                    C ${leaf.x + 4} ${leaf.y - 11}, ${leaf.x + 8} ${leaf.y - 10}, ${leaf.x + 9} ${leaf.y - 6}
                    C ${leaf.x + 11} ${leaf.y - 1}, ${leaf.x + 9} ${leaf.y + 5}, ${leaf.x} ${leaf.y + 12} Z`}
                fill={leaf.color}
                stroke="rgba(0,0,0,0.15)"
                strokeWidth="0.5"
                className="filter drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)] cursor-pointer"
                style={{
                  transform: `scale(${leaf.scale})`,
                  transformOrigin: `${leaf.x}px ${leaf.y}px`,
                }}
                whileHover={{ scale: leaf.scale * 1.25, fill: "#ff0054" }}
              />
            </motion.g>
          );
        })}

        {/* Tree Root Accents at soil bottom */}
        <path
          d="M 200 325 C 210 328, 222 328, 230 330 C 235 330, 245 328, 255 325 C 265 328, 275 329, 280 328"
          fill="none"
          stroke="#1c0712"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
