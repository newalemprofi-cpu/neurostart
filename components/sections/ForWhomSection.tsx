"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  GraduationCap,
  Rss,
  Heart,
  Coins,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Heading from "@/components/shared/Heading";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  GraduationCap,
  Rss,
  Heart,
  Coins,
  Zap,
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function ForWhomSection() {
  return (
    <Section>
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <Heading>{siteConfig.forWhom.heading}</Heading>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {siteConfig.forWhom.cards.map((card, i) => {
            const Icon = iconMap[card.icon] ?? Sparkles;
            return (
              <motion.div
                key={card.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="glass-card-hover rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-violet-300" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">
                    {card.title}
                  </h3>
                  <p className="text-white/40 text-xs leading-relaxed">
                    {card.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
