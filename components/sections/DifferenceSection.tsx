"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Heading from "@/components/shared/Heading";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function DifferenceSection() {
  return (
    <Section className="section-glow">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <Heading>{siteConfig.difference.heading}</Heading>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Others */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="glass-card rounded-2xl p-6 sm:p-8"
          >
            <h3 className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-6">
              Обычные курсы
            </h3>
            <ul className="space-y-4">
              {siteConfig.difference.others.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-red-400" />
                  </div>
                  <span className="text-white/40 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Ours */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-2xl p-6 sm:p-8 border border-violet-500/25 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(139,92,246,0.07), rgba(59,130,246,0.04))",
            }}
          >
            {/* Glow top-right */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-violet-500/10 blur-3xl rounded-full pointer-events-none" />

            <h3 className="gradient-text text-xs font-semibold uppercase tracking-widest mb-6">
              {siteConfig.name}
            </h3>
            <ul className="space-y-4">
              {siteConfig.difference.ours.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-400" />
                  </div>
                  <span className="text-white/80 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
