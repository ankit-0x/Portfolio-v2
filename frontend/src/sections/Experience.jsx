import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiBriefcase, FiCalendar } from "react-icons/fi";

const experiences = [
  {
    role: "Digital Specialist Engineer (Trainee — PPO)",
    company: "Infosys · HackWithInfy 2026",
    duration: "2026",
    type: "Selection & PPO",
    accent: "#00d4ff",
    description:
      "Qualified HackWithInfy 2026 after clearing coding evaluations and a technical interview, earning selection for the Digital Specialist Engineer (DSE) role at Infosys.",
  },
  {
    role: "Full-Stack Developer",
    company: "Independent & Production Builds",
    duration: "June 2026 – Present",
    type: "Engineering",
    accent: "#3b82f6",
    description:
      "Architecting end-to-end web applications across React, Node.js, Express, MongoDB, and Redis—implementing atomic escrow settlements, idempotent webhooks, real-time Socket.io workflows, and Gemini AI features.",
  },
  {
    role: "Backend Engineering & System Design",
    company: "Hands-On Systems & APIs",
    duration: "March 2026 – Present",
    type: "Backend",
    accent: "#7c3aed",
    description:
      "Built concurrency-safe backend services, JWT session rotation and Redis blocklists, real-time dispatch/notifications, and structured RESTful APIs with a focus on transactional integrity.",
  },
  {
    role: "Frontend Development",
    company: "UI Architecture & State Management",
    duration: "December 2025 – Present",
    type: "Frontend",
    accent: "#00d4ff",
    description:
      "Developed responsive, component-driven interfaces with React, Redux Toolkit, and Tailwind CSS, integrating REST APIs, interactive editors, and data visualizations.",
  },
];

function ThemeGlows() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-20 -left-20 h-[400px] w-[400px] animate-pulse rounded-full bg-gradient-to-r from-[#302b63] via-[#2563eb] to-[#00d4ff] opacity-20 blur-[130px]" />
      <div className="absolute right-0 bottom-0 h-[450px] w-[450px] animate-pulse rounded-full bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] opacity-20 blur-[140px] delay-500" />
    </div>
  );
}

function TimelineCard({ exp, idx }) {
  const isLeftOnDesktop = idx % 2 === 0;
  const accent = exp.accent || "#00d4ff";

  return (
    <div className="relative flex items-start md:items-center">
      {/* Timeline Node on Spine */}
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0.4, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.35 }}
        style={{
          borderColor: accent,
          boxShadow: `0 0 0 6px ${accent}24, 0 0 16px ${accent}88`,
        }}
        className="absolute top-6 left-[10px] z-20 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 bg-[#080d1b] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
      />

      {/* Single Card Per Item — Alternating Left/Right Only on Desktop */}
      <div className="grid w-full grid-cols-1 pl-9 md:grid-cols-2 md:gap-12 md:pl-0">
        <motion.article
          initial={{ opacity: 0, x: isLeftOnDesktop ? -24 : 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          whileHover={{
            y: -4,
            borderColor: accent,
            boxShadow: `0 0 34px ${accent}2e, 0 16px 38px rgba(0, 0, 0, 0.55)`,
            transition: { duration: 0.22 },
          }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={{ borderColor: `${accent}50` }}
          className={`group relative overflow-hidden rounded-2xl border bg-[#080d1b]/95 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-colors duration-300 sm:p-6 ${
            isLeftOnDesktop
              ? "md:col-start-1 md:mr-4"
              : "md:col-start-2 md:ml-4"
          }`}
        >
          <div
            style={{
              background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
          />

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-cyan-300">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#090e1c] px-2.5 py-0.5">
              <FiCalendar size={12} />
              <span>{exp.duration}</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#090e1c] px-2.5 py-0.5 text-blue-300">
              <FiBriefcase size={12} />
              <span>{exp.type}</span>
            </span>
          </div>

          <h3 className="mt-3 text-lg font-bold text-white transition-colors group-hover:text-cyan-200 sm:text-xl">
            {exp.role}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-gray-400">
            {exp.company}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-gray-300">
            {exp.description}
          </p>
        </motion.article>
      </div>
    </div>
  );
}

const Experience = () => {
  const timelineWrapRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineWrapRef,
    offset: ["start 75%", "end 70%"],
  });

  const spineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      aria-label="Experience"
      className="relative w-full overflow-x-clip bg-black py-16 text-white sm:py-24"
    >
      <ThemeGlows />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            My{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed]" />
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            Engineering milestones, full-stack builds, and practical system
            development across modern web technologies.
          </p>
        </motion.div>

        {/* Vertical Alternating Spine Container */}
        <div ref={timelineWrapRef} className="relative">
          {/* Base Vertical Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-[10px] w-[3px] -translate-x-1/2 rounded-full bg-white/12 md:left-1/2"
          />

          {/* Scroll-Filled Gradient Spine */}
          <motion.div
            aria-hidden="true"
            style={{
              height: spineHeight,
              background:
                "linear-gradient(180deg, #00d4ff 0%, #3b82f6 50%, #7c3aed 100%)",
            }}
            className="pointer-events-none absolute top-0 left-[10px] w-[3px] -translate-x-1/2 rounded-full shadow-[0_0_14px_rgba(0,212,255,0.45)] md:left-1/2"
          />

          <div className="space-y-8 md:space-y-10">
            {experiences.map((exp, idx) => (
              <TimelineCard
                key={`${exp.company}-${exp.role}-${exp.duration}`}
                exp={exp}
                idx={idx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;