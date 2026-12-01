import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiMail,
  FiPhone,
  FiMapPin,
  FiActivity,
  FiCopy,
  FiCheck,
} from "react-icons/fi";

import ParticlesBackground from "../components/ParticlesBackground.jsx";

const API_BASE_URL = import.meta.env.VITE_API || "";

const PENDULUM_CHAINS = [
  {
    id: "left-chain",
    topRopeLength: 34,
    middleRopeLength: 32,
    swingAngle: 2.4,
    topCard: {
      id: "email",
      label: "Email",
      value: "ankitkumar153060@gmail.com",
      copyValue: "ankitkumar153060@gmail.com",
      icon: FiMail,
      accent: "#00d4ff",
    },
    bottomCard: {
      id: "location",
      label: "Location",
      value: "Yamunanagar, Haryana, India",
      copyValue: null,
      icon: FiMapPin,
      accent: "#7c3aed",
      secondarySwing: -2.0,
    },
  },
  {
    id: "right-chain",
    topRopeLength: 48,
    middleRopeLength: 28,
    swingAngle: -2.3,
    topCard: {
      id: "phone",
      label: "Phone",
      value: "+91 93508 10727",
      copyValue: "+919350810727",
      icon: FiPhone,
      accent: "#3b82f6",
    },
    bottomCard: {
      id: "availability",
      label: "Focus & Opportunities",
      value: "SDE & Full-Stack Roles",
      copyValue: null,
      icon: FiActivity,
      accent: "#00d4ff",
      secondarySwing: 2.0,
    },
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

function BraidedRope({ length, accent }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex flex-col items-center leading-none"
    >
      {/* Top Anchor Ring */}
      <span
        style={{
          borderColor: accent,
          backgroundColor: "#080d1b",
          boxShadow: `0 0 8px ${accent}99`,
        }}
        className="relative z-10 block h-2.5 w-2.5 shrink-0 rounded-full border-2"
      />
      {/* Braided Cord */}
      <span
        style={{
          height: `${length}px`,
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            ${accent},
            ${accent} 3px,
            rgba(255, 255, 255, 0.35) 3px,
            rgba(255, 255, 255, 0.35) 5px
          )`,
          boxShadow: `0 0 8px ${accent}55`,
        }}
        className="block w-[2.5px] shrink-0"
      />
      {/* Bottom Hook Ring */}
      <span
        style={{
          borderColor: accent,
          backgroundColor: "#080d1b",
          boxShadow: `0 0 8px ${accent}99`,
        }}
        className="relative z-10 block h-2.5 w-2.5 shrink-0 rounded-full border-2"
      />
    </div>
  );
}

/* Symmetric Quadratic Curve: M 0 20 Q 300 44, 600 20
   Desktop knots at x=150 & x=450 (y=29); Mobile single-column center knot at x=300 (y=32) */
function SymmetricCurvedBranch() {
  const pathD = "M 0 20 Q 300 44, 600 20";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[44px] w-full select-none"
    >
      <svg
        viewBox="0 0 600 44"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient
            id="exact-branch-grad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <path
          d={pathD}
          fill="none"
          stroke="url(#exact-branch-grad)"
          strokeWidth="8"
          strokeOpacity="0.16"
          strokeLinecap="round"
        />
        <path
          d={pathD}
          fill="none"
          stroke="url(#exact-branch-grad)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function ContactCardBox({ card, copiedId, onCopy }) {
  const Icon = card.icon;
  const isCopied = copiedId === card.id;

  return (
    <div
      style={{
        borderColor: `${card.accent}65`,
        boxShadow: `0 12px 28px -8px ${card.accent}38`,
      }}
      className="-mt-[2px] w-full rounded-2xl border bg-[#080d1b]/95 p-4 backdrop-blur-md transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_28px_rgba(0,212,255,0.25)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span
          style={{
            color: card.accent,
            backgroundColor: `${card.accent}18`,
            borderColor: `${card.accent}45`,
          }}
          className="flex h-9 w-9 items-center justify-center rounded-xl border"
        >
          <Icon size={17} />
        </span>

        {card.copyValue && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onCopy(card.id, card.copyValue);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-[#090e1c] px-2.5 py-1 text-[11px] font-medium text-cyan-300 transition hover:border-cyan-400/50"
          >
            {isCopied ? <FiCheck size={12} /> : <FiCopy size={12} />}
            <span>{isCopied ? "Copied" : "Copy"}</span>
          </button>
        )}
      </div>

      <p className="mt-3 text-xs font-medium text-gray-400">{card.label}</p>
      <p className="mt-0.5 truncate text-sm font-bold text-white">
        {card.value}
      </p>
    </div>
  );
}

function CoupledBranchPendulums() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (id, text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Curved Branch in Open Air */}
      <SymmetricCurvedBranch />

      {/* Mobile: Single-Column Coupled Vertical Chain (All 4 cards linked in one chain) */}
      <motion.div
        whileHover={{
          rotate: [0, 1.8, -1.8, 0.8, 0],
          transition: { duration: 1.35, ease: "easeInOut" },
        }}
        whileTap={{
          rotate: [0, 2.2, -2.2, 1.0, 0],
          transition: { duration: 1.15, ease: "easeInOut" },
        }}
        style={{ transformOrigin: "top center" }}
        className="-mt-[17px] flex w-full max-w-sm transform-gpu flex-col items-center sm:hidden"
      >
        <BraidedRope
          length={28}
          accent={PENDULUM_CHAINS[0].topCard.accent}
        />
        <ContactCardBox
          card={PENDULUM_CHAINS[0].topCard}
          copiedId={copiedId}
          onCopy={handleCopy}
        />

        <div className="-mt-[2px] flex w-full flex-col items-center">
          <BraidedRope
            length={24}
            accent={PENDULUM_CHAINS[0].bottomCard.accent}
          />
          <ContactCardBox
            card={PENDULUM_CHAINS[0].bottomCard}
            copiedId={copiedId}
            onCopy={handleCopy}
          />
        </div>

        <div className="-mt-[2px] flex w-full flex-col items-center">
          <BraidedRope
            length={24}
            accent={PENDULUM_CHAINS[1].topCard.accent}
          />
          <ContactCardBox
            card={PENDULUM_CHAINS[1].topCard}
            copiedId={copiedId}
            onCopy={handleCopy}
          />
        </div>

        <div className="-mt-[2px] flex w-full flex-col items-center">
          <BraidedRope
            length={24}
            accent={PENDULUM_CHAINS[1].bottomCard.accent}
          />
          <ContactCardBox
            card={PENDULUM_CHAINS[1].bottomCard}
            copiedId={copiedId}
            onCopy={handleCopy}
          />
        </div>
      </motion.div>

      {/* Desktop: Two Coupled Double-Pendulum Chains */}
      <div className="hidden w-full grid-cols-2 gap-4 sm:grid">
        {PENDULUM_CHAINS.map((chain) => (
          <motion.div
            key={chain.id}
            whileHover={{
              rotate: [
                0,
                chain.swingAngle,
                -chain.swingAngle * 0.65,
                chain.swingAngle * 0.3,
                0,
              ],
              transition: { duration: 1.35, ease: "easeInOut" },
            }}
            style={{ transformOrigin: "top center" }}
            className="-mt-[20px] flex transform-gpu flex-col items-center"
          >
            {/* Top Rope Locked Exactly Onto Branch Knot */}
            <BraidedRope
              length={chain.topRopeLength}
              accent={chain.topCard.accent}
            />

            {/* Row 1 Box (Top Pendulum) */}
            <ContactCardBox
              card={chain.topCard}
              copiedId={copiedId}
              onCopy={handleCopy}
            />

            {/* Coupled Lower Pendulum Hanging Directly From Row 1 Box's Bottom */}
            <motion.div
              whileHover={{
                rotate: [
                  0,
                  chain.bottomCard.secondarySwing,
                  -chain.bottomCard.secondarySwing * 0.6,
                  0,
                ],
                transition: { duration: 1.15, ease: "easeInOut" },
              }}
              style={{ transformOrigin: "top center" }}
              className="-mt-[2px] flex w-full transform-gpu flex-col items-center"
            >
              <BraidedRope
                length={chain.middleRopeLength}
                accent={chain.bottomCard.accent}
              />

              {/* Row 2 Box (Bottom Pendulum) */}
              <ContactCardBox
                card={chain.bottomCard}
                copiedId={copiedId}
                onCopy={handleCopy}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    idea: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const successTimeoutRef = useRef(null);

  useEffect(() => {
    if (status !== "success") return;

    successTimeoutRef.current = setTimeout(() => {
      setStatus("");
    }, 4000);

    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
        successTimeoutRef.current = null;
      }
    };
  }, [status]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "budget" && value && !/^\d+$/.test(value)) return;
    if (name === "phone" && value && !/^[+\d\s()-]*$/.test(value)) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const required = ["name", "email", "phone", "service", "idea"];
    const newErrors = {};
    required.forEach((field) => {
      if (!formData[field].trim()) newErrors[field] = "Fill this field";
    });
    if (
      formData.service &&
      formData.service !== "Others" &&
      !formData.budget.trim()
    ) {
      newErrors.budget = "Fill this field";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (successTimeoutRef.current) {
      clearTimeout(successTimeoutRef.current);
      successTimeoutRef.current = null;
    }
    setStatus("sending");

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        budget: "",
        idea: "",
      });
    } catch (err) {
      console.error("Contact Form Error:", err);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative flex min-h-screen w-full items-center overflow-x-clip bg-black px-6 py-20 text-white md:px-10 lg:px-14"
    >
      <ParticlesBackground />
      <ThemeGlows />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Let’s Work{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed]" />
        </motion.div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-5">
            <CoupledBranchPendulums />
          </div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="group relative overflow-hidden rounded-2xl border border-white/12 bg-[#080d1b]/95 p-6 shadow-[0_14px_36px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/55 hover:shadow-[0_0_38px_rgba(0,212,255,0.2)] lg:col-span-7 sm:p-8"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent opacity-80" />

            <form
              className="flex flex-col gap-4"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col">
                  <label className="mb-1.5 text-sm font-medium text-gray-200">
                    Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`rounded-xl border bg-[#090e1c] px-4 py-3 text-sm text-white placeholder-gray-400 transition outline-none ${
                      errors.name
                        ? "border-red-500"
                        : "border-white/12 focus:border-cyan-400"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div className="flex flex-col">
                  <label className="mb-1.5 text-sm font-medium text-gray-200">
                    Email <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`rounded-xl border bg-[#090e1c] px-4 py-3 text-sm text-white placeholder-gray-400 transition outline-none ${
                      errors.email
                        ? "border-red-500"
                        : "border-white/12 focus:border-cyan-400"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col">
                <label className="mb-1.5 text-sm font-medium text-gray-200">
                  Phone Number <span className="text-cyan-400">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`rounded-xl border bg-[#090e1c] px-4 py-3 text-sm text-white placeholder-gray-400 transition outline-none ${
                    errors.phone
                      ? "border-red-500"
                      : "border-white/12 focus:border-cyan-400"
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                )}
              </div>

              <div
                className={`grid grid-cols-1 gap-4 ${
                  formData.service && formData.service !== "Others"
                    ? "sm:grid-cols-2"
                    : ""
                }`}
              >
                <div className="flex flex-col">
                  <label className="mb-1.5 text-sm font-medium text-gray-200">
                    Inquiry Type <span className="text-cyan-400">*</span>
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`rounded-xl border bg-[#090e1c] px-4 py-3 text-sm text-white transition outline-none ${
                      errors.service
                        ? "border-red-500"
                        : "border-white/12 focus:border-cyan-400"
                    }`}
                  >
                    <option
                      value=""
                      disabled
                      className="bg-[#080d1b] text-gray-400"
                    >
                      Select an option
                    </option>
                    <option
                      value="Full-Stack Web App"
                      className="bg-[#080d1b] text-white"
                    >
                      Full-Stack Web App
                    </option>
                    <option
                      value="Backend & APIs"
                      className="bg-[#080d1b] text-white"
                    >
                      Backend &amp; APIs
                    </option>
                    <option
                      value="AI / Realtime Feature"
                      className="bg-[#080d1b] text-white"
                    >
                      AI / Realtime Feature
                    </option>
                    <option value="Others" className="bg-[#080d1b] text-white">
                      Others
                    </option>
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.service}
                    </p>
                  )}
                </div>

                {formData.service && formData.service !== "Others" && (
                  <div className="flex flex-col">
                    <label className="mb-1.5 text-sm font-medium text-gray-200">
                      Estimated Budget (INR) <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="budget"
                      placeholder="e.g. 10000"
                      value={formData.budget}
                      onChange={handleChange}
                      className={`rounded-xl border bg-[#090e1c] px-4 py-3 text-sm text-white placeholder-gray-400 transition outline-none ${
                        errors.budget
                          ? "border-red-500"
                          : "border-white/12 focus:border-cyan-400"
                      }`}
                    />
                    {errors.budget && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.budget}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-col">
                <label className="mb-1.5 text-sm font-medium text-gray-200">
                  Message <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  name="idea"
                  rows={5}
                  placeholder="Tell me about your role, project, or collaboration..."
                  value={formData.idea}
                  onChange={handleChange}
                  className={`rounded-xl border bg-[#090e1c] px-4 py-3 text-sm text-white placeholder-gray-400 transition outline-none ${
                    errors.idea
                      ? "border-red-500"
                      : "border-white/12 focus:border-cyan-400"
                  }`}
                />
                {errors.idea && (
                  <p className="mt-1 text-xs text-red-400">{errors.idea}</p>
                )}
              </div>

              {status && (
                <div
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium sm:text-sm ${
                    status === "success"
                      ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-300"
                      : status === "error"
                      ? "border-red-400/35 bg-red-500/10 text-red-300"
                      : "border-cyan-400/35 bg-cyan-500/10 text-cyan-300"
                  }`}
                >
                  {status === "success" && <FiCheckCircle size={16} />}
                  {status === "error" && <FiAlertCircle size={16} />}
                  <span>
                    {status === "sending"
                      ? "Sending..."
                      : status === "success"
                      ? "Message sent successfully."
                      : "Something went wrong. Please try again."}
                  </span>
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                disabled={status === "sending"}
                type="submit"
                className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00d4ff] via-[#3b82f6] to-[#7c3aed] py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-[0_0_28px_rgba(0,212,255,0.38)] disabled:opacity-60"
              >
                <FiSend size={16} />
                <span>
                  {status === "sending" ? "Sending..." : "Send Message"}
                </span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}