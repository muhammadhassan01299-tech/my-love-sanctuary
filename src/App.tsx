import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Sparkles, 
  ChevronDown, 
  Star, 
  Calendar, 
  Users, 
  Quote, 
  Music,
  UserCheck,
  Camera,
  Trash2,
  Upload
} from "lucide-react";

import LockScreen from "./components/LockScreen";
import WishWindow from "./components/WishWindow";
import FallingPetals from "./components/FallingPetals";
import GlassyHeart from "./components/GlassyHeart";
import LoveTree from "./components/LoveTree";
import AudioPlayer from "./components/AudioPlayer";

type AppStage = "LOCK" | "WISH_POPUP" | "MAIN";

interface TwinkleStar {
  id: number;
  top: number;
  left: number;
  size: number;
  delay: number;
  color: string;
}

export default function App() {
  const [stage, setStage] = useState<AppStage>("LOCK");
  const [stars, setStars] = useState<TwinkleStar[]>([]);
  
  // Dynamic names and picture uploads
  const [partnerName, setPartnerName] = useState<string>(() => localStorage.getItem("loved_name") || "");
  const [couplePhoto, setCouplePhoto] = useState<string>(() => {
    try {
      return localStorage.getItem("couple_photo") || "";
    } catch {
      return "";
    }
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Interactive "Do you love me" button states
  const [noBtnOffset, setNoBtnOffset] = useState({ x: 0, y: 0 });
  const [noTries, setNoTries] = useState(0);
  const [yesSelected, setYesSelected] = useState(false);
  const [showVowLetter, setShowVowLetter] = useState(false);

  // Picture upload helper
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size first -> try to keep it under 3MB to fit safely
    if (file.size > 3 * 1024 * 1024) {
      alert("Please upload a picture smaller than 3MB for optimal experience! 💕");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64String = event.target?.result as string;
      if (base64String) {
        setCouplePhoto(base64String);
        try {
          localStorage.setItem("couple_photo", base64String);
        } catch (err) {
          console.warn("Storage item quota reached, operating in temporary state.", err);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCouplePhoto("");
    try {
      localStorage.removeItem("couple_photo");
    } catch (err) {}
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Generate background celestial twinkling stars on mount
  useEffect(() => {
    const starList: TwinkleStar[] = [];
    const colors = ["#fce7f3", "#fdf2f8", "#fbcfe8", "#ffe4e6", "#fef3c7"]; // Pink blush, gold, warm white
    for (let i = 0; i < 50; i++) {
      starList.push({
        id: i,
        top: Math.random() * 95,
        left: Math.random() * 98,
        size: Math.random() * 2.5 + 1,
        delay: Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    setStars(starList);
  }, []);

  // Soft tone trigger for main page scroll reveals
  const playGlassNote = (freq: number) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch (e) {}
  };

  // Playful teleport for the "NO" button when she tries to click/hover
  const handleNoButtonAvoidance = () => {
    const randomRange = 140; // Max distance to jump
    const nextX = (Math.random() - 0.5) * randomRange * 2;
    const nextY = (Math.random() - 0.5) * randomRange * 1.5;
    
    // Play a tiny, cute retro escape chime
    playGlassNote(600 + Math.random() * 400);

    setNoBtnOffset({ x: nextX, y: nextY });
    setNoTries((prev) => prev + 1);
  };

  const handleYesClick = () => {
    // Triumphant love chime arpeggio
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        const ctx = new AudioContextClass();
        const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98]; // C5 E5 G5 C6 E6 G6
        freqs.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
          gain.gain.setValueAtTime(0, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + i * 0.08 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.08 + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + i * 0.08);
          osc.stop(ctx.currentTime + i * 0.08 + 0.45);
        });
      }
    } catch (e) {}

    setYesSelected(true);
    setShowVowLetter(true);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0d0221] text-pink-100 overflow-x-hidden smooth-scroll selection:bg-[#ff4d6d] selection:text-white border-[12px] border-[#2d1b4d]">
      
      {/* 1. BACKGROUND TWINKLING STARS & COMETS */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Editorial Grid Overlay */}
        <div className="absolute inset-0 opacity-25 editorial-grid pointer-events-none" />

        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full star-twinkle"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: star.size,
              height: star.size,
              backgroundColor: star.color,
              boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}

        {/* Ambient Nebula Fog lights */}
        <div className="absolute top-[10%] right-[5%] w-[45vw] h-[45vw] rounded-full bg-[#ff4d6d]/5 blur-[130px]" />
        <div className="absolute bottom-[20%] left-[5%] w-[50vw] h-[50vw] rounded-full bg-[#c9184a]/5 blur-[140px]" />
      </div>

      {/* 2. DONT KILL THE MOOD: CONTINUOUS CHERRY BLOSSOMS (Runs past PIN screen as well) */}
      {stage !== "LOCK" && <FallingPetals />}

      {/* 3. FLOATING MUSIC BOX CONTROLLER */}
      {stage === "MAIN" && <AudioPlayer />}

      <AnimatePresence mode="wait">
        {/* ================= STAGE 1: SECURE PIN LOCK ================= */}
        {stage === "LOCK" && (
          <motion.div
            key="lock-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6 }}
            className="z-50 relative"
          >
            <LockScreen onUnlock={(name) => {
              setPartnerName(name);
              localStorage.setItem("loved_name", name);
              setStage("WISH_POPUP");
            }} />
          </motion.div>
        )}

        {/* ================= STAGE 2: THE WISH LETTER ================= */}
        {stage === "WISH_POPUP" && (
          <motion.div
            key="wish-window"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="z-45 relative"
          >
            <WishWindow onContinue={() => setStage("MAIN")} partnerName={partnerName} />
          </motion.div>
        )}

        {/* ================= STAGE 3: THE MAIN ROMANTIC PAGE ================= */}
        {stage === "MAIN" && (
          <motion.div
            key="main-journey"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative z-10 w-full flex flex-col items-center"
          >
            
            {/* ====== FOLD 1: THE GLOSS HEART HERO ====== */}
            <section className="min-h-screen w-full flex flex-col items-center justify-center relative px-4 text-center">
              
              {/* Glass Header Info */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-8"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2d1b4d] bg-[#ff4d6d]/5 mb-4 text-[10px] font-sans tracking-[0.3em] uppercase font-bold text-[#ff758f]">
                  <Star className="w-3 h-3 text-amber-300 fill-amber-300 animate-spin [animation-duration:8s]" />
                  A Celestial Token
                  <Star className="w-3 h-3 text-[#ff4d6d] fill-[#ff4d6d] animate-pulse" />
                </div>
                
                <h2 className="font-serif text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-[#ff4d6d] drop-shadow-[0_2px_15px_rgba(251,113,133,0.3)] capitalize">
                  My Dear {partnerName}
                </h2>
                
                <p className="text-[#ffb3c1] font-sans italic text-sm md:text-base tracking-wide max-w-sm mx-auto mt-4 leading-relaxed">
                  Every star in my night sky shines brighter because you are in my life. ✨
                </p>
              </motion.div>

              {/* Spectacular pulsating 3D glass heart */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 80, delay: 0.5 }}
                className="my-5"
              >
                <GlassyHeart partnerName={partnerName} />
              </motion.div>

              {/* Heart Subtitles */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 1 }}
                className="text-[10px] font-sans text-[#ff758f] uppercase tracking-[0.3em] flex items-center gap-1.5 mt-2"
              >
                🖱️ Hover to pulse &bull; Click to burst sparkles
              </motion.p>

              {/* Bouncing Scroll Down indicator */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 flex flex-col items-center gap-1 text-[#ff758f]/50 cursor-pointer hover:text-[#ff758f] transition-colors"
                onClick={() => {
                  window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
                  playGlassNote(523.25);
                }}
              >
                <span className="text-[9px] font-sans tracking-[0.25em] uppercase font-bold text-[#ffb3c1]">
                  Scroll for surprise
                </span>
                <ChevronDown className="w-4 h-4 text-[#ff4d6d]" />
              </motion.div>
            </section>

            {/* ====== FOLD 2: ROMANTIC MILESTONES & LETTERS (Scroll Reveal) ====== */}
            <section className="py-24 max-w-2xl w-full px-6 flex flex-col gap-12 relative">
              <div className="absolute top-0 right-0 w-44 h-44 bg-[#ff4d6d]/5 rounded-full blur-[80px]" />
              <div className="absolute bottom-0 left-0 w-44 h-44 bg-purple-500/5 rounded-full blur-[80px]" />

              {/* Milestone 1: Our Day Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="p-8 rounded-lg border border-[#2d1b4d] bg-[#0d0221] shadow-[0_10px_30px_rgba(0,0,0,0.3)] group hover:border-[#ff4d6d]/40 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-[#ff4d6d]/5 p-4 rounded-bl-lg border-l border-b border-[#2d1b4d] text-[#ff4d6d]">
                  <Calendar className="w-5 h-5" />
                </div>
                
                <span className="font-sans text-[10px] tracking-widest text-[#ff758f] font-bold block mb-2">
                  OUR SPECIAL MOMENT &bull; ALWAYS
                </span>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 group-hover:text-[#ff758f] transition-colors">
                  A Day Sealed in Time
                </h3>
                <p className="text-[#f8edeb]/80 leading-relaxed font-sans text-sm md:text-base">
                  There are dates that sit quietly, and dates that change the very rotation of our planets. Our paths crossing was a celestial alignment, spelling out "{partnerName}" across every page of my dreams. You are the perfect answer to every riddle my heart has ever asked.
                </p>
              </motion.div>

              {/* Milestone 2: Heart Quote */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="px-6 py-8 border-l-2 border-[#ff4d6d] italic flex flex-col gap-3 relative"
              >
                <Quote className="w-8 h-8 text-[#ff4d6d]/20 absolute -left-1 -top-4" />
                <p className="font-serif text-xl text-[#ffb3c1] tracking-wide leading-relaxed pl-4">
                  "If you live to be a hundred, I want to live to be a hundred minus one day, so I never have to live a single day without you, {partnerName}."
                </p>
                <span className="font-sans text-[9px] uppercase tracking-widest text-[#ff758f]/70 block mt-1 pl-4">
                  &mdash; Under Writing of Eternal Love
                </span>
              </motion.div>

              {/* Milestone 3: Radiant Star Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="p-8 rounded-lg border border-[#2d1b4d] bg-[#0d0221] shadow-[0_10px_30px_rgba(0,0,0,0.3)] group hover:border-[#ff4d6d]/40 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-[#ff4d6d]/5 p-4 rounded-bl-lg border-l border-b border-[#2d1b4d] text-[#ff4d6d]">
                  <Users className="w-5 h-5 animate-pulse" />
                </div>
                
                <span className="font-sans text-[10px] tracking-widest text-[#ff758f] font-bold block mb-2">
                  TO MY HEARTBEAT
                </span>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 group-hover:text-[#ff758f] transition-colors">
                  Completing My Cosmos
                </h3>
                <p className="text-[#f8edeb]/80 leading-relaxed text-sm md:text-base">
                  Every moment of laughter we share is preserved in a crystal bottle of memories. Your eyes contain a constellation of stars that look so gorgeous, and being next to you is the only place my heart feels completely at rest. Happy Special Day, my love.
                </p>
              </motion.div>

              {/* Milestone 4 (Dynamic Interactive Option): Polaroid Capture Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative p-6 pb-10 rounded-lg border border-[#2d1b4d] bg-[#12052b] shadow-[0_15px_35px_rgba(0,0,0,0.4)] group hover:border-[#ff4d6d]/40 transition-all duration-300 w-full max-w-sm mx-auto text-center rotate-1 hover:rotate-0"
              >
                {/* Tape accent element on top of Polaroid */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#ff4d6d]/10 border-b border-pink-400/20 backdrop-blur-sm shadow z-20 pointer-events-none" />
                
                {/* Image Canvas Box */}
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full aspect-square bg-[#0a0118] border border-[#2c1b4d] rounded-sm flex flex-col items-center justify-center relative overflow-hidden group/pic cursor-pointer"
                >
                  {couplePhoto ? (
                    <>
                      <img 
                        src={couplePhoto} 
                        alt="Our Memory" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/pic:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      {/* Interactive Edit / Trash hovering controls */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/pic:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        <button 
                          onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                          className="p-2.5 rounded-full bg-[#ff4d6d] text-white hover:bg-[#ff758f] transition-colors shadow focus:outline-none"
                        >
                          <Camera className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={removePhoto}
                          className="p-2.5 rounded-full bg-stone-900 border border-white/10 text-rose-400 hover:text-rose-300 transition-colors shadow focus:outline-none"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="p-6 flex flex-col items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-[#ff4d6d]/10 flex items-center justify-center mb-4 border border-[#ff4d6d]/25 group-hover/pic:scale-110 transition-transform">
                        <Camera className="w-8 h-8 text-[#ff4d6d]" />
                      </div>
                      <span className="text-xs text-[#ffb3c1] font-sans font-bold tracking-wider block">
                        ADD PHOTO 📸
                      </span>
                      <span className="text-[10px] text-[#ff758f]/60 font-sans mt-1">
                        Click to add our sweet pic
                      </span>
                    </div>
                  )}
                </div>

                {/* Hand-written styled caption at bottom */}
                <div className="mt-5 text-center px-2">
                  <p className="font-serif italic text-base text-[#ffb3c1] tracking-wide">
                    "Together under the same stars..."
                  </p>
                  <p className="font-sans text-[10px] tracking-widest text-[#ff758f] uppercase font-bold mt-2">
                    YOU & {partnerName || "ME"} FOREVER 💕
                  </p>
                </div>

                {/* Hidden File input */}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handlePhotoUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
              </motion.div>
            </section>

            {/* ====== FOLD 3: DYNAMIC "DO YOU LOVE ME?" SCROLL GLOW TEXT FOLD ====== */}
            <section className="py-24 w-full flex flex-col items-center justify-center relative px-4 overflow-visible">
              
              {/* Bounding Background Glow circles */}
              <div className="absolute -top-[10%] left-1/2 -translate-x-1/2 w-[380px] h-[380px] bg-[#ff4d6d]/10 rounded-full blur-[100px] pointer-events-none" />

              {/* Main fading beautiful text wrapper */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1 }}
                className="text-center max-w-xl flex flex-col items-center "
              >
                {/* Visual heart glow ornament */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="mb-4 text-rose-500 filter drop-shadow-[0_0_8px_rgb(244,63,94)]"
                >
                  <Heart className="w-8 h-8 fill-rose-600" />
                </motion.div>

                {/* Glowing Core Text */}
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-[#ffb3c1] to-[#ff4d6d] filter drop-shadow-[0_0_12px_rgba(251,113,133,0.5)] leading-tight select-none px-2 mb-1">
                  Do you love me, my dear? 💕
                </h2>

                <p className="text-[#ff758f]/70 font-sans text-[10px] uppercase tracking-widest mb-12 mt-3">
                  A sincere query from my heart...
                </p>

                {/* Interactive Yes / No Game keys */}
                {!yesSelected ? (
                  <div className="relative w-full min-h-[160px] flex items-center justify-center gap-6">
                    {/* Pulsing BIG YES BUTTON */}
                    <motion.button
                      onClick={handleYesClick}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      animate={{
                        boxShadow: [
                          "0 0 10px rgba(255,77,109,0.3)",
                          "0 0 25px rgba(255,77,109,0.65)",
                          "0 0 10px rgba(255,77,109,0.3)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="px-8 py-4 rounded-lg bg-gradient-to-r from-[#ff4d6d] via-[#ff758f] to-amber-500 text-white font-sans font-bold tracking-widest text-sm uppercase relative overflow-hidden outline-none cursor-pointer"
                    >
                      {/* Sheen glaze overlay */}
                      <span className="absolute inset-x-0 top-0 h-1/2 bg-white/10 rounded-t-lg" />
                      YES, I DO! 💖
                    </motion.button>

                    {/* ESCAPING PLAYFUL NO BUTTON */}
                    <motion.button
                      animate={noBtnOffset}
                      onPointerOver={handleNoButtonAvoidance}
                      onClick={handleNoButtonAvoidance}
                      transition={{ type: "spring", stiffness: 220, damping: 18 }}
                      className="px-6 py-3.5 rounded-lg border border-[#2d1b4d] bg-transparent hover:bg-[#ff4d6d]/10 active:bg-rose-500/[0.1] text-[#ffb3c1] font-sans font-semibold tracking-wider text-xs uppercase outline-none"
                    >
                      {noTries >= 6 ? "WAIT, TRICKY! 💔" : noTries >= 3 ? "NO... WAIT" : "No... 💔"}
                    </motion.button>
                  </div>
                ) : (
                  /* GORGEOUS SUCCESS EXPLOSION */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center"
                  >
                    <div className="flex items-center gap-2 text-[#ff4d6d] font-bold mb-5 font-serif text-2xl animate-pulse">
                      <Sparkles className="w-5 h-5 text-amber-300 select-none" />
                      YAY! My heart is full of joy! 💕
                      <Sparkles className="w-5 h-5 text-amber-300 select-none" />
                    </div>

                    {/* Vow Confirmation Button */}
                    <motion.button
                      onClick={() => {
                        playGlassNote(1046.50);
                        setShowVowLetter(true);
                      }}
                      whileHover={{ scale: 1.05 }}
                      className="px-6 py-3.5 rounded-lg bg-[#ff4d6d] text-white font-sans text-xs tracking-wider uppercase font-bold text-center border border-[#ff758f] cursor-pointer"
                    >
                      Click here for my endless vow letter 💌
                    </motion.button>
                  </motion.div>
                )}
              </motion.div>
            </section>

            {/* ====== FOLD 4: THE ANCHOR VIRAL LOVE TREE ====== */}
            <section className="w-full flex flex-col items-center mt-auto justify-end relative z-20 select-none overflow-visible">
              
              <div className="text-center mb-6 px-4">
                <span className="text-[10px] font-sans tracking-[0.3em] text-[#ff758f] font-bold uppercase block mb-1">
                  The Viral Instagram
                </span>
                <h3 className="font-serif text-3xl font-bold text-white">
                  Swinging Love Tree
                </h3>
                <p className="text-[10px] font-sans text-[#ffb3c1]/60 mt-2 max-w-[280px]">
                  Leaves gently sway in the cosmic wind. Click them to make them pulse! 🌸
                </p>
              </div>

              {/* The gorgeous vector-styled heart tree in bottom */}
              <LoveTree />
            </section>

          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= FINAL SUCCESS MODE: VOW LETTERS CAROUSEL MODAL ================= */}
      <AnimatePresence>
        {showVowLetter && (
          <div className="fixed inset-0 min-h-screen w-full flex items-center justify-center bg-[#0d0221]/95 backdrop-blur-xl z-[100] px-4 select-none overflow-hidden border-[12px] border-[#2d1b4d]">
            <div className="absolute inset-0 pointer-events-none z-0">
              {/* Explosion floating hearts */}
              {Array.from({ length: 15 }).map((_, i) => {
                const colors = ["text-rose-500", "text-pink-400", "text-[#ff4d6d]"];
                return (
                  <motion.div
                    key={i}
                    initial={{ y: "110vh", opacity: 0, scale: 0 }}
                    animate={{
                      y: "-10vh",
                      x: `${(Math.sin(i) * 50) - 25}vw`,
                      opacity: [0, 0.9, 0],
                      scale: [0.5, 1.5, 0.5],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 4,
                      repeat: Infinity,
                      delay: i * 0.25,
                    }}
                    className={`absolute filter drop-shadow-[0_0_8px_currentColor] ${
                      colors[i % 3]
                    }`}
                    style={{ left: `${Math.random() * 85 + 5}%` }}
                  >
                    <Heart className="w-10 h-10 fill-current" />
                  </motion.div>
                );
              })}
            </div>

            {/* Main scroll-ready gorgeous glass envelope popup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-lg w-full p-8 md:p-10 rounded-lg border border-[#2d1b4d] bg-[#0d0221] text-center shadow-[0_25px_60px_rgba(0,0,0,0.8)] z-10"
            >
              {/* Gold Top Border */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-[#ff4d6d] to-rose-500 rounded-t-lg" />

              <div className="flex justify-center items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-amber-300 fill-amber-300 animate-spin" />
                <span className="font-sans text-xs tracking-widest text-[#ff758f] font-bold uppercase">
                  UNLOCKED VOW LETTER
                </span>
                <Sparkles className="w-5 h-5 text-[#ff4d6d] fill-[#ff4d6d] animate-pulse" />
              </div>

              {/* Success heading */}
              <h3 className="font-serif text-4xl text-transparent bg-clip-text bg-gradient-to-b from-white to-[#ff4d6d] mt-2 mb-4 font-bold">
                My Promise of Forever 💍
              </h3>

              {/* Romantic script message */}
              <div className="max-h-[320px] overflow-y-auto pr-1 text-left my-4 custom-scrollbar smooth-scroll p-1 font-serif text-base text-[#f8edeb]/90 leading-relaxed tracking-wider text-center flex flex-col gap-4">
                <p className="italic font-semibold text-[#ffb3c1]">
                  "I knew in my heart you would say YES! You have made me the happiest person in the entire universe! 💕"
                </p>
                <p>
                  Every star in the night sky shines just for you, {partnerName}. This website is a tiny token of my infinite dedication to you. I promise to cherish our laughs, be your warm safety under cold winds, and love you stronger with each passing heartbeat. 🌹
                </p>
                <p className="font-serif italic text-2xl text-amber-300">
                  "I love you to the moon and back, now, and for all my eternities." ❤️
                </p>
              </div>

              {/* Heart Signature */}
              <div className="flex flex-col items-[#ff4d6d] gap-1.5 mt-8 border-t border-[#2d1b4d] pt-6 flex-col">
                <Heart className="w-6 h-6 text-[#ff4d6d] fill-[#ff4d6d] animate-pulse mx-auto" />
                <span className="text-[10px] font-sans tracking-widest text-[#ff758f] uppercase font-semibold text-center block">
                  Yours, Lovingly &bull; Forever
                </span>
              </div>

              {/* Close Button overlay */}
              <button
                onClick={() => {
                  playGlassNote(440);
                  setShowVowLetter(false);
                }}
                className="mt-6 font-sans text-[10px] tracking-widest font-bold text-[#ff758f]/70 uppercase hover:text-white transition-colors cursor-pointer"
              >
                [ Keep Browsing the Sanctuary ]
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
