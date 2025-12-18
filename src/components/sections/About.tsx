"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const values = [
  {
    title: "Problem-First Philosophy",
    description: "We solve challenges, not sell technologies. Our approach starts with deep understanding before proposing any solution.",
  },
  {
    title: "Architectural Integrity",
    description: "Every system we build is designed with structural soundness that withstands scaling, evolution, and the test of time.",
  },
  {
    title: "Adaptive Excellence",
    description: "Technology changes rapidly. Our solutions are built to adapt, ensuring your investment remains relevant and powerful.",
  },
  {
    title: "Enduring Partnership",
    description: "Beyond delivery, we commit to long-term relationships, providing ongoing support and evolution guidance.",
  },
];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section ref={containerRef} className="relative py-32 px-6 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0a1929 0%, #102a43 100%)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block px-4 py-1.5 glass rounded-full text-fluid-xs uppercase tracking-widest text-radiant-400 mb-6"
            >
              About Adot
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-fluid-4xl font-bold mb-6"
            >
              <span className="text-silk-100">Technology Consulting with a </span>
              <span className="gradient-text-nurture">Heartbeat</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 text-fluid-base text-silk-400 leading-relaxed"
            >
              <p>
                <span className="text-radiant-400 font-semibold">Adot Technology Solution</span> is 
                a technology consulting and software development company that delivers tailored 
                digital solutions to complex business and institutional challenges.
              </p>

              <p>
                Our name carries deep meaning—&ldquo;Adot&rdquo; means &ldquo;Mother&rdquo; in Amharic, 
                representing the nurturing, foundational care we bring to every project. Like a mother, 
                we protect, guide, and help your ideas grow from conception to maturity.
              </p>

              <p>
                We design, build, and maintain software systems that improve efficiency, scalability, 
                and decision-making across public and private sectors. Our work isn&apos;t limited to a 
                single platform or technology—we focus on understanding the problem first and 
                engineering the right solution.
              </p>
            </motion.div>

            {/* Mission & Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 grid sm:grid-cols-2 gap-6"
            >
              <div className="glass p-6 rounded-2xl">
                <h3 className="font-display text-fluid-lg font-bold text-radiant-400 mb-3">
                  Our Mission
                </h3>
                <p className="text-fluid-sm text-silk-400">
                  To solve real-world problems through reliable, secure, and scalable software 
                  solutions that empower organizations and individuals to operate more effectively.
                </p>
              </div>

              <div className="glass p-6 rounded-2xl">
                <h3 className="font-display text-fluid-lg font-bold text-nurture-400 mb-3">
                  Our Vision
                </h3>
                <p className="text-fluid-sm text-silk-400">
                  To become a trusted technology partner for institutions and startups by delivering 
                  innovative, sustainable, and impact-driven software solutions.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Values */}
          <div className="relative">
            {/* Decorative Background */}
            <div className="absolute -inset-10 bg-gradient-radial from-radiant-400/10 to-transparent rounded-full blur-3xl" />

            <div className="relative space-y-4">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="group"
                >
                  <div className="glass p-6 rounded-2xl hover:border-radiant-400/30 transition-all duration-300 relative overflow-hidden">
                    {/* Number */}
                    <span className="absolute top-4 right-4 font-display text-4xl font-bold text-white/5 group-hover:text-white/10 transition-colors">
                      0{index + 1}
                    </span>

                    <h4 className="font-display text-fluid-lg font-bold text-silk-100 mb-2 group-hover:text-radiant-300 transition-colors">
                      {value.title}
                    </h4>

                    <p className="text-fluid-sm text-silk-400">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

