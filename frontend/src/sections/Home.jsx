import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import {
  FaXTwitter,
  FaLinkedinIn,
  FaGithub,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa6";
import ParticleBackground from "../components/ParticlesBackground";
import TechUniverse from "../components/TechUniverse";

const socials = [
  {
    Icon: FaYoutube,
    label: "YouTube",
    href: "https://www.youtube.com",
  },
  {
    Icon: FaXTwitter,
    label: "X",
    href: "https://x.com",
  },
  {
    Icon: FaLinkedinIn,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ankit-kumar-devsec/",
  },
  {
    Icon: FaInstagram,
    label: "Instagram",
    href: "https://www.instagram.com",
  },
  {
    Icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/ankit-0x",
  },
];

// Blue + Cyan + Purple social glow
const glowVariants = {
  initial: {
    scale: 1,
    y: 0,
    filter: "drop-shadow(0 0 0 rgba(0,0,0,0))",
  },
  hover: {
    scale: 1.2,
    y: -3,
    filter:
      "drop-shadow(0 0 8px rgba(0,212,255,0.9)) drop-shadow(0 0 18px rgba(59,130,246,0.8))",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 15,
    },
  },
  tap: {
    scale: 0.95,
    y: 0,
    transition: { duration: 0.08 },
  },
};

const Home = React.forwardRef((props, ref) => {
  const roles = useMemo(
    () => [
      "Full Stack Developer",
      "MERN Stack Developer",
      "Backend & AI Developer",
      "PERN Stack Developer",
      "Software Developer"
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timerRef = useRef(null);

  // Typing effect with safe single-timer cleanup
  useEffect(() => {
    const current = roles[index];

    if (!deleting && subIndex === current.length) {
      timerRef.current = setTimeout(() => setDeleting(true), 1200);
    } else if (deleting && subIndex === 0) {
      timerRef.current = setTimeout(() => {
        setDeleting(false);
        setIndex((p) => (p + 1) % roles.length);
      }, 150);
    } else {
      timerRef.current = setTimeout(() => {
        setSubIndex((v) => v + (deleting ? -1 : 1));
      }, deleting ? 40 : 60);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [subIndex, deleting, index, roles]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-x-clip bg-black pt-24 pb-12 sm:pt-28 sm:pb-16 lg:py-20"
    >
      {/* Particle Background */}
      <ParticleBackground />

      {/* Background Gradient Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top Left Glow */}
        <div
          className="animate-pulse absolute -top-24 -left-24
          h-[260px] w-[260px] sm:h-[380px] sm:w-[380px] md:h-[460px] md:w-[460px]
          rounded-full bg-gradient-to-r from-[#302b63] via-[#2563eb] to-[#00d4ff]
          opacity-25 blur-[105px] sm:opacity-20 sm:blur-[135px] md:opacity-15"
        />

        {/* Bottom Right Glow */}
        <div
          className="animate-pulse delay-500 absolute right-0 bottom-0
          h-[280px] w-[280px] sm:h-[400px] sm:w-[400px] md:h-[480px] md:w-[480px]
          rounded-full bg-gradient-to-r from-[#00d4ff] via-[#2563eb] to-[#302b63]
          opacity-30 blur-[110px] sm:opacity-25 sm:blur-[140px]"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:px-10 lg:grid-cols-12 lg:gap-8">
        {/* LEFT SECTION */}
        <motion.div
          className="relative flex flex-col justify-center text-center lg:col-span-7 lg:text-left"
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto w-full max-w-2xl lg:mx-0 lg:pr-6">
            {/* Typing Text */}
            <motion.div
              className="mb-2.5 min-h-[1.6em] text-lg font-semibold tracking-wide text-cyan-300 sm:mb-3 sm:text-2xl md:text-3xl text-white"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <span>{roles[index].substring(0, subIndex)}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block w-[2px] animate-pulse bg-[#00d4ff] align-middle"
                style={{ height: "1em" }}
              />
            </motion.div>

            {/* Name Heading */}
            <motion.h1
              className="bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] bg-clip-text text-3xl leading-tight font-bold text-transparent drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.75 }}
            >
              Hello, I&apos;m
              <br />
              <span className="mt-1 block text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl lg:inline-block lg:text-8xl lg:whitespace-nowrap">
                Ankit Kumar
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:mt-6 sm:text-base md:text-lg lg:mx-0 lg:text-xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              Full Stack Developer building scalable web applications with MERN,
              Redis-backed systems, real-time Socket.io workflows, and
              AI-powered features—focused on transactional reliability and clean
              user experience.
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4 lg:justify-start"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
            >
              {/* View My Work */}
              <a
                href="#projects"
                className="w-full max-w-[240px] rounded-full bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-105 hover:shadow-blue-500/50 sm:w-auto sm:max-w-none sm:text-base md:text-lg"
              >
                View My Work
              </a>

              {/* Resume */}
              <a
                href="/Resume.pdf"
                download
                className="w-full max-w-[240px] rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-black shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#218f40] hover:text-black sm:w-auto sm:max-w-none sm:text-base md:text-lg"
              >
                My Resume
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              className="mt-7 flex flex-wrap items-center justify-center gap-4 text-xl sm:mt-9 sm:gap-5 sm:text-2xl md:text-3xl lg:justify-start"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
            >
              {socials.map(({ Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={glowVariants}
                  initial="initial"
                  whileHover="hover"
                  whileTap="tap"
                  className="p-1 text-gray-300 transition-colors duration-300 hover:text-[#00d4ff]"
                >
                  <Icon />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT SECTION - TECH UNIVERSE */}
        <motion.div
          className="relative flex min-h-[320px] w-full items-center justify-center sm:min-h-[420px] lg:col-span-5 lg:min-h-[520px]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.85 }}
        >
          <TechUniverse />
        </motion.div>
      </div>
    </section>
  );
});

export default Home;