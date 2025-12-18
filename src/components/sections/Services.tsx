"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const services = [
  {
    id: "custom-software",
    title: "Custom Software Solutions",
    subtitle: "Architectural Excellence",
    description:
      "Bespoke software systems engineered to your organization's unique workflows, objectives, and growth trajectory. We architect solutions that scale with your ambitions.",
    features: [
      "Enterprise-grade architecture",
      "Domain-driven design",
      "Microservices & monolith expertise",
      "Legacy system modernization",
    ],
    visual: "code",
    gradient: "from-radiant-400/20 to-nurture-500/20",
    accentColor: "radiant-400",
  },
  {
    id: "web-platform",
    title: "Web & Platform Development",
    subtitle: "Digital Sovereignty",
    description:
      "Secure, scalable, and high-performance web applications that establish your digital sovereignty. Platforms built for institutional and commercial excellence.",
    features: [
      "Next-gen web technologies",
      "Progressive Web Apps (PWA)",
      "Real-time capabilities",
      "SEO & performance optimized",
    ],
    visual: "platform",
    gradient: "from-nurture-400/20 to-growth-500/20",
    accentColor: "nurture-400",
  },
  {
    id: "mobile-dev",
    title: "Mobile Application Development",
    subtitle: "Pocket-Scale Impact",
    description:
      "Cross-platform mobile solutions that transform user engagement and operational efficiency. Native experiences that users love, built with modern frameworks.",
    features: [
      "React Native & Flutter",
      "iOS & Android native",
      "Offline-first architecture",
      "Push notifications & real-time",
    ],
    visual: "mobile",
    gradient: "from-growth-400/20 to-midnight-300/20",
    accentColor: "growth-400",
  },
  {
    id: "automation",
    title: "System Automation & Digital Transformation",
    subtitle: "Operational Liberation",
    description:
      "Automate manual processes, modernize legacy systems, and drive digital transformation initiatives that free your organization to focus on what matters most.",
    features: [
      "Process automation (RPA)",
      "Workflow orchestration",
      "Legacy modernization",
      "Integration architecture",
    ],
    visual: "automation",
    gradient: "from-midnight-300/20 to-radiant-400/20",
    accentColor: "radiant-300",
  },
  {
    id: "backend-api",
    title: "Backend Systems & APIs",
    subtitle: "Foundational Infrastructure",
    description:
      "Robust backend architectures, database systems, and APIs that form the invisible backbone of complex applications. Scalability engineered from day one.",
    features: [
      "RESTful & GraphQL APIs",
      "Database architecture",
      "Cloud-native design",
      "Event-driven systems",
    ],
    visual: "backend",
    gradient: "from-radiant-400/20 to-growth-500/20",
    accentColor: "radiant-400",
  },
  {
    id: "maintenance",
    title: "Software Maintenance & Support",
    subtitle: "Enduring Partnership",
    description:
      "Ongoing system maintenance, performance optimization, and technical support ensuring long-term reliability. We're partners in your continued success.",
    features: [
      "24/7 monitoring",
      "Performance optimization",
      "Security updates",
      "Dedicated support team",
    ],
    visual: "support",
    gradient: "from-nurture-400/20 to-radiant-400/20",
    accentColor: "nurture-400",
  },
];

