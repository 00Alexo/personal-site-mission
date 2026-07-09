import { useEffect, useRef } from "react";
import { Typewriter } from 'react-simple-typewriter'

const SHAPE_TYPES = ["square", "circle", "triangle", "rectangle"];

const SHAPE_CLASSES = {
  square: "w-10 h-10 bg-[#f72585] animate-[rotate_20s_infinite_linear]",
  circle:
    "w-[60px] h-[60px] rounded-full bg-[#4cc9f0] animate-[pulse-shape_15s_infinite_alternate]",
  triangle:
    "w-0 h-0 border-l-[25px] border-l-transparent border-r-[25px] border-r-transparent border-b-[50px] border-b-[#7209b7] animate-[float_12s_infinite_ease-in-out]",
  rectangle: "w-20 h-[30px] bg-[#4361ee] animate-[slide_18s_infinite_linear]",
};

const REPEL_RADIUS = 160;
const REPEL_STRENGTH = 90;
const RETURN_EASE = 0.12;
const REPEL_EASE = 0.35;

export default function AnimatedBg() {
  const backgroundRef = useRef(null);
  const particlesRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef(null);

  useEffect(() => {
    const background = backgroundRef.current;
    const particlesContainer = particlesRef.current;
    if (!background || !particlesContainer) return;

    const shapeData = [];

    for (let i = 0; i < 40; i++) {
      const shape = document.createElement("div");
      const shapeType =
        SHAPE_TYPES[Math.floor(Math.random() * SHAPE_TYPES.length)];
      shape.className = `absolute opacity-20 origin-center ${SHAPE_CLASSES[shapeType]}`;

      const posX = Math.random() * 100;
      const posY = Math.random() * 100;
      const delay = Math.random() * 10;
      const duration = Math.random() * 10 + 10;

      shape.style.left = `${posX}%`;
      shape.style.top = `${posY}%`;
      shape.style.animationDelay = `${delay}s`;
      shape.style.animationDuration = `${duration}s`;

      background.appendChild(shape);

      shapeData.push({
        el: shape,
        homeXPct: posX,
        homeYPct: posY,
        offsetX: 0,
        offsetY: 0,
      });
    }

    for (let i = 0; i < 100; i++) {
      const particle = document.createElement("div");
      particle.className =
        "absolute w-[2px] h-[2px] bg-white opacity-50 animate-[sparkle_8s_infinite_linear]";

      const posX = Math.random() * 100;
      const posY = Math.random() * 100;
      const delay = Math.random() * 8;
      const duration = Math.random() * 4 + 4;

      particle.style.left = `${posX}%`;
      particle.style.top = `${posY}%`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.animationDuration = `${duration}s`;

      particlesContainer.appendChild(particle);
    }

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouseRef.current.x = -9999;
      mouseRef.current.y = -9999;
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);


    const tick = () => {
      const rect = background.getBoundingClientRect();
      const { x: mx, y: my } = mouseRef.current;

      for (const data of shapeData) {
        const shapeRect = data.el.getBoundingClientRect();
        const shapeCenterX = shapeRect.left + shapeRect.width / 2;
        const shapeCenterY = shapeRect.top + shapeRect.height / 2;

        const dx = shapeCenterX - mx;
        const dy = shapeCenterY - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let targetOffsetX = 0;
        let targetOffsetY = 0;

        if (dist < REPEL_RADIUS && dist > 0.001) {
          const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH;
          targetOffsetX = (dx / dist) * force;
          targetOffsetY = (dy / dist) * force;
        }

        const ease = targetOffsetX === 0 && targetOffsetY === 0 ? RETURN_EASE : REPEL_EASE;
        data.offsetX += (targetOffsetX - data.offsetX) * ease;
        data.offsetY += (targetOffsetY - data.offsetY) * ease;

        const homeLeftPx = (data.homeXPct / 100) * rect.width;
        const homeTopPx = (data.homeYPct / 100) * rect.height;

        data.el.style.left = `${homeLeftPx + data.offsetX}px`;
        data.el.style.top = `${homeTopPx + data.offsetY}px`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      background.innerHTML = "";
      particlesContainer.innerHTML = "";
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#1a1a2e] font-sans">
      <style>{`
        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse-shape {
          0% { transform: scale(1); opacity: 0.1; }
          50% { transform: scale(1.5); opacity: 0.3; }
          100% { transform: scale(1); opacity: 0.1; }
        }
        @keyframes float {
          0% { transform: translateY(0px) translateX(0px) rotate(0deg); }
          50% { transform: translateY(-20px) translateX(20px) rotate(180deg); }
          100% { transform: translateY(0px) translateX(0px) rotate(360deg); }
        }
        @keyframes slide {
          0% { transform: translateX(-100px) rotate(0deg); }
          50% { transform: translateX(100px) rotate(180deg); }
          100% { transform: translateX(-100px) rotate(360deg); }
        }
        @keyframes sparkle {
          0% { opacity: 0; }
          50% { opacity: 0.8; }
          100% { opacity: 0; }
        }
        @keyframes pulse-overlay {
          0% { opacity: 0.8; }
          100% { opacity: 1; }
        }
      `}</style>

      <div ref={backgroundRef} className="absolute inset-0 overflow-hidden z-[1]" />
      <div ref={particlesRef} className="absolute inset-0 z-0" />
      <div
        className="absolute inset-0 z-[5] animate-[pulse-overlay_10s_infinite_alternate]"
        style={{
          background:
            "radial-gradient(circle at center, transparent 0%, #1a1a2e 80%)",
        }}
      />

      <div className="relative flex justify-center items-center h-screen z-10 text-white font-semibold text-4xl">
        <Typewriter
          words={['Alex', 'Your favorite developer', 'Nothing special on here for now']}
          loop={false}
          cursor
          cursorStyle="_"
          typeSpeed={100}
        />
      </div>
    </div>
  );
}