import { useState, useEffect, useRef } from "react";
import { Music, Volume2, VolumeX, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Beautiful simple melody synthesizer notes & durations for Canon in D (Music Box style)
// A list of notes representing frequencies (Hz) and step durations
const MELODY = [
  { note: 587.33, dur: 4 }, // D5
  { note: 440.00, dur: 4 }, // A4
  { note: 493.88, dur: 4 }, // B4
  { note: 369.99, dur: 4 }, // F#4
  { note: 392.00, dur: 4 }, // G4
  { note: 293.66, dur: 4 }, // D4
  { note: 392.00, dur: 4 }, // G4
  { note: 440.00, dur: 4 }, // A4

  // Next octaves / fast runs
  { note: 587.33, dur: 2 }, { note: 659.25, dur: 2 }, // D5 E5
  { note: 698.46, dur: 2 }, { note: 587.33, dur: 2 }, // F#5 D5 (adjusted for scale)
  { note: 493.88, dur: 2 }, { note: 587.33, dur: 2 }, // B4 D5
  { note: 440.00, dur: 2 }, { note: 392.00, dur: 2 }, // A4 G4
  { note: 392.00, dur: 2 }, { note: 493.88, dur: 2 }, // G4 B4
  { note: 587.33, dur: 2 }, { note: 440.00, dur: 2 }, // D5 A4
  { note: 392.00, dur: 2 }, { note: 349.23, dur: 2 }, // G4 F4
  { note: 440.00, dur: 4 },                          // A4
];

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const nextNoteTimeRef = useRef(0);
  const noteIndexRef = useRef(0);
  const timerIdRef = useRef<number | null>(null);

  // Stop synthetic audio when component unmounts
  useEffect(() => {
    return () => {
      stopMusic();
    };
  }, []);

  const initAudio = () => {
    if (audioCtxRef.current) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtxRef.current = new AudioContextClass();
    }
  };

  const playMusicBoxTone = (freq: number, time: number, duration: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    // Create bell chime nodes
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator(); // Sub-harmonics for depth
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, time);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 0.5, time); // Sub-octave warm support

    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(0.05, time + 0.03); // Soft tactile transient attack
    gainNode.gain.exponentialRampToValueAtTime(0.0001, time + duration - 0.05); // Elegant decay list is 0.0001 to avoid clicks

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, time); // Keeps sound warm and round like high-end wood music box

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start(time);
    osc1.stop(time + duration);

    osc2.start(time);
    osc2.stop(time + duration);
  };

  const scheduleNextNote = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const tempoStep = 0.28; // Speed coefficient of arpeggio segments
    while (nextNoteTimeRef.current < ctx.currentTime + 0.1) {
      const currentMelodyItem = MELODY[noteIndexRef.current];
      const noteDuration = currentMelodyItem.dur * tempoStep;

      playMusicBoxTone(currentMelodyItem.note, nextNoteTimeRef.current, noteDuration);

      // Advance schedule timer
      nextNoteTimeRef.current += noteDuration;

      // Loop sequence
      noteIndexRef.current = (noteIndexRef.current + 1) % MELODY.length;
    }

    // Schedule next polling
    timerIdRef.current = window.setTimeout(scheduleNextNote, 50);
  };

  const startMusic = () => {
    initAudio();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    if (ctx.state === "suspended") {
      ctx.resume();
    }

    nextNoteTimeRef.current = ctx.currentTime + 0.05;
    setIsPlaying(true);
    scheduleNextNote();
  };

  const stopMusic = () => {
    setIsPlaying(false);
    if (timerIdRef.current) {
      clearTimeout(timerIdRef.current);
      timerIdRef.current = null;
    }
  };

  const toggleMusic = () => {
    try {
      if (isPlaying) {
        stopMusic();
      } else {
        startMusic();
      }
    } catch (err) {}
  };

  return (
    <div className="fixed top-4 right-4 z-40">
      <motion.button
        onClick={toggleMusic}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-white/10 backdrop-blur-md transition-all shadow-[0_4px_15px_rgba(0,0,0,0.3)] relative overflow-hidden group ${
          isPlaying
            ? "bg-gradient-to-r from-pink-500/20 via-rose-500/20 to-purple-500/20 border-pink-500/30"
            : "bg-white/[0.04]"
        }`}
      >
        <div className="relative">
          {isPlaying ? (
            <>
              {/* Dynamic blinking audio waves visualizer blocks */}
              <div className="flex items-center gap-[2.5px] h-4 w-4 justify-center">
                <span className="w-[2px] bg-pink-400 rounded-full animate-music-bar-1 h-3" />
                <span className="w-[2px] bg-rose-400 rounded-full animate-music-bar-2 h-4" />
                <span className="w-[2px] bg-purple-400 rounded-full animate-music-bar-3 h-2" />
              </div>
            </>
          ) : (
            <Music className="w-4 h-4 text-pink-300" />
          )}
        </div>

        <span className="text-xs font-mono font-bold tracking-widest text-pink-100 uppercase select-none">
          {isPlaying ? "MELODY: ON" : "PLAY MELODY"}
        </span>

        {isPlaying ? (
          <Volume2 className="w-3.5 h-3.5 text-pink-200 animate-pulse ml-0.5" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-pink-300/60 ml-0.5" />
        )}

        {/* Ambient border sweep */}
        {isPlaying && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        )}
      </motion.button>

      {/* Embedded visual styles for audio equalizer animations */}
      <style>{`
        @keyframes music-bar-1 {
          0%, 100% { height: 4px; }
          50% { height: 12px; }
        }
        @keyframes music-bar-2 {
          0%, 100% { height: 16px; }
          50% { height: 6px; }
        }
        @keyframes music-bar-3 {
          0%, 100% { height: 8px; }
          50% { height: 14px; }
        }
        .animate-music-bar-1 { animation: music-bar-1 0.75s infinite ease-in-out; }
        .animate-music-bar-2 { animation: music-bar-2 0.75s infinite ease-in-out 0.25s; }
        .animate-music-bar-3 { animation: music-bar-3 0.75s infinite ease-in-out 0.5s; }
      `}</style>
    </div>
  );
}
