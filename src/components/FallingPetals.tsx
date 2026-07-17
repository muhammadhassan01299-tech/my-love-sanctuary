import { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  opacity: number;
  phase: number;
  phaseSpeed: number;
}

const PETAL_COLORS = [
  "rgba(255, 77, 109, 0.7)",  // Deep rose
  "rgba(255, 182, 193, 0.75)", // Light cherry blossom
  "rgba(255, 0, 84, 0.65)",    // Vivid crimson
  "rgba(224, 176, 255, 0.7)",  // Mauve / Light magenta
  "rgba(255, 245, 245, 0.8)",  // Pure snowy blush
  "rgba(186, 104, 200, 0.65)", // Purple rose
];

export default function FallingPetals() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, vx: 0, vy: 0, lastX: 0, lastY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let petals: Petal[] = [];
    const maxPetals = 85;

    // Track mouse movement for wind force
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const last = mouseRef.current;
      const vx = x - last.lastX;
      const vy = y - last.lastY;

      mouseRef.current = {
        x,
        y,
        vx: Math.max(-10, Math.min(10, vx * 0.5)),
        vy: Math.max(-10, Math.min(10, vy * 0.5)),
        lastX: x,
        lastY: y,
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const y = e.touches[0].clientY - rect.top;
      
      const last = mouseRef.current;
      const vx = x - last.lastX;
      const vy = y - last.lastY;

      mouseRef.current = {
        x,
        y,
        vx: Math.max(-10, Math.min(10, vx * 0.5)),
        vy: Math.max(-10, Math.min(10, vy * 0.5)),
        lastX: x,
        lastY: y,
      };
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove);

    // Resize Observer for robust responsiveness
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        canvas.width = entry.contentRect.width;
        canvas.height = entry.contentRect.height;
        initPetals();
      }
    });

    resizeObserver.observe(canvas.parentElement || document.body);

    const createPetal = (isOnStart = false): Petal => {
      const width = canvas.width || window.innerWidth;
      const height = canvas.height || window.innerHeight;
      return {
        x: Math.random() * width,
        y: isOnStart ? Math.random() * height : -20 - Math.random() * 50,
        size: Math.random() * 12 + 6,
        speedY: Math.random() * 0.8 + 0.6,
        speedX: Math.random() * 0.8 - 0.4,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        opacity: Math.random() * 0.3 + 0.6,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: Math.random() * 0.01 + 0.005,
      };
    };

    const initPetals = () => {
      petals = [];
      for (let i = 0; i < maxPetals; i++) {
        petals.push(createPetal(true));
      }
    };

    const drawPetalPath = (c: CanvasRenderingContext2D, size: number) => {
      // Draw a highly realistic organic curved rose petal / organic shape
      c.beginPath();
      c.moveTo(0, -size / 2);
      // Left curve
      c.bezierCurveTo(-size, -size / 2, -size, size / 2, 0, size);
      // Right curve
      c.bezierCurveTo(size, size / 2, size, -size / 2, 0, -size / 2);
      c.closePath();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Decelerate mouse influence
      const m = mouseRef.current;
      m.vx *= 0.95;
      m.vy *= 0.95;

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];

        // Sinuous sideways movement
        p.phase += p.phaseSpeed;
        const drift = Math.sin(p.phase) * 0.35;

        // Apply mouse-based wind force
        let windX = 0;
        let windY = 0;
        const dx = p.x - m.x;
        const dy = p.y - m.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 150) {
          const force = (150 - dist) / 150;
          windX = m.vx * force * 1.5;
          windY = m.vy * force * 1.5;
        }

        // Apply update
        p.y += p.speedY + windY;
        p.x += p.speedX + drift + windX;
        p.rotation += p.rotationSpeed + (windX * 0.01);

        // Frame collision / Reset at bottom
        if (p.y > canvas.height + 20) {
          petals[i] = createPetal(false);
          continue;
        }
        
        // Wrap horizontally
        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;

        // Render petal
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        
        // Add a subtle depth gradient into each petal
        const grad = ctx.createRadialGradient(-p.size / 4, -p.size / 4, 1, 0, 0, p.size);
        grad.addColorStop(0, "rgba(255, 255, 255, 0.35)");
        grad.addColorStop(0.3, p.color);
        grad.addColorStop(1, "rgba(0, 0, 0, 0.05)");

        ctx.fillStyle = grad;
        ctx.globalAlpha = p.opacity;

        // Petal base drop shadow for glassy/3D feeling
        ctx.shadowColor = "rgba(0, 0, 0, 0.15)";
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 3;

        drawPetalPath(ctx, p.size);
        ctx.fill();

        // Add a highlight vein line for realism
        ctx.strokeStyle = "rgba(255,255,255,0.4)";
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(0, -p.size / 2);
        ctx.quadraticCurveTo(-p.size / 6, 0, 0, p.size * 0.8);
        ctx.stroke();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    initPetals();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      className="absolute inset-0 pointer-events-none w-full h-full z-15"
      ref={canvasRef}
    />
  );
}
