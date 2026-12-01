import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

import img1 from "../assets/shyftra.png";
import img2 from "../assets/gatirix.png";
import img3 from "../assets/codraze.png";
import img4 from "../assets/finance_dashboard.png";

const PROJECTS_DATA = [
  {
    id: 1,
    title: "Shyftra",
    description:
      "Built as a two-sided gig marketplace to connect local businesses with hourly workers for dependable shift hiring and protected payouts. It solves payment trust and concurrent booking issues using atomic MongoDB multi-document transactions for escrow settlements, idempotent Razorpay webhooks against duplicate events, real-time Socket.io shift notifications and chat, rotated JWT refresh tokens with session revocation, role-based dashboards, and a Gemini + Web Speech AI voice assistant.",
    tech: ["React", "Node.js", "MongoDB", "Redis", "Socket.io", "Razorpay", "Gemini API"],
    image: img1,
    liveUrl: "https://shyftra.vercel.app",
    repoUrl: "https://github.com/ankit-0x/Shyftra.git",
  },
  {
    id: 2,
    title: "Gatirix",
    description:
      "Built as a real-time ride-hailing platform so riders can book bikes, autos, and cabs with upfront fares and dynamic surge pricing while drivers get instant nearby requests. It delivers sub-2s captain matching via MongoDB 2dsphere geo-indexes and Socket.io, prevents double-booking with atomic locking, and provides live shareable GPS tracking, demand heat-maps, in-ride chat, and Razorpay wallet payments.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Razorpay"],
    image: img2,
    liveUrl: "https://gatirix.vercel.app",
    repoUrl: "https://github.com/ankit-0x/Gatirix.git",
  },
  {
    id: 3,
    title: "Codraze",
    description:
      "Built as an end-to-end competitive programming and interview-prep platform where learners solve coding problems and admins author and verify challenges safely. It integrates Monaco Editor and Judge0 API with batch submissions, async polling, visible/hidden test-case validation, pre-publish reference-solution checks, Cloudinary video editorials, Redis session blocklisting, and a problem-aware Gemini DSA tutor that gives step-by-step hints.",
    tech: ["React", "Redux Toolkit", "Node.js", "MongoDB", "Redis", "Judge0 API", "Gemini API"],
    image: img3,
    liveUrl: "https://cod-raze.vercel.app",
    repoUrl: "https://github.com/ankit-0x/CodRaze.git",
  },
  {
    id: 4,
    title: "Finance Dashboard",
    description:
      "Built to give individuals and teams a clear, organized workspace for tracking income, expenses, and monthly financial health. It supports transaction management, role-based access, interactive Recharts data visualizations, dark/light theme switching, report exports, and instant LocalStorage persistence.",
    tech: ["React", "JavaScript", "Tailwind CSS", "Recharts"],
    image: img4,
    liveUrl: "https://moneymatex.vercel.app",
    repoUrl: "https://github.com/ankit-0x/Finance-Dashboard.git",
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

export default function Projects() {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="relative w-full overflow-x-clip bg-black py-16 text-white sm:py-20"
    >
      <ThemeGlows />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            My{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed]" />
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            Production-focused full-stack, real-time, and AI applications built
            with clean architecture and practical impact.
          </p>
        </motion.div>

        {/* Recruiter-Friendly Card Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
              whileHover={{
                y: -6,
                scale: 1.015,
                transition: { type: "spring", stiffness: 290, damping: 22 },
              }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#080d1b] shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-cyan-400/70 hover:shadow-[0_18px_40px_rgba(0,212,255,0.2)]"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div>
                {/* Preview Image */}
                <div className="relative h-48 w-full overflow-hidden bg-[#090e1c] sm:h-52">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-200">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-[#090e1c] px-3 py-1 text-xs font-medium text-gray-200 transition-colors duration-200 group-hover:border-cyan-400/30"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Links */}
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3.5 transition-colors duration-300 group-hover:border-cyan-400/25 sm:px-6">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200 sm:text-sm"
                >
                  <span>Live Demo</span>
                  <FiExternalLink
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 transition-colors hover:text-white sm:text-sm"
                >
                  <FiGithub size={14} />
                  <span>Source Code</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}