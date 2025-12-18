"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const footerLinks = {
  services: [
    { label: "Custom Software", href: "#services" },
    { label: "Web Development", href: "#services" },
    { label: "Mobile Apps", href: "#services" },
    { label: "System Automation", href: "#services" },
    { label: "API Development", href: "#services" },
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Methodology", href: "#methodology" },
    { label: "Contact", href: "#contact" },
  ],
  connect: [
    { label: "LinkedIn", href: "#" },
    { label: "Twitter", href: "#" },
    { label: "GitHub", href: "#" },
  ],
};

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <footer ref={ref} className="relative py-20 px-6 overflow-hidden" style={{ background: '#0a1929' }}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-radiant-400 to-nurture-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-xl font-bold text-midnight-950">
                    A
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold text-silk-100">
                  Adot
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-silk-500">
                  Technology
                </span>
              </div>
            </div>

            <p className="text-fluid-sm text-silk-400 mb-6 leading-relaxed">
              Engineering the foundation of your success. We nurture your ideas
              from infancy to enterprise scale.
            </p>

            <p className="text-fluid-xs text-silk-500 italic">
              &ldquo;Adot&rdquo; means Mother — the foundation of growth and protection.
            </p>
          </motion.div>

          {/* Services Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-display text-fluid-base font-bold text-silk-100 mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-fluid-sm text-silk-400 hover:text-radiant-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-display text-fluid-base font-bold text-silk-100 mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-fluid-sm text-silk-400 hover:text-radiant-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-display text-fluid-base font-bold text-silk-100 mb-6">
              Connect
            </h4>
            <ul className="space-y-3 mb-8">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-fluid-sm text-silk-400 hover:text-radiant-400 transition-colors inline-flex items-center gap-2"
                  >
                    {link.label}
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="glass p-4 rounded-xl">
              <p className="text-fluid-xs text-silk-400 mb-2">
                Ready to start?
              </p>
              <Link
                href="#contact"
                className="text-fluid-sm text-radiant-400 font-medium hover:text-radiant-300 transition-colors"
              >
                Get in touch →
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-fluid-xs text-silk-500">
            © {new Date().getFullYear()} Adot Technology Solutions. All rights
            reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-fluid-xs text-silk-500 hover:text-silk-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-fluid-xs text-silk-500 hover:text-silk-300 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-radiant-400/5 blur-3xl pointer-events-none" />
    </footer>
  );
}

