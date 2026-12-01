import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGithub,
  FaDocker,
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaCode,
  FaRobot,
  FaTools,
  FaLock,
  FaBrain,
  FaMicrophone,
  FaPlug,
  FaClock,
  FaRoute,
  FaEnvelope,
  FaFileUpload,
  FaShieldAlt,
  FaBroadcastTower,
  FaTerminal,
} from "react-icons/fa";
import {
  SiRedux,
  SiTailwindcss,
  SiExpress,
  SiAxios,
  SiSocketdotio,
  SiWebrtc,
  SiMongodb,
  SiRedis,
  SiPostgresql,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiPostman,
  SiVercel,
  SiRazorpay,
  SiCloudinary,
  SiHtml5,
  SiCss,
  SiVite,
} from "react-icons/si";

const skillCategories = [
  {
    id: "frontend",
    title: "Frontend & UI",
    categoryIcon: <FaLaptopCode />,
    accent: "#61dbfb",
    topRopeLength: 42,
    linkRopeLength: 34,
    swingAngle: 2.0,
    cardGradient:
      "linear-gradient(145deg, rgba(97, 219, 251, 0.16) 0%, rgba(10, 17, 36, 0.97) 55%, rgba(56, 189, 248, 0.1) 100%)",
    skills: [
      { name: "React.js", icon: <FaReact />, color: "#61dbfb" },
      { name: "Redux Toolkit", icon: <SiRedux />, color: "#764abc" },
      { name: "React Router", icon: <FaRoute />, color: "#f43f5e" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38bdf8" },
      { name: "HTML5", icon: <SiHtml5 />, color: "#e34f26" },
      { name: "CSS3", icon: <SiCss />, color: "#264de4" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    categoryIcon: <FaServer />,
    accent: "#68a063",
    topRopeLength: 60,
    linkRopeLength: 34,
    swingAngle: -2.1,
    cardGradient:
      "linear-gradient(145deg, rgba(104, 160, 99, 0.16) 0%, rgba(10, 17, 36, 0.97) 55%, rgba(59, 130, 246, 0.1) 100%)",
    skills: [
      { name: "Node.js", icon: <FaNodeJs />, color: "#68a063" },
      { name: "Express.js", icon: <SiExpress />, color: "#e2e8f0" },
      { name: "REST APIs", icon: <FaPlug />, color: "#38bdf8" },
      { name: "Axios", icon: <SiAxios />, color: "#5a29e4" },
      { name: "Multer", icon: <FaFileUpload />, color: "#60a5fa" },
      { name: "Nodemailer", icon: <FaEnvelope />, color: "#34d399" },
      { name: "Node-Cron", icon: <FaClock />, color: "#fbbf24" },
    ],
  },
  {
    id: "databases",
    title: "Databases & Caching",
    categoryIcon: <FaDatabase />,
    accent: "#47a248",
    topRopeLength: 48,
    linkRopeLength: 34,
    swingAngle: 1.9,
    cardGradient:
      "linear-gradient(145deg, rgba(71, 162, 72, 0.16) 0%, rgba(10, 17, 36, 0.97) 55%, rgba(51, 103, 145, 0.12) 100%)",
    skills: [
      { name: "MongoDB", icon: <SiMongodb />, color: "#47a248" },
      { name: "Mongoose", icon: <FaDatabase />, color: "#880000" },
      { name: "Redis", icon: <SiRedis />, color: "#dc382d" },
      { name: "PostgreSQL", icon: <SiPostgresql />, color: "#336791" },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    categoryIcon: <FaCode />,
    accent: "#3178c6",
    linkRopeLength: 38,
    cardGradient:
      "linear-gradient(145deg, rgba(49, 120, 198, 0.18) 0%, rgba(10, 17, 36, 0.97) 55%, rgba(247, 223, 30, 0.1) 100%)",
    skills: [
      { name: "C++", icon: <SiCplusplus />, color: "#00599c" },
      { name: "JavaScript", icon: <SiJavascript />, color: "#f7df1e" },
      { name: "TypeScript", icon: <SiTypescript />, color: "#3178c6" },
      { name: "Python", icon: <FaPython />, color: "#3776ab" },
      { name: "SQL", icon: <FaDatabase />, color: "#00758f" },
    ],
  },
  {
    id: "realtime",
    title: "Real-Time Communication",
    categoryIcon: <FaBroadcastTower />,
    accent: "#facc15",
    linkRopeLength: 38,
    cardGradient:
      "linear-gradient(145deg, rgba(250, 204, 21, 0.15) 0%, rgba(10, 17, 36, 0.97) 55%, rgba(59, 130, 246, 0.1) 100%)",
    skills: [
      { name: "Socket.IO", icon: <SiSocketdotio />, color: "#facc15" },
      { name: "WebSocket", icon: <FaPlug />, color: "#22d3ee" },
      { name: "WebRTC", icon: <SiWebrtc />, color: "#3b82f6" },
    ],
  },
  {
    id: "ai-voice",
    title: "AI & Voice Integration",
    categoryIcon: <FaRobot />,
    accent: "#a78bfa",
    linkRopeLength: 38,
    cardGradient:
      "linear-gradient(145deg, rgba(167, 139, 250, 0.18) 0%, rgba(12, 12, 34, 0.97) 55%, rgba(66, 133, 244, 0.12) 100%)",
    skills: [
      { name: "Gemini API", icon: <FaBrain />, color: "#4285f4" },
      { name: "Web Speech API", icon: <FaMicrophone />, color: "#22c55e" },
      { name: "AI Chatbot Dev", icon: <FaRobot />, color: "#c084fc" },
      { name: "Prompt Engineering", icon: <FaBrain />, color: "#38bdf8" },
      { name: "AI API Integration", icon: <FaPlug />, color: "#a78bfa" },
    ],
  },
  {
    id: "auth-security",
    title: "Authentication & Security",
    categoryIcon: <FaShieldAlt />,
    accent: "#38bdf8",
    linkRopeLength: 40,
    cardGradient:
      "linear-gradient(145deg, rgba(56, 189, 248, 0.16) 0%, rgba(10, 17, 36, 0.97) 55%, rgba(52, 211, 153, 0.1) 100%)",
    skills: [
      { name: "JWT Auth", icon: <FaLock />, color: "#38bdf8" },
      { name: "Cookie-based Auth", icon: <FaLock />, color: "#60a5fa" },
      { name: "RBAC", icon: <FaShieldAlt />, color: "#f59e0b" },
      { name: "Rate Limiting", icon: <FaShieldAlt />, color: "#f87171" },
      { name: "Helmet", icon: <FaLock />, color: "#34d399" },
    ],
  },
  {
    id: "payments-cloud",
    title: "Payments & Cloud",
    categoryIcon: <SiCloudinary />,
    accent: "#3395ff",
    linkRopeLength: 40,
    cardGradient:
      "linear-gradient(145deg, rgba(51, 149, 255, 0.16) 0%, rgba(10, 17, 36, 0.97) 55%, rgba(52, 72, 197, 0.12) 100%)",
    skills: [
      { name: "Razorpay", icon: <SiRazorpay />, color: "#3395ff" },
      { name: "Cloudinary", icon: <SiCloudinary />, color: "#3448c5" },
    ],
  },
  {
    id: "devops-tools",
    title: "Developer Tools & DevOps",
    categoryIcon: <FaTools />,
    accent: "#2496ed",
    linkRopeLength: 40,
    cardGradient:
      "linear-gradient(145deg, rgba(36, 150, 237, 0.16) 0%, rgba(10, 17, 36, 0.97) 55%, rgba(100, 108, 255, 0.12) 100%)",
    skills: [
      { name: "Git", icon: <FaTerminal />, color: "#f05032" },
      { name: "GitHub", icon: <FaGithub />, color: "#e2e8f0" },
      { name: "VS Code", icon: <FaLaptopCode />, color: "#007acc" },
      { name: "Postman", icon: <SiPostman />, color: "#ff6c37" },
      { name: "Vite", icon: <SiVite />, color: "#646cff" },
      { name: "Docker", icon: <FaDocker />, color: "#2496ed" },
      { name: "Vercel", icon: <SiVercel />, color: "#ffffff" },
      { name: "Render", icon: <FaServer />, color: "#46e3b7" },
    ],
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

/* Branch across top of 3 columns in a 36px-tall SVG */
function TopTreeBranch() {
  const pathD = "M 0 24 C 300 28, 900 12, 1200 12";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto h-9 w-full max-w-7xl select-none"
    >
      <svg
        viewBox="0 0 1200 36"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="top-branch-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        <path
          d={pathD}
          fill="none"
          stroke="url(#top-branch-grad)"
          strokeWidth="7"
          strokeOpacity="0.16"
          strokeLinecap="round"
        />

        <path
          d={pathD}
          fill="none"
          stroke="url(#top-branch-grad)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* Exact-length rope locked cleanly between two endpoints (0 gap, 0 slip) */
function LockedRope({ length, accent }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex flex-col items-center leading-none"
    >
      <span
        style={{
          borderColor: accent,
          backgroundColor: "#080d1b",
          boxShadow: `0 0 8px ${accent}88`,
        }}
        className="block h-2.5 w-2.5 shrink-0 rounded-full border-2"
      />

      <span
        style={{
          height: `${length}px`,
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            ${accent},
            ${accent} 3px,
            rgba(255, 255, 255, 0.3) 3px,
            rgba(255, 255, 255, 0.3) 5px
          )`,
          boxShadow: `0 0 8px ${accent}44`,
        }}
        className="block w-[2.5px] shrink-0"
      />

      <span
        style={{
          borderColor: accent,
          backgroundColor: "#080d1b",
          boxShadow: `0 0 8px ${accent}88`,
        }}
        className="block h-2.5 w-2.5 shrink-0 rounded-full border-2"
      />
    </div>
  );
}

function SkillCardBox({ cat, idx }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
      style={{
        background: cat.cardGradient,
        borderColor: `${cat.accent}60`,
        boxShadow: `0 14px 32px -10px ${cat.accent}38`,
      }}
      className="group/card relative w-full overflow-hidden rounded-2xl border p-5 sm:p-6"
    >
      <div
        style={{
          background: `linear-gradient(90deg, transparent, ${cat.accent}, transparent)`,
        }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
      />

      <div
        aria-hidden="true"
        style={{ backgroundColor: cat.accent }}
        className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full opacity-10 blur-2xl transition-opacity duration-300 group-hover/card:opacity-25"
      />

      <div className="relative flex items-center justify-between gap-2 border-b border-white/12 pb-3">
        <div className="flex items-center gap-2.5">
          <span
            style={{ color: cat.accent }}
            className="shrink-0 text-xl transition-transform duration-200 group-hover/card:scale-110"
          >
            {cat.categoryIcon}
          </span>
          <h3 className="text-lg font-bold text-white sm:text-xl">
            {cat.title}
          </h3>
        </div>
        <span className="rounded-full border border-white/10 bg-[#090e1c] px-3 py-0.5 text-xs font-medium text-gray-300">
          {cat.skills.length}
        </span>
      </div>

      <div className="relative mt-4 flex flex-wrap gap-2">
        {cat.skills.map((skill) => (
          <div
            key={skill.name}
            style={{
              backgroundColor: "#090e1c",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = cat.accent;
              e.currentTarget.style.backgroundColor = `${cat.accent}1f`;
              e.currentTarget.style.boxShadow = `0 8px 20px -6px ${cat.accent}66`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor =
                "rgba(255, 255, 255, 0.12)";
              e.currentTarget.style.backgroundColor = "#090e1c";
              e.currentTarget.style.boxShadow = "none";
            }}
            className="group/skill flex cursor-default items-center gap-2 rounded-full border border-white/12 px-3.5 py-1.5 text-xs font-medium text-white transition-all duration-200 hover:-translate-y-0.5 sm:text-sm"
          >
            <span
              style={{
                color: skill.color,
                filter: `drop-shadow(0 0 6px ${skill.color}66)`,
              }}
              className="shrink-0 text-sm transition-transform duration-200 group-hover/skill:scale-120"
            >
              {skill.icon}
            </span>
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* Exact vertical offset (in px inside 36px branch height) where branch crosses each column center */
const BRANCH_TOP_OFFSETS = [
  "mt-[-12px]",
  "mt-[-18px]",
  "mt-[-24px]",
];

export default function Skills() {
  const columns = [
    [skillCategories[0], skillCategories[3], skillCategories[6]],
    [skillCategories[1], skillCategories[4], skillCategories[7]],
    [skillCategories[2], skillCategories[5], skillCategories[8]],
  ];

  const mobileChainOrder = skillCategories;

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="relative w-full overflow-x-clip bg-black py-16 text-white sm:py-20"
    >
      <ThemeGlows />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center"
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Technical{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed]" />
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            Technologies, frameworks, and tools used to build scalable full-stack,
            real-time, and AI-powered applications.
          </p>
        </motion.div>

        {/* Single Top Tree Branch */}
        <TopTreeBranch />

        {/* Mobile: Single-Column Coupled Vertical Chain */}
        <motion.div
          whileHover={{
            rotate: [0, 1.4, -1.4, 0.6, 0],
            transition: { duration: 1.3, ease: "easeInOut" },
          }}
          whileTap={{
            rotate: [0, 1.8, -1.8, 0.8, 0],
            transition: { duration: 1.1, ease: "easeInOut" },
          }}
          style={{ transformOrigin: "top center" }}
          className="-mt-[18px] flex transform-gpu flex-col items-center md:hidden"
        >
          {mobileChainOrder.map((cat, idx) => (
            <div
              key={cat.id}
              className={`flex w-full flex-col items-center ${
                idx > 0 ? "-mt-[1px]" : ""
              }`}
            >
              <LockedRope
                length={idx === 0 ? 34 : cat.linkRopeLength || 36}
                accent={cat.accent}
              />
              <div className="-mt-[1px] w-full">
                <SkillCardBox cat={cat} idx={idx} />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Desktop: 3-Column × 3-Row Pendulum Assemblies (9 Boxes) */}
        <div className="hidden grid-cols-3 items-start gap-6 md:grid lg:gap-7">
          {columns.map((colCats, colIdx) => (
            <motion.div
              key={colCats[0].id}
              whileHover={{
                rotate: [0, colCats[0].swingAngle, -colCats[0].swingAngle * 0.55, 0],
                transition: {
                  rotate: { duration: 1.15, ease: "easeInOut" },
                },
              }}
              style={{ transformOrigin: "top center" }}
              className="flex transform-gpu flex-col items-center"
            >
              {/* 1. Branch -> Top Box Rope */}
              <div className={BRANCH_TOP_OFFSETS[colIdx]}>
                <LockedRope
                  length={colCats[0].topRopeLength}
                  accent={colCats[0].accent}
                />
              </div>

              {colCats.map((cat, rowIdx) => (
                <div key={cat.id} className="flex w-full flex-col items-center">
                  {/* Box */}
                  <div className="-mt-[1px] w-full">
                    <SkillCardBox cat={cat} idx={rowIdx * 3 + colIdx} />
                  </div>

                  {/* Connector rope to next box in column */}
                  {rowIdx < colCats.length - 1 && (
                    <div className="-mt-[1px] -mb-[1px]">
                      <LockedRope
                        length={colCats[rowIdx + 1].linkRopeLength}
                        accent={colCats[rowIdx + 1].accent}
                      />
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}