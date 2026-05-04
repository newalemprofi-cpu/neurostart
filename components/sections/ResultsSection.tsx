"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Video,
  Music,
  Wand2,
  Clapperboard,
  DollarSign,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Heading from "@/components/shared/Heading";

const iconMap: Record<string, LucideIcon> = {
  Camera,
  Video,
  Music,
  Wand2,
  Clapperboard,
  DollarSign,
};

const colorMap: Record<string, string> = {
  blue: "from-blue-500/20 to-blue-600/10 border-blue-500/20 text-blue-400",
  violet: "from-violet-500/20 to-violet-600/10 border-violet-500/20 text-violet-400",
  gold: "from-gold-400/20 to-gold-500/10 border-gold-400/20 text-gold-400",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function ResultsSection() {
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
          <Heading>{siteConfig.results.heading}</Heading>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {siteConfig.results.cards.map((card, i) => {
            const Icon = iconMap[card.icon] ?? Camera;
            const colors = colorMap[card.color] ?? colorMap.blue;
            return (
              <motion.div
                key={card.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className={`rounded-2xl p-5 sm:p-6 bg-gradient-to-br border glass-card-hover`}
                style={{
                  background: `linear-gradient(135deg, ${
                    card.color === "blue"
                      ? "rgba(59,130,246,0.08)"
                      : card.color === "violet"
                      ? "rgba(139,92,246,0.08)"
                      : "rgba(245,200,66,0.08)"
                  }, transparent)`,
                  borderColor:
                    card.color === "blue"
                      ? "rgba(59,130,246,0.2)"
                      : card.color === "violet"
                      ? "rgba(139,92,246,0.2)"
                      : "rgba(245,200,66,0.2)",
                }}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4`}
                  style={{
                    background:
                      card.color === "blue"
                        ? "rgba(59,130,246,0.15)"
                        : card.color === "violet"
                        ? "rgba(139,92,246,0.15)"
                        : "rgba(245,200,66,0.15)",
                  }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{
                      color:
                        card.color === "blue"
                          ? "#60A5FA"
                          : card.color === "violet"
                          ? "#A78BFA"
                          : "#F5C842",
                    }}
                  />
                </div>
                <h3 className="text-white font-semibold text-sm sm:text-base leading-snug">
                  {card.title}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
