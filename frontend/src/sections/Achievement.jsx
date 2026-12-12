import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";
import { FiAward, FiCalendar } from "react-icons/fi";

import img1 from "../assets/Adobe India Hackathon.jpg";
import img2 from "../assets/Adobe University Hackathon.jpg";
import img3 from "../assets/Career Management Essentials.jpg";
import img4 from "../assets/Exploratory_Data_Analysis.jpg";
import img5 from "../assets/CRT.jpg";
import img6 from "../assets/HackWithInfy.jpg";
import img7 from "../assets/Infosys.jpg";
import img8 from "../assets/Web Development Basics.jpg";

const achievements = [
  {
    year: "Aug 2026",
    title: "Adobe University Hackathon 2026 — Round 1",
    category: "Hackathon · MCQ + Coding",
    accent: "#00d4ff",
    description:
      "Completed Round 1 (Online Assessment — MCQ + Coding) in Adobe University Hackathon 2026, testing algorithmic problem-solving and core technical fundamentals.",
  },
  {
    year: "Aug 2025",
    title: "Adobe India Hackathon — Round 1",
    category: "Hackathon · MCQ + Coding",
    accent: "#3b82f6",
    description:
      "Participated in Round 1 (Online MCQ + Coding) of Adobe India Hackathon, solving timed coding and multiple-choice technical challenges.",
  },
  {
    year: "2026",
    title: "500+ DSA Problems Solved",
    category: "Problem Solving · C++",
    accent: "#7c3aed",
    description:
      "Solved 500+ data structures and algorithms problems across LeetCode and GeeksforGeeks in C++, strengthening dynamic programming, graphs, and optimization skills.",
  },
  {
    year: "2026",
    title: "TCS CodeVita Participant",
    category: "Competitive Coding",
    accent: "#00d4ff",
    description:
      "Competed in TCS CodeVita, tackling algorithmic and logical problem-solving challenges under strict time constraints.",
  },
  {
    year: "2026",
    title: "Career Management Essentials — IBM SkillsBuild",
    category: "IBM SkillsBuild Credential",
    accent: "#00d4ff",
    description:
      "Earned the Career Management Essentials credential on IBM SkillsBuild, covering personal branding, role-tailored resume building with AI tools, and interview readiness.",
  },
  {
    year: "2026",
    title: "Web Development Fundamentals — IBM SkillsBuild",
    category: "IBM SkillsBuild Credential",
    accent: "#3b82f6",
    description:
      "Completed the Web Development Fundamentals credential on IBM SkillsBuild, reinforcing core web development concepts, testing/deployment workflows, and developer tools.",
  },
  {
    year: "2026",
    title: "4-Day Soft Skills CRT Completion",
    category: "Training & Communication",
    accent: "#3b82f6",
    description:
      "Completed a 4-day Campus Recruitment Training (CRT) soft-skills program focused on professional communication, interview readiness, and workplace effectiveness.",
  },
  {
    year: "Aug 2026",
    title: "GJUST T&P Cell Panelist — HackWithInfy Insights",
    category: "Peer Mentorship",
    accent: "#7c3aed",
    description:
      "Shared HackWithInfy preparation strategies, coding approach, and interview takeaways as a panelist in a GJUST Training & Placement Cell discussion.",
  },
  {
    year: "2026",
    title: "Exploratory Data Analysis — Nasscom FutureSkills Prime",
    category: "Certification",
    accent: "#00d4ff",
    description:
      "Completed the Nasscom FutureSkills Prime Exploratory Data Analysis course, building practical skills in data inspection and analytical reasoning.",
  },
  {
    year: "2023 – 2027",
    title: "B.Tech in Computer Science & Engineering (GJUST)",
    category: "Education · CGPA 7.34/10",
    accent: "#3b82f6",
    description:
      "Pursuing B.Tech CSE at Guru Jambheshwar University of Science and Technology (Hisar) with a 7.34/10 CGPA and strong core grounding in DSA, DBMS, OS, and CN.",
  },
];

