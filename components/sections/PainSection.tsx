"use client";

import { motion } from "framer-motion";
import {
  Compass,
  XCircle,
  Image as ImageIcon,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Heading from "@/components/shared/Heading";

const iconMap: Record<string, LucideIcon> = {
  Compass,
  XCircle,
  Image: ImageIcon,
  TrendingUp,
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function PainSection() {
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
          <Heading>{siteConfig.pain.heading}</Heading>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
          {siteConfig.pain.cards.map((card, i) => {
            const Icon = iconMap[card.icon] ?? Compass;
            return (
              <motion.div
                key={card.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass-card-hover rounded-2xl p-6 lg:p-8"
              >
                <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-violet-400" />
                </div>
                <h3 className="text-white font-semibold text-base sm:text-lg mb-2">
                  {card.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {card.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
