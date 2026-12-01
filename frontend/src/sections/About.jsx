import { motion } from "framer-motion";
import p from "../assets/profile.png";

const stats = [
  {
    value: "2+",
    label: "Years of Experience",
    color: "from-[#00d4ff] to-[#3b82f6]",
  },
  {
    value: "4+",
    label: "Projects Completed",
    color: "from-[#a855f7] to-[#ec4899]",
  },
  {
    value: "15+",
    label: "Technologies & Tools",
    color: "from-[#00d4ff] via-[#3b82f6] to-[#7c3aed]",
  },
];

const coreTech = [
  "React",
  "Node.js",
  "Express.js",
  "JavaScript",
  "TypeScript",
  "MongoDB",
  "PostgreSQL",
  "Redis",
  "Socket.io",
  "Redux Toolkit",
  "Tailwind CSS",
  "C++",
  "Git"
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full overflow-hidden bg-black py-24 text-white flex items-center"
      aria-label="About me"
    >
      {/* Background Ambient Glows (Matching Home Page Theme) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-20 h-[400px] w-[400px] rounded-full bg-gradient-to-r from-[#302b63] via-[#2563eb] to-[#00d4ff] opacity-20 blur-[130px] animate-pulse" />
        <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] opacity-20 blur-[140px] animate-pulse delay-500" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-12"
      >
        {/* Top Centered Section Header (From Design 1) */}
        <motion.div
          variants={itemVariants}
          className="mb-14 text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            About{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed]" />
        </motion.div>

        {/* Main 2-Column Hybrid Layout */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">

          {/* LEFT COLUMN: Hanging Portrait Card from Top-Left Corner (5 Cols) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex justify-center pt-8"
          >
            <div className="relative w-full max-w-[400px]">
              {/* Top-Left Anchor Pin & Hanging Line */}
              <div className="pointer-events-none absolute -top-10 left-3 z-30 flex flex-col items-center">
                <span className="h-3.5 w-3.5 rounded-full border border-cyan-300/70 bg-cyan-400 shadow-[0_0_14px_#00d4ff]" />
                <span className="h-7 w-px bg-gradient-to-b from-cyan-400 via-blue-400/70 to-transparent" />
              </div>

              {/* Hanging Pendulum Card Pivoting at Top-Left Corner */}
              <motion.div
                style={{ transformOrigin: "0% 0%" }}
                initial={{ rotate: -3 }}
                animate={{ rotate: [-2.2, 1.4, -2.2] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{
                  rotate: 0,
                  y: -4,
                  transition: { type: "spring", stiffness: 220, damping: 16 },
                }}
                className="group relative w-full"
              >
                {/* Outer Animated Gradient Border Halo */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] opacity-40 blur-lg transition duration-500 group-hover:opacity-75" />

                {/* Top-Left Corner Pivot Ring */}
                <div className="pointer-events-none absolute left-2.5 top-2.5 z-20 flex h-4 w-4 items-center justify-center rounded-full border border-cyan-300/60 bg-[#080d1b] shadow-[0_0_10px_rgba(0,212,255,0.65)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                </div>

                {/* Image Container */}
                <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#080d1b] p-1.5 shadow-2xl">
                  <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl">
                    <img
                      src={p}
                      alt="Ankit Kumar"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Subtle Bottom Vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Name, Bio, Colored Stats, Tech Pills & CTAs (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col text-center lg:text-left">

            {/* Bio Paragraphs (Merged Narrative) */}
            <motion.div
              variants={itemVariants}
              className="mt-5 space-y-3 text-gray-300 text-base sm:text-lg leading-relaxed"
            >
              <p>
                I&apos;m a B.Tech Computer Science student and Full Stack Developer focused on building reliable, high-performance web applications with strong transactional consistency, real-time updates, and practical AI integrations.
              </p>
              <p className="text-gray-400">
                Working across the <span className="text-cyan-300 font-medium">MERN stack, Redis, and SQL/NoSQL databases</span>, I design race-condition-safe backend workflows, real-time Socket.io systems, and responsive React interfaces backed by 500+ DSA problems solved.
              </p>
            </motion.div>

            {/* 3 Stat Cards with Colored Gradient Numbers (From Design 1 + 2) */}
            <motion.div
              variants={itemVariants}
              className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur-sm transition-colors duration-300 hover:border-cyan-400/40 hover:bg-white/[0.07]"
                >
                  <div
                    className={`text-2xl sm:text-3xl font-extrabold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm font-medium text-gray-400 group-hover:text-gray-300 transition-colors">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Core Technologies Pills (From Design 1) */}
            <motion.div variants={itemVariants} className="mt-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Core Technologies :
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-2.5">
                {coreTech.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.03, duration: 0.3 }}
                    whileHover={{
                      scale: 1.07,
                      borderColor: "rgba(0, 212, 255, 0.6)",
                    }}
                    viewport={{ once: true }}
                    className="cursor-default rounded-full border border-white/10 bg-white/[0.05] px-4 py-1.5 text-xs sm:text-sm font-medium text-gray-200 transition-colors duration-200 hover:bg-cyan-400/10 hover:text-cyan-300"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </motion.div>
    </section>
  );
}