// Visual components for each service
function ServiceVisual({ type, isHovered }: { type: string; isHovered: boolean }) {
  const baseClasses = "absolute inset-0 transition-all duration-700";

  switch (type) {
    case "code":
      return (
        <div className={`${baseClasses} overflow-hidden`}>
          {/* Liquid code effect */}
          <div className={`liquid-code absolute inset-0 ${isHovered ? "opacity-100" : "opacity-50"}`}>
            <div className="absolute inset-0 flex flex-col gap-2 p-4 font-mono text-xs text-radiant-400/60">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: -100, opacity: 0 }}
                  animate={isHovered ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="flex gap-2"
                >
                  <span className="text-nurture-400">const</span>
                  <span className="text-silk-300">solution</span>
                  <span className="text-silk-500">=</span>
                  <span className="text-growth-400">{`{...}`}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      );

    case "automation":
      return (
        <div className={`${baseClasses} flex items-center justify-center`}>
          {/* Geometric shapes that shift */}
          <div className="relative w-32 h-32">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0"
                animate={
                  isHovered
                    ? {
                        rotate: [0, 90, 180, 270, 360],
                        scale: [1, 1.2, 1, 0.8, 1],
                      }
                    : { rotate: 0, scale: 1 }
                }
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "linear",
                }}
                style={{
                  border: "1px solid rgba(251, 191, 36, 0.3)",
                  borderRadius: isHovered ? "30%" : "0%",
                  transform: `rotate(${i * 45}deg) scale(${1 - i * 0.15})`,
                }}
              />
            ))}
            <motion.div
              className="absolute inset-1/4 bg-radiant-400/20 rounded-full"
              animate={isHovered ? { scale: [1, 1.5, 1] } : { scale: 1 }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>
      );

    case "platform":
      return (
        <div className={`${baseClasses} flex items-center justify-center`}>
          <div className="relative">
            {/* Browser window mockup */}
            <motion.div
              className="w-40 h-28 rounded-lg border border-nurture-400/30 bg-midnight-900/50 overflow-hidden"
              animate={isHovered ? { scale: 1.05, y: -5 } : { scale: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex gap-1 p-2 border-b border-nurture-400/20">
                {["bg-red-400", "bg-yellow-400", "bg-green-400"].map((color, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full ${color}/50`} />
                ))}
              </div>
              <div className="p-2 space-y-1">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="h-1.5 rounded bg-nurture-400/30"
                    initial={{ width: "0%" }}
                    animate={isHovered ? { width: `${60 + Math.random() * 40}%` } : { width: "0%" }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      );

    case "mobile":
      return (
        <div className={`${baseClasses} flex items-center justify-center`}>
          <motion.div
            className="w-20 h-36 rounded-2xl border-2 border-growth-400/30 bg-midnight-900/50 p-1 relative"
            animate={isHovered ? { rotateY: 15, rotateX: -5 } : { rotateY: 0, rotateX: 0 }}
            transition={{ duration: 0.3 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-growth-400/30" />
            <div className="mt-4 space-y-2 px-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="h-2 rounded bg-growth-400/20"
                  animate={isHovered ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.3 }}
                  style={{ transformOrigin: "left" }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      );

    case "backend":
      return (
        <div className={`${baseClasses} flex items-center justify-center`}>
          <div className="relative w-32 h-32">
            {/* Connected nodes */}
            {[...Array(5)].map((_, i) => {
              const angle = (i * 72 * Math.PI) / 180;
              const x = Math.cos(angle) * 40;
              const y = Math.sin(angle) * 40;
              return (
                <motion.div
                  key={i}
                  className="absolute w-4 h-4 rounded-full bg-radiant-400/50"
                  style={{ left: `calc(50% + ${x}px - 8px)`, top: `calc(50% + ${y}px - 8px)` }}
                  animate={isHovered ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 1, repeat: Infinity }}
                />
              );
            })}
            <motion.div
              className="absolute inset-1/3 rounded-lg bg-radiant-400/30"
              animate={isHovered ? { rotate: 360 } : { rotate: 0 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>
      );

    case "support":
      return (
        <div className={`${baseClasses} flex items-center justify-center`}>
          <motion.div
            className="relative"
            animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Heartbeat effect */}
            <svg className="w-24 h-24" viewBox="0 0 100 100">
              <motion.path
                d="M50 20 L50 20 C55 10, 70 10, 70 25 C70 40, 50 55, 50 55 C50 55, 30 40, 30 25 C30 10, 45 10, 50 20"
                fill="none"
                stroke="rgba(217, 70, 239, 0.5)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={isHovered ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 1 }}
              />
              <motion.circle
                cx="50"
                cy="35"
                r="5"
                fill="rgba(217, 70, 239, 0.5)"
                animate={isHovered ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </svg>
          </motion.div>
        </div>
      );

    default:
      return null;
  }
}

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  return (
    <section ref={containerRef} id="services" className="relative py-32 px-6" style={{ background: '#0d2137' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1.5 glass rounded-full text-fluid-xs uppercase tracking-widest text-radiant-400 mb-6"
          >
            Care Modules
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-fluid-5xl font-bold mb-6"
          >
            <span className="text-silk-100">Specialized </span>
            <span className="gradient-text">Solutions</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-fluid-lg text-silk-400 max-w-2xl mx-auto"
          >
            Each service module is a specialized form of care, designed to
            nurture your specific technological needs with precision and expertise.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className={`relative group cursor-hover ${
                index === 0 || index === 3 ? "lg:col-span-2" : ""
              }`}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <div
                className={`bento-item h-full min-h-[350px] relative overflow-hidden bg-linear-to-br ${service.gradient}`}
              >
                {/* Visual Background */}
                <div className="absolute inset-0 opacity-30 group-hover:opacity-60 transition-opacity duration-500">
                  <ServiceVisual
                    type={service.visual}
                    isHovered={hoveredService === service.id}
                  />
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col">
                  {/* Subtitle Badge */}
                  <span
                    className={`inline-block self-start px-3 py-1 rounded-full text-fluid-xs font-medium bg-${service.accentColor}/20 text-${service.accentColor} mb-4`}
                  >
                    {service.subtitle}
                  </span>

                  {/* Title */}
                  <h3 className="font-display text-fluid-2xl font-bold text-silk-100 mb-3 group-hover:text-radiant-300 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-fluid-base text-silk-400 mb-6 grow">
                    {service.description}
                  </p>

                  {/* Features */}
                  <AnimatePresence>
                    {hoveredService === service.id && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-2 overflow-hidden"
                      >
                        {service.features.map((feature, i) => (
                          <motion.li
                            key={feature}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex items-center gap-2 text-fluid-sm text-silk-300"
                          >
                            <span className={`w-1.5 h-1.5 rounded-full bg-${service.accentColor}`} />
                            {feature}
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>

                  {/* Learn More Link */}
                  <motion.div
                    className="mt-4 flex items-center gap-2 text-radiant-400 font-medium"
                    animate={hoveredService === service.id ? { x: 5 } : { x: 0 }}
                  >
                    <span className="text-fluid-sm">Learn more</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </motion.div>
                </div>

                {/* Hover Border Glow */}
                <div
                  className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                  style={{
                    boxShadow: `inset 0 0 30px rgba(251, 191, 36, 0.1), 0 0 30px rgba(251, 191, 36, 0.1)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

