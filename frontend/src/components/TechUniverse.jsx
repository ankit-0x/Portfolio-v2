import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiJavascript,
  SiTailwindcss,
  SiGithub,
  SiDocker,
  SiPostgresql,
} from "react-icons/si";

const technologies = [
  { name: "React", Icon: SiReact, color: "#61DAFB", category: "Frontend" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#68A063", category: "Backend" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248", category: "Database" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E", category: "Language" },
  { name: "Tailwind", Icon: SiTailwindcss, color: "#38BDF8", category: "Styling" },
  { name: "GitHub", Icon: SiGithub, color: "#FFFFFF", category: "Tools" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1", category: "Database" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED", category: "DevOps" },
  
];

// Particle Background
const ParticleNetwork = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId;
    let particles = [];

    const mouse = { x: null, y: null };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 500 ? 32 : 55;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.7 + 0.5,
      }));
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.x !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distance = Math.hypot(dx, dy);

          if (distance < 130 && distance > 0) {
            p.x -= (dx / distance) * 0.35;
            p.y -= (dy / distance) * 0.35;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 212, 255, 0.75)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const distance = Math.hypot(p.x - q.x, p.y - q.y);

          if (distance < 105) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.22 * (1 - distance / 105)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        if (mouse.x !== null) {
          const distance = Math.hypot(p.x - mouse.x, p.y - mouse.y);

          if (distance < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.35 * (1 - distance / 130)})`;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-auto absolute inset-0 -z-10 h-full w-full"
    />
  );
};

// Reusable Orbit Icon Node synced with orbit radius variable
const OrbitNode = ({ tech, angle, radiusVar, isActive, onSelect }) => {
  return (
    <div
      className="absolute top-1/2 left-1/2"
      style={{
        transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(var(${radiusVar})) rotate(${-angle}deg)`,
      }}
    >
      <motion.button
        type="button"
        onMouseEnter={() => onSelect(tech)}
        onFocus={() => onSelect(tech)}
        onClick={() => onSelect(tech)}
        whileHover={{ scale: 1.18 }}
        whileTap={{ scale: 0.92 }}
        style={{ color: tech.color }}
        aria-label={tech.name}
        className={`flex h-10 w-10 items-center justify-center rounded-xl border bg-[#0a142a]/95 text-lg backdrop-blur-xl transition-shadow duration-300 sm:h-[53px] sm:w-[53px] sm:rounded-2xl sm:text-[25px] ${
          isActive
            ? "border-cyan-400 shadow-[0_0_15px_rgba(0,212,255,0.45)]"
            : "border-white/10"
        }`}
      >
        <tech.Icon />
      </motion.button>
    </div>
  );
};

// Main Component
export default function TechUniverse() {
  const [activeTech, setActiveTech] = useState(technologies[0]);

  return (
    <div
      className="
        relative isolate flex min-h-[500px] w-full max-w-full
        flex-col items-center justify-center overflow-x-clip overflow-y-hidden
        bg-transparent px-2.5 py-6 sm:min-h-[600px] sm:px-4 sm:py-8 lg:min-h-[640px]
        [--inner-radius:78px] [--outer-radius:118px]
        sm:[--inner-radius:117px] sm:[--outer-radius:172px]
      "
    >
      <ParticleNetwork />

      {/* Heading */}
      <div className="z-10 mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[3px] text-[#9bbcff] sm:mb-4 sm:gap-[10px] sm:text-[11px] sm:tracking-[4px]">
        <motion.span
          animate={{
            opacity: [1, 0.35, 1],
            boxShadow: [
              "0 0 12px #00d4ff",
              "0 0 3px #00d4ff",
              "0 0 12px #00d4ff",
            ],
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="h-[7px] w-[7px] shrink-0 rounded-full bg-cyan-400"
        />
        <span>MY TECH UNIVERSE</span>
      </div>

      {/* Solar System */}
      <div className="relative flex h-[285px] w-full max-w-[470px] items-center justify-center [perspective:900px] sm:h-[410px]">
        {/* Outer Orbit */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-1/2 left-1/2 h-[236px] w-[236px] rounded-full border border-cyan-400/20 sm:h-[345px] sm:w-[345px]"
          style={{
            translateX: "-50%",
            translateY: "-50%",
          }}
        >
          {technologies.slice(0, 4).map((tech, index) => (
            <OrbitNode
              key={tech.name}
              tech={tech}
              angle={index * 90}
              radiusVar="--outer-radius"
              isActive={activeTech.name === tech.name}
              onSelect={setActiveTech}
            />
          ))}
        </motion.div>

        {/* Inner Orbit */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 27,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-1/2 left-1/2 h-[156px] w-[156px] rounded-full border border-violet-500/35 sm:h-[235px] sm:w-[235px]"
          style={{
            translateX: "-50%",
            translateY: "-50%",
          }}
        >
          {technologies.slice(4, 8).map((tech, index) => (
            <OrbitNode
              key={tech.name}
              tech={tech}
              angle={index * 90 + 45}
              radiusVar="--inner-radius"
              isActive={activeTech.name === tech.name}
              onSelect={setActiveTech}
            />
          ))}
        </motion.div>

        {/* Center Core */}
        <motion.div
          animate={{
            boxShadow: [
              "0 0 25px rgba(0,212,255,0.25)",
              "0 0 55px rgba(59,130,246,0.45)",
              "0 0 25px rgba(0,212,255,0.25)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="relative z-[2] flex h-[86px] w-[86px] flex-col items-center justify-center rounded-full border border-cyan-400/65 bg-[radial-gradient(circle_at_30%_25%,#243c70,#0a1025_70%)] sm:h-[116px] sm:w-[116px]"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-cyan-400/45"
          />

          <div className="pointer-events-none absolute -inset-[14px] rounded-full border border-violet-500/25 sm:-inset-[17px]" />

          <div className="flex items-center text-[26px] font-black text-cyan-400 [text-shadow:0_0_15px_#00d4ff] sm:text-[35px]">
            <span>{"<"}</span>
            <span className="mx-[2px] text-violet-400">/</span>
            <span>{">"}</span>
          </div>

          <span className="mt-0.5 text-[8px] tracking-[3px] text-[#a9c6ff] sm:mt-1 sm:text-[9px] sm:tracking-[4px]">
            CODE
          </span>
        </motion.div>
      </div>

      {/* Active Technology Information */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTech.name}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="z-[3] mt-2 flex min-h-[68px] w-full max-w-[320px] items-center gap-3 rounded-[14px] border border-cyan-400/20 bg-[#080f23]/85 px-3.5 py-2.5 shadow-[0_0_25px_rgba(37,99,235,0.08)] backdrop-blur-[15px] sm:mt-0 sm:min-h-[72px] sm:px-4 sm:py-3"
        >
          <div
            style={{ color: activeTech.color }}
            className="flex shrink-0 text-[24px] sm:text-[27px]"
          >
            <activeTech.Icon />
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-0.5 ">
            <strong className="truncate text-[13px] text-white sm:text-[14px]">
              {activeTech.name}
            </strong>
            <span className="truncate text-[10px] text-[#8197bd]">
              {activeTech.category} Technology
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <div className="z-10 mt-4 text-center text-[8px] tracking-[1.8px] text-[#647da7] sm:mt-[17px] sm:text-[9px] sm:tracking-[2px]">
        <span className="text-cyan-400">✦</span> BUILDING THE FUTURE WITH CODE
      </div>
    </div>
  );
}