import { useEffect, useState, useRef } from "react";
import axios from "axios";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";
import { FiPlus, FiX, FiMessageSquare } from "react-icons/fi";

const DEFAULT_TESTIMONIALS = [
  {
    name: "Siddharth Nair",
    role: "Senior Backend Engineer",
    message:
      "Strong grasp of backend fundamentals, clean API design, and careful handling of edge cases and state transitions.",
  },
  {
    name: "Neha Kulkarni",
    role: "Full-Stack Tech Lead",
    message:
      "Connects React UI flows with Node.js services smoothly and takes ownership from feature design through deployment.",
  },
  {
    name: "Karan Malhotra",
    role: "Cloud & DevOps Engineer",
    message:
      "Approaches caching, containerization, and service reliability methodically instead of relying on guesswork.",
  },
  {
    name: "Meera Krishnan",
    role: "Engineering Manager",
    message:
      "Consistent problem solver with clear communication, disciplined execution, and a practical engineering mindset.",
  },
  {
    name: "Aditya Deshmukh",
    role: "Frontend Architect",
    message:
      "Builds structured, responsive interfaces with reliable state management and attention to usability details.",
  },
  {
    name: "Ritika Sengupta",
    role: "Applied AI & Product Engineer",
    message:
      "Quick to integrate AI workflows into real user features while keeping latency, validation, and fallback paths in mind.",
  },
];

// Card-only non-blue palette (Emerald / Amber Gold / Purple)
const CARD_STYLES = [
  {
    border: "border-emerald-400/25",
    hoverBorder: "hover:border-emerald-400/65",
    hoverShadow: "hover:shadow-[0_16px_40px_rgba(16,185,129,0.2)]",
    line: "via-emerald-400",
    icon: "text-emerald-400/75",
    author: "text-emerald-300",
  },
  {
    border: "border-amber-400/25",
    hoverBorder: "hover:border-amber-400/65",
    hoverShadow: "hover:shadow-[0_16px_40px_rgba(245,158,11,0.2)]",
    line: "via-amber-400",
    icon: "text-amber-400/75",
    author: "text-amber-300",
  },
  {
    border: "border-purple-400/25",
    hoverBorder: "hover:border-purple-400/65",
    hoverShadow: "hover:shadow-[0_16px_40px_rgba(168,85,247,0.2)]",
    line: "via-purple-400",
    icon: "text-purple-400/75",
    author: "text-purple-300",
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

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState(DEFAULT_TESTIMONIALS);
  const [showModal, setShowModal] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    role: "",
    message: "",
  });

  const trackRef = useRef(null);
  const singleSetWidthRef = useRef(0);
  const x = useMotionValue(0);

  // -1 = moves right-to-left (scroll down), +1 = moves left-to-right (scroll up)
  const directionRef = useRef(-1);
  const scrollBoostRef = useRef(0);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    fetchTestimonials();
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < 2) return;

      // Flip direction immediately without touching `x` so cards keep moving from current spot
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
  }, [testimonials.length, x]);

  useAnimationFrame((_, deltaMs) => {
    if (isPaused) return;

    const setWidth = singleSetWidthRef.current;
    if (!setWidth) return;

    const baseSpeed = 65;
    const currentSpeed = baseSpeed + scrollBoostRef.current;
    scrollBoostRef.current *= 0.9;

    const moveBy = directionRef.current * currentSpeed * (deltaMs / 1000);
    let nextX = x.get() + moveBy;

    // Seamless circular wrap around the middle set [-2 * setWidth, -setWidth]
    if (nextX <= -setWidth * 2) {
      nextX += setWidth;
    } else if (nextX >= -setWidth) {
      nextX -= setWidth;
    }

    x.set(nextX);
  });

  const fetchTestimonials = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API}/api/testimonials`
      );
      if (Array.isArray(res.data) && res.data.length > 0) {
        setTestimonials([...DEFAULT_TESTIMONIALS, ...res.data]);
      } else {
        setTestimonials(DEFAULT_TESTIMONIALS);
      }
    } catch {
      setTestimonials(DEFAULT_TESTIMONIALS);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setSubmitting(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API}/api/testimonials`,
        form
      );
      setTestimonials((prev) => [res.data, ...prev]);
      setForm({ name: "", role: "", message: "" });
      setShowModal(false);
      fetchTestimonials();
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const circularTrackItems = [
    ...testimonials,
    ...testimonials,
    ...testimonials,
  ];

  return (
    <section
      id="testimonials"
      aria-label="Testimonials"
      className="relative overflow-hidden bg-black py-20 text-white sm:py-28"
    >
      <ThemeGlows />

      {/* Heading */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.25 }}
            className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl"
          >
            Testimonials
          </motion.h2>
          <div className="mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed]" />
        </div>
      </div>

      {/* Full-Bleed Circular Loop Track */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="relative z-10 w-screen max-w-full overflow-hidden py-4"
      >
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max will-change-transform"
        >
          {circularTrackItems.map((item, index) => {
            const cardStyle = CARD_STYLES[index % CARD_STYLES.length];

            return (
              <div
                key={`${item.name}-${index}`}
                className="w-[270px] flex-shrink-0 pr-5 sm:w-[320px] sm:pr-7 md:w-[360px]"
              >
                <div
                  className={`group relative flex h-full flex-col justify-between rounded-2xl border bg-[#07110d]/95 p-5 opacity-100 shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 sm:p-6 ${cardStyle.border} ${cardStyle.hoverBorder} ${cardStyle.hoverShadow}`}
                >
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent ${cardStyle.line} to-transparent opacity-65 transition-opacity group-hover:opacity-100`}
                  />

                  <div>
                    <FiMessageSquare
                      className={`mb-3 ${cardStyle.icon}`}
                      size={18}
                    />
                    <p className="text-sm leading-relaxed text-gray-200 italic sm:text-base">
                      &ldquo;{item.message}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-3.5">
                    <div
                      className={`text-sm font-bold sm:text-base ${cardStyle.author}`}
                    >
                      {item.name}
                    </div>
                    {item.role && (
                      <div className="mt-0.5 text-xs text-gray-400 sm:text-sm">
                        {item.role}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

     
      {/* Add Testimonial CTA */}
      <div className="relative z-10 mx-auto mt-8 flex max-w-7xl justify-center px-4 sm:px-6 lg:px-10">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:shadow-[0_0_24px_rgba(0,212,255,0.4)]"
        >
          <FiPlus size={16} />
          <span>Add Testimonial</span>
        </motion.button>
      </div>

      {/* Responsive Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 16 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#080d1b] p-6 shadow-2xl sm:p-8"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent" />

              <div className="mb-6 flex items-center justify-between">
                <h3 className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
                  Add Your Testimonial
                </h3>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  aria-label="Close modal"
                  className="rounded-lg border border-white/10 p-1.5 text-gray-400 transition hover:border-white/25 hover:text-white"
                >
                  <FiX size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-300">
                    Your Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Rohan Sharma"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#090e1c] px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-cyan-400"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-300">
                    Your Role / Organization
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. SDE at TechCorp"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#090e1c] px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-300">
                    Your Message <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Share your experience working together..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#090e1c] px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-cyan-400"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="w-1/2 rounded-xl border border-white/15 py-2.5 text-sm font-medium text-gray-200 transition hover:bg-white/10"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-1/2 rounded-xl bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:opacity-95 disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}