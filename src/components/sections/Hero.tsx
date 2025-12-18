"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";

// Dynamically import Three.js component to avoid SSR issues
const NurtureCore = dynamic(
  () => import("@/components/three/NurtureCore").then((mod) => mod.NurtureCore),
  { ssr: false }
);

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      setScrollProgress(v);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    if (!textRef.current) return;

    const chars = textRef.current.querySelectorAll(".char");
    
    gsap.fromTo(
      chars,
      {
        opacity: 0,
        y: 100,
        rotateX: -90,
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.03,
        delay: 0.5,
      }
    );
  }, []);

  const headline = "Engineering the Foundation of Your Success";
  const words = headline.split(" ");

  return (
    <section
      ref={containerRef}
      className="relative min-h-[120vh] flex items-start justify-center overflow-hidden"
      style={{ background: '#0a1929' }}
    >
      {/* Three.js Background */}
      <NurtureCore scrollProgress={scrollProgress} />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-midnight-950/90 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-midnight-950/50 z-10 pointer-events-none" />

      {/* Content */}
      <motion.div
        style={{ opacity, y, scale }}
        className="relative z-20 text-center px-6 pt-32 md:pt-40 max-w-6xl mx-auto"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass-radiant rounded-full mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-radiant-400 animate-pulse" />
          <span className="text-fluid-sm text-silk-200 font-medium">
            Technology with a Pulse
          </span>
        </motion.div>

        {/* Main Headline */}
        <div ref={textRef} className="mb-8 perspective-1000">
          <h1 className="font-display text-fluid-hero font-bold leading-[0.9] tracking-tight">
            {words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-[0.25em]">
                {word.split("").map((char, charIndex) => (
                  <span
                    key={charIndex}
                    className={`char inline-block ${
                      word === "Foundation" || word === "Success"
                        ? "gradient-text"
                        : "text-silk-100"
                    }`}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h1>
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="text-fluid-xl text-silk-300 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          <span className="text-radiant-400">Adot</span> means &ldquo;Mom&rdquo; — the
          foundation of nurturing and protection.{" "}
          <span className="text-silk-100">
            We bring that same foundational care to every solution we engineer.
          </span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a href="#contact" className="btn-primary text-lg">
            Start Your Journey
            <span className="ml-2">→</span>
          </a>
          <a href="#methodology" className="btn-secondary text-lg">
            Our Methodology
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-32 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-3">
            <span className="text-fluid-xs text-silk-400 uppercase tracking-widest">
              Scroll to Explore
            </span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-silk-400/50 flex items-start justify-center p-2"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-radiant-400"
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Aurora Background Effect */}
      <div className="aurora-bg absolute inset-0 z-0" />
    </section>
  );
}

