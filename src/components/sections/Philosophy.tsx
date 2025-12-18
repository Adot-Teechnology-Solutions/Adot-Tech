"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const principles = [
  {
    number: "01",
    title: "Digital Guardianship",
    description:
      "Like a mother's protective embrace, we architect systems that shield your operations from vulnerabilities while enabling growth. Security isn't an afterthought—it's woven into our foundational architecture.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    color: "from-radiant-400 to-radiant-600",
  },
  {
    number: "02",
    title: "Nurturing Innovation",
    description:
      "We nurture your ideas from infancy to enterprise scale. Every solution begins as a seed of possibility, carefully cultivated through our proven methodology until it blossoms into transformative technology.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22V8M12 8c0-4 3-6 6-6M12 8c0-4-3-6-6-6" />
        <path d="M5 12c0 4.5 3 8 7 10 4-2 7-5.5 7-10" />
      </svg>
    ),
    color: "from-nurture-400 to-nurture-600",
  },
  {
    number: "03",
    title: "Foundational Architecture",
    description:
      "True scalability demands an unshakeable foundation. We engineer systems with architectural integrity that withstands the test of time, growth, and evolving technological landscapes.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="10" width="18" height="11" rx="2" />
        <path d="M12 2L3 10h18L12 2z" />
        <path d="M8 21v-4h8v4" />
      </svg>
    ),
    color: "from-growth-400 to-growth-600",
  },
  {
    number: "04",
    title: "Adaptive Engineering",
    description:
      "Technology evolves, and so must your solutions. Our adaptive engineering approach ensures your systems remain relevant, efficient, and capable of embracing tomorrow's possibilities.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
    color: "from-midnight-300 to-midnight-500",
  },
];

export function Philosophy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section ref={containerRef} className="relative py-32 px-6 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0a1929 0%, #102a43 100%)' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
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
            The Adot Philosophy
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-fluid-5xl font-bold mb-6"
          >
            <span className="text-silk-100">Principles of </span>
            <span className="gradient-text-nurture">Care</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-fluid-lg text-silk-400 max-w-2xl mx-auto"
          >
            &ldquo;Adot&rdquo; means Mother—the foundation of growth, protection, and
            unwavering support. These principles guide every solution we create.
          </motion.p>
        </div>

        {/* Principles Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.number}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group relative"
            >
              <div className="animated-border h-full">
                <div className="glass h-full p-8 rounded-3xl relative overflow-hidden">
                  {/* Gradient Glow on Hover */}
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${principle.color}`}
                  />

                  {/* Number */}
                  <span className="absolute top-6 right-6 font-display text-6xl font-bold text-white/5 group-hover:text-white/10 transition-colors">
                    {principle.number}
                  </span>

                  {/* Icon */}
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${principle.color} mb-6`}
                  >
                    <div className="text-white">{principle.icon}</div>
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-fluid-2xl font-bold text-silk-100 mb-4 group-hover:text-radiant-300 transition-colors">
                    {principle.title}
                  </h3>

                  <p className="text-fluid-base text-silk-400 leading-relaxed">
                    {principle.description}
                  </p>

                  {/* Decorative Line */}
                  <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <blockquote className="text-fluid-2xl font-display italic text-silk-300 max-w-3xl mx-auto">
            &ldquo;Reliability is in our DNA. We don&apos;t just build software—we
            engineer{" "}
            <span className="text-radiant-400">digital guardianship</span> for your
            organization&apos;s future.&rdquo;
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}

