import React, { useState, useRef, useEffect, useCallback } from "react";

/**
 * Projects
 * A 3D coverflow-style carousel for showcasing portfolio projects.
 *
 * Usage:
 *   <ProjectCoverflow projects={myProjects} />
 *
 * Each project: { title, description, image, link }
 */

const setProjects = [
  {
    title: "MyVendingMachine",
    description: "Compact device to upgrade your vending machine, track everything!",
    image: "https://i.imgur.com/cVqdqS3.png",
    link: "https://github.com/00Alexo/polihackv17",
  },
  {
    title: "InfoBase",
    description: "Ever tought LeetCode misses something? InfoBase gives you everything!",
    image: "https://i.imgur.com/KPymPri.png",
    link: "https://github.com/00Alexo/InfoBase",
  },
  {
    title: "MeowFeeder",
    description: "You can feed your cat remotely with this IoT device, powered by an ESP32.",
    image: "https://i.imgur.com/1zSnPF6.png",
    link: "https://github.com/00Alexo/MeowFeeder",
  },
  {
    title: "WebOS Portfolio",
    description: "Just a simple web operating system made for the 'Summer of making' event.",
    image: "https://i.imgur.com/jNbXbZ9.png",
    link: "https://github.com/00Alexo/webOS-portofolio",
  },
  {
    title: "GeoExplorer",
    description: "Never found the perfect website for passing your final exams? GeoExplorer is here to help you!",
    image: "https://i.imgur.com/Cj8grXw.png",
    link: "https://github.com/00Alexo/geografie",
  },
];

export default function Projects({ projects = setProjects }) {
  const [index, setIndex] = useState(0);
  const [dragShift, setDragShift] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef(null);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const dragDXRef = useRef(0);
  const movedRef = useRef(false);
  const autoplayRef = useRef(null);

  const N = projects.length;

  // shortest signed distance from active index on a ring of N slides
  const offsetFor = useCallback(
    (i) => {
      let d = i - index;
      d -= Math.round(d / N) * N;
      return d;
    },
    [index, N]
  );

  const go = useCallback(
    (i) => {
      setIndex(((i % N) + N) % N);
    },
    [N]
  );

  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  // autoplay
  const stopAuto = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);
  const startAuto = useCallback(() => {
    stopAuto();
    autoplayRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % N);
    }, 4200);
  }, [N, stopAuto]);

  useEffect(() => {
    startAuto();
    return stopAuto;
  }, [startAuto, stopAuto]);

  // keyboard nav
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // pointer drag / swipe
  const slideWidth = () => {
    const w = stageRef.current ? stageRef.current.clientWidth : 600;
    return Math.max(160, w * 0.32);
  };

  const onPointerDown = (e) => {
    draggingRef.current = true;
    movedRef.current = false;
    startXRef.current = e.clientX;
    dragDXRef.current = 0;
    setIsDragging(true);
    stopAuto();
  };

  const onPointerMove = (e) => {
    if (!draggingRef.current) return;
    dragDXRef.current = e.clientX - startXRef.current;
    if (Math.abs(dragDXRef.current) > 6) movedRef.current = true;
    setDragShift(-dragDXRef.current / slideWidth());
  };

  const onPointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    const shift = Math.round(-dragDXRef.current / slideWidth());
    setDragShift(0);
    if (shift !== 0) go(index + shift);
    startAuto();
  };

  useEffect(() => {
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const slideStyle = (i) => {
    const off = offsetFor(i) + (isDragging ? dragShift : 0);
    const abs = Math.abs(off);
    const tx = off * 58; // % horizontal spread
    const tz = -Math.min(abs, 3.2) * 160; // push back
    const ry = Math.max(-1, Math.min(1, off)) * -42; // rotate side cards
    const scale = Math.max(0.62, 1 - abs * 0.12);
    const opacity = abs > 3.4 ? 0 : Math.max(0.12, 1 - abs * 0.26);
    const zIndex = 100 - Math.round(abs * 10);

    return {
      transform: `translate(-50%,-50%) translateX(${tx}%) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`,
      opacity,
      zIndex,
      transition: isDragging ? "none" : "transform 0.6s cubic-bezier(.22,.61,.36,1), opacity 0.6s ease",
    };
  };

  return (
    <section className="w-full max-w-5xl mx-auto px-5 py-16 text-center select-none">
      <p className="text-xs tracking-[0.3em] uppercase text-white/40 mb-2">shitty showcase</p>
      <h2 className="text-white text-3xl md:text-5xl font-bold mb-2">Projects</h2>
      <p className="text-white/50 text-sm mb-10">Take a look at my masterpieces</p>

      <div
        ref={stageRef}
        className="relative w-full h-[340px] sm:h-[420px] md:h-[480px] mb-6"
        style={{ perspective: "1600px", touchAction: "pan-y" }}
        onPointerEnter={stopAuto}
        onPointerLeave={() => !isDragging && startAuto()}
      >
        <div
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          style={{ transformStyle: "preserve-3d" }}
          onPointerDown={onPointerDown}
        >
          {projects.map((project, i) => {
            const active = i === index && !isDragging;
            return (
              <figure
                key={project.title + i}
                className="absolute top-1/2 left-1/2 w-[200px] sm:w-[240px] md:w-[280px] h-[280px] sm:h-[340px] md:h-[400px] rounded-2xl overflow-hidden bg-[#161a24] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/5"
                style={slideStyle(i)}
                onClick={() => !movedRef.current && i !== index && go(i)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  draggable={false}
                  className="w-full h-full object-cover pointer-events-none"
                />
                <figcaption
                  className={`absolute inset-x-0 bottom-0 px-4 pb-4 pt-8 text-left bg-gradient-to-t from-black/90 to-transparent transition-all duration-500 ${
                    active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                  }`}
                >
                  <h3 className="text-white font-semibold text-lg mb-1">{project.title}</h3>
                  <p className="text-white/70 text-sm mb-3 max-w-[90%]">{project.description}</p>
                  {active && (
                    <a
                      href={project.link}
                      className="inline-block px-4 py-1.5 rounded-full bg-[#5e04dc] hover:bg-[#410496] text-white text-xs font-semibold transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View project
                    </a>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-5">
        <button
          onClick={prev}
          aria-label="Previous project"
          className="w-11 h-11 rounded-full border border-white/10 bg-white/5 text-white text-xl flex items-center justify-center hover:bg-[#ff6b35]/20 hover:bg-[#410496] hover:-translate-y-0.5 transition-all"
        >
          ‹
        </button>

        <div className="flex items-center gap-2.5">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Go to project ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-[#5e04dc]" : "w-2.5 bg-white/25 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next project"
          className="w-11 h-11 rounded-full border border-white/10 bg-white/5 text-white text-xl flex items-center justify-center hover:bg-[#ff6b35]/20 hover:bg-[#410496] hover:-translate-y-0.5 transition-all"
        >
          ›
        </button>
      </div>
    </section>
  );
}