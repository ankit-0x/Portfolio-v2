import React, { useEffect, useState, useRef, useMemo } from "react";
import gsap from "gsap";

export default function IntroAnimation({ onFinish }) {
  const greetings = useMemo(
    () => [
      "Hello",
      "नमस्ते",
      "सत श्री अकाल",
      "केम छो",
      "வணக்கம்",
      "నమస్కారం",
      "Hola",
      "Bonjour",
      "Ciao",
      "Salam",
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const overlayRef = useRef(null);
  const greetingRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    let stepTimer;
    let exitTimer;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        greetingRef.current,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          ease: "power2.out",
          clearProps: "transform",
        }
      );

      if (index < greetings.length - 1) {
        stepTimer = setTimeout(() => {
          setIndex((prev) => prev + 1);
        }, 320);
      } else {
        exitTimer = setTimeout(() => {
          const tl = gsap.timeline({
            onComplete: () => {
              onFinish?.();
            },
          });

          tl.to(overlayRef.current, {
            y: "-100vh",
            duration: 1.1,
            ease: "power3.inOut",
          });

          if (pathRef.current) {
            tl.to(
              pathRef.current,
              {
                attr: { d: "M0,0 L0,300 Q720,900 1440,300 L1440,0 Z" },
                duration: 1.1,
                ease: "power3.inOut",
              },
              "<"
            );
          }
        }, 450);
      }
    }, overlayRef);

    return () => {
      clearTimeout(stepTimer);
      clearTimeout(exitTimer);
      ctx.revert();
    };
  }, [index, greetings.length, onFinish]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden text-white pointer-events-none"
    >
      <h1
        ref={greetingRef}
        className="relative z-20 text-5xl font-bold md:text-7xl lg:text-8xl"
      >
        {greetings[index]}
      </h1>

      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <path
          ref={pathRef}
          fill="black"
          d="M0,0 L0,900 L1440,900 L1440,0 Z"
        />
      </svg>
    </div>
  );
}