const victoryMoments = [
  {
    image: img1,
    title: "Adobe India Hackathon",
  },
  {
    image: img2,
    title: "Adobe University Hackathon",
  },
  {
    image: img3,
    title: "Career Management Essentials",
  },
  {
    image: img4,
    title: "Exploratory Data Analysis",
  },
  {
    image: img5,
    title: "CRT",
  },
  {
    image: img6,
    title: "HackWithInfy 2026",
  },
  {
    image: img7,
    title: "Infosys Selection",
  },
  {
    image: img8,
    title: "Web Development Basics",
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

function VictoryMomentsMarquee() {
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);
  const singleSetWidthRef = useRef(0);
  const x = useMotionValue(0);

  // -1 = moves right-to-left (scroll down), +1 = moves left-to-right (scroll up)
  const directionRef = useRef(-1);
  const scrollBoostRef = useRef(0);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < 2) return;

      directionRef.current = delta > 0 ? -1 : 1;
      scrollBoostRef.current = Math.min(Math.abs(delta) * 2.5, 180);
      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const updateSetWidth = () => {
      const width = el.scrollWidth / 3;
      if (width > 0) {
        singleSetWidthRef.current = width;
        if (x.get() === 0) {
          x.set(-width);
        }
      }
    };

    updateSetWidth();

    const observer = new ResizeObserver(updateSetWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [x]);

  useAnimationFrame((_, deltaMs) => {
    if (isPaused) return;

    const setWidth = singleSetWidthRef.current;
    if (!setWidth) return;

    const baseSpeed = 65;
    const currentSpeed = baseSpeed + scrollBoostRef.current;
    scrollBoostRef.current *= 0.9;

    const moveBy = directionRef.current * currentSpeed * (deltaMs / 1000);
    let nextX = x.get() + moveBy;

    // Seamless circular wrap around [-2 * setWidth, -setWidth]
    if (nextX <= -setWidth * 2) {
      nextX += setWidth;
    } else if (nextX >= -setWidth) {
      nextX -= setWidth;
    }

    x.set(nextX);
  });

  const circularMoments = [
    ...victoryMoments,
    ...victoryMoments,
    ...victoryMoments,
  ];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      className="relative z-10 w-screen max-w-full overflow-hidden py-2"
    >
      <motion.div
        ref={trackRef}
        style={{ x }}
        className="flex w-max will-change-transform"
      >
        {circularMoments.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className="w-[285px] flex-shrink-0 pr-5 sm:w-[340px] sm:pr-7 md:w-[390px]"
          >
            <div className="group relative h-[190px] w-full overflow-hidden rounded-2xl border border-yellow-400/35 bg-[#080d1b] opacity-100 transition-all duration-300 hover:border-yellow-400 hover:shadow-[0_0_30px_rgba(250,204,21,0.3)] sm:h-[215px]">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition duration-500 group-hover:bg-black/15" />

              <div className="absolute bottom-3.5 left-3.5 sm:bottom-4 sm:left-4">
                <span className="rounded-full border border-yellow-400 bg-black/85 px-3.5 py-1 text-xs font-bold text-yellow-300 shadow-[0_0_16px_rgba(250,204,21,0.3)] sm:px-4 sm:text-sm">
                  {item.title}
                </span>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative flex w-full flex-col items-center overflow-x-clip bg-black px-4 py-16 text-white sm:px-6 sm:py-20"
    >
      <ThemeGlows />

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center">
        {/* Animated Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 text-center sm:mb-14"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Journey{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] bg-clip-text text-transparent">
              Highlights
            </span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed]" />
        </motion.div>

        {/* Glassmorphic 2-Column Achievement Cards */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:gap-8">
          {achievements.map((item, idx) => {
            const hoverTilt = idx % 2 === 0 ? -1.2 : 1.2;

            return (
              <motion.article
                key={`${item.year}-${idx}`}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.12 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{
                  scale: 1.025,
                  rotate: hoverTilt,
                  y: -4,
                  borderColor: item.accent,
                  boxShadow: `0 0 34px ${item.accent}32, 0 18px 40px rgba(0, 0, 0, 0.55)`,
                  transition: { duration: 0.22 },
                }}
                style={{ borderColor: `${item.accent}45` }}
                className="group relative flex flex-col items-center overflow-hidden rounded-2xl border bg-white/10 p-5 text-center backdrop-blur-lg transition-colors duration-300 sm:p-7"
              >
                {/* Top Accent Line */}
                <div
                  style={{
                    background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                />

                {/* Top Badge Icon */}
                <div
                  style={{
                    color: item.accent,
                    borderColor: `${item.accent}55`,
                    backgroundColor: "#080d1b",
                    boxShadow: `0 0 18px ${item.accent}35`,
                  }}
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 sm:h-14 sm:w-14"
                >
                  <FiAward size={22} />
                </div>

                {/* Year & Category Meta */}
                <div className="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#080d1b]/90 px-3 py-0.5 text-cyan-300">
                    <FiCalendar size={11} />
                    <span>{item.year}</span>
                  </span>
                  <span className="text-blue-300">{item.category}</span>
                </div>

                {/* Achievement Title */}
                <h3 className="mb-2.5 text-base font-bold text-white transition-colors group-hover:text-cyan-200 sm:text-xl">
                  {item.title}
                </h3>

                {/* Achievement Description */}
                <p className="text-xs italic leading-relaxed text-gray-200 sm:text-sm">
                  &ldquo;{item.description}&rdquo;
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Victory Moments Header (Yellow Theme) */}
      <div className="relative z-10 mb-7 flex items-center justify-center gap-3 pt-16 sm:gap-4 sm:pt-20">
        <div className="h-[1px] w-10 bg-gradient-to-r from-transparent to-yellow-400/70 sm:w-14" />

        <h3 className="bg-gradient-to-r from-amber-300 via-yellow-400 to-yellow-200 bg-clip-text text-sm font-semibold tracking-widest text-transparent uppercase md:text-xl">
          Victory Moments
        </h3>

        <div className="h-[1px] w-10 bg-gradient-to-l from-transparent to-yellow-400/70 sm:w-14" />
      </div>

      {/* Full-Bleed Circular Victory Moments Marquee */}
      <VictoryMomentsMarquee />
    </section>
  );
}