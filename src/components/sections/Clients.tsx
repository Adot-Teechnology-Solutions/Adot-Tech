"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const clientTypes = [
  {
    title: "Government Institutions",
    description:
      "Supporting digital transformation initiatives for public sector organizations with secure, compliant, and citizen-centric solutions.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 21h18M3 10h18M5 6l7-4 7 4M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" />
      </svg>
    ),
    color: "radiant",
  },
  {
    title: "Private Enterprises",
    description:
      "Empowering businesses of all sizes with custom technology solutions that drive competitive advantage and operational excellence.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
      </svg>
    ),
    color: "nurture",
  },
  {
    title: "Startups & Innovators",
    description:
      "From idea validation to full-scale deployment, we help visionaries transform concepts into market-ready products with speed and precision.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    color: "growth",
  },
  {
    title: "NGOs & Development Orgs",
    description:
      "Building impactful technology solutions for organizations driving social change and community development across sectors.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
        <path d="M2 12h20" />
      </svg>
    ),
    color: "radiant",
  },
];

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support Coverage" },
  { value: "∞", label: "Growth Potential" },
];

export function Clients() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const colorMap: { [key: string]: string } = {
    radiant: "from-radiant-400 to-radiant-600",
    nurture: "from-nurture-400 to-nurture-600",
    growth: "from-growth-400 to-growth-600",
  };

  return (
    <section ref={containerRef} className="relative py-32 px-6 overflow-hidden" style={{ background: '#0d2137' }}>
      {/* Background Effect */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-radiant-400/5 blur-3xl" />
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
            Who We Serve
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-fluid-5xl font-bold mb-6"
          >
            <span className="text-silk-100">Partners in </span>
            <span className="gradient-text">Digital Sovereignty</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-fluid-lg text-silk-400 max-w-2xl mx-auto"
          >
            We work with organizations at every stage—from early-stage validation
            to enterprise-scale transformation—providing the technological
            foundation for sustained success.
          </motion.p>
        </div>

        {/* Client Types Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {clientTypes.map((client, index) => (
            <motion.div
              key={client.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group"
            >
              <div className="glass h-full p-8 rounded-3xl relative overflow-hidden hover:border-radiant-400/30 transition-all duration-500">
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${colorMap[client.color]}`}
                />

                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${colorMap[client.color]} mb-6`}
                >
                  <div className="text-white">{client.icon}</div>
                </div>

                {/* Content */}
                <h3 className="font-display text-fluid-2xl font-bold text-silk-100 mb-3 group-hover:text-radiant-300 transition-colors">
                  {client.title}
                </h3>

                <p className="text-fluid-base text-silk-400 leading-relaxed">
                  {client.description}
                </p>

                {/* Decorative Element */}
                <div className="absolute bottom-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity">
                  {client.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="glass-radiant p-8 md:p-12 rounded-3xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-fluid-4xl md:text-fluid-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-fluid-sm text-silk-400 uppercase tracking-widest">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

