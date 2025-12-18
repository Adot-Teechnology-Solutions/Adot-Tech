"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const phases = [
  {
    number: "01",
    title: "Deep Comprehension",
    subtitle: "Problem Analysis",
    description:
      "Before proposing any technology, we deeply understand your challenge. Through stakeholder interviews, process mapping, and domain analysis, we uncover the root cause—not just symptoms.",
    duration: "1-2 weeks",
    deliverables: ["Requirements document", "Process flow analysis", "Risk assessment"],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Architectural Vision",
    subtitle: "Solution Design",
    description:
      "We architect solutions that are practical, scalable, and secure. Our design phase produces comprehensive blueprints that anticipate future growth while addressing immediate needs.",
    duration: "2-3 weeks",
    deliverables: ["System architecture", "Technical specifications", "Development roadmap"],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 3h18v18H3z" />
        <path d="M3 9h18M9 9v12M15 9v12" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Precision Crafting",
    subtitle: "Development & Implementation",
    description:
      "We build with quality, transparency, and best practices. Our agile methodology ensures continuous visibility, regular deliverables, and the flexibility to adapt as insights emerge.",
    duration: "4-16 weeks",
    deliverables: ["Working software", "Documentation", "Test coverage reports"],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Sustained Excellence",
    subtitle: "Deployment & Support",
    description:
      "We ensure smooth delivery and long-term system stability. Our partnership extends beyond launch with dedicated support, monitoring, and continuous improvement cycles.",
    duration: "Ongoing",
    deliverables: ["Production deployment", "Training & handover", "Support agreement"],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
];

export function Methodology() {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [activePhase, setActivePhase] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  useEffect(() => {
    if (!timelineRef.current) return;

    const phases = timelineRef.current.querySelectorAll(".phase-card");

    phases.forEach((phase, index) => {
      ScrollTrigger.create({
        trigger: phase,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActivePhase(index),
        onEnterBack: () => setActivePhase(index),
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="methodology"
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #102a43 0%, #0a1929 100%)' }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(251, 191, 36, 0.3) 1px, transparent 1px), 
                             linear-gradient(90deg, rgba(251, 191, 36, 0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1.5 glass rounded-full text-fluid-xs uppercase tracking-widest text-radiant-400 mb-6"
          >
            System Lifecycle
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-fluid-5xl font-bold mb-6"
          >
            <span className="text-silk-100">The </span>
            <span className="gradient-text-nurture">Nurturing</span>
            <span className="text-silk-100"> Process</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-fluid-lg text-silk-400 max-w-2xl mx-auto"
          >
            Every solution follows our proven methodology—a careful balance of
            structure and adaptability that guides ideas from conception to
            sustained excellence.
          </motion.p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-midnight-700 hidden lg:block">
            <motion.div
              className="w-full bg-gradient-to-b from-radiant-400 to-nurture-500"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Phase Cards */}
          <div className="space-y-16 lg:space-y-32">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.number}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                className={`phase-card relative grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  index % 2 === 0 ? "" : "lg:direction-rtl"
                }`}
              >
                {/* Node on timeline */}
                <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center justify-center">
                  <motion.div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                      activePhase >= index
                        ? "bg-radiant-400 text-midnight-950 glow-radiant"
                        : "bg-midnight-800 text-silk-500 border border-midnight-600"
                    }`}
                    animate={
                      activePhase === index
                        ? { scale: [1, 1.2, 1] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.5 }}
                  >
                    {phase.icon}
                  </motion.div>
                </div>

                {/* Content Card */}
                <div
                  className={`${
                    index % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16 lg:col-start-2"
                  }`}
                >
                  <div
                    className={`glass p-8 rounded-3xl relative overflow-hidden group hover:border-radiant-400/30 transition-colors ${
                      index % 2 === 0 ? "" : "lg:direction-ltr"
                    }`}
                  >
                    {/* Phase Number Background */}
                    <span className="absolute top-4 right-4 font-display text-8xl font-bold text-white/5">
                      {phase.number}
                    </span>

                    {/* Mobile Icon */}
                    <div
                      className={`lg:hidden w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                        activePhase >= index
                          ? "bg-radiant-400 text-midnight-950"
                          : "bg-midnight-800 text-silk-500"
                      }`}
                    >
                      {phase.icon}
                    </div>

                    {/* Subtitle */}
                    <span className="text-fluid-xs uppercase tracking-widest text-radiant-400 mb-2 block">
                      {phase.subtitle}
                    </span>

                    {/* Title */}
                    <h3 className="font-display text-fluid-3xl font-bold text-silk-100 mb-4">
                      {phase.title}
                    </h3>

                    {/* Description */}
                    <p className="text-fluid-base text-silk-400 mb-6 leading-relaxed">
                      {phase.description}
                    </p>

                    {/* Meta Info */}
                    <div
                      className={`flex flex-wrap gap-4 ${
                        index % 2 === 0 ? "lg:justify-end" : ""
                      }`}
                    >
                      <span className="px-3 py-1 rounded-full bg-midnight-800 text-fluid-xs text-silk-300">
                        Duration: {phase.duration}
                      </span>
                    </div>

                    {/* Deliverables */}
                    <div className={`mt-6 ${index % 2 === 0 ? "lg:text-right" : ""}`}>
                      <span className="text-fluid-xs uppercase tracking-widest text-silk-500 mb-2 block">
                        Deliverables
                      </span>
                      <ul
                        className={`flex flex-wrap gap-2 ${
                          index % 2 === 0 ? "lg:justify-end" : ""
                        }`}
                      >
                        {phase.deliverables.map((deliverable) => (
                          <li
                            key={deliverable}
                            className="px-3 py-1 glass-light rounded-full text-fluid-xs text-silk-300"
                          >
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Empty grid cell for alternating layout */}
                {index % 2 === 0 ? (
                  <div className="hidden lg:block" />
                ) : (
                  <div className="hidden lg:block lg:col-start-1 lg:row-start-1" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-20 text-center"
        >
          <p className="text-fluid-xl text-silk-300 mb-6">
            Ready to begin your transformation journey?
          </p>
          <a href="#contact" className="btn-primary inline-flex items-center gap-2">
            Start the Conversation
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

