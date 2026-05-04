"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Heading from "@/components/shared/Heading";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function InsideSection() {
  return (
    <Section id="inside" className="section-glow">
      <Container>
        {/* Heading + live indicator */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <Heading>{siteConfig.inside.heading}</Heading>

          {/* Live indicator */}
          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <span className="text-emerald-400/70 text-sm font-medium">Чат активен сейчас</span>
          </div>
        </motion.div>

        {/* Telegram channel preview bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="mb-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 flex items-center gap-4 overflow-x-auto"
        >
          {/* Channel identity */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-[10px] font-bold shadow-md shadow-violet-500/30">
              НС
            </div>
            <div className="flex-shrink-0">
              <p className="text-white/70 text-xs font-medium leading-tight">Нейро Старт</p>
              <p className="text-white/30 text-[10px]">Telegram-канал</p>
            </div>
          </div>

          <div className="w-px h-8 bg-white/[0.08] flex-shrink-0" />

          {/* Scrollable section tags */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {siteConfig.hero.channelSections.slice(0, 7).map((s, i) => (
              <span
                key={i}
                className="flex-shrink-0 text-white/50 text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] whitespace-nowrap"
              >
                {s}
              </span>
            ))}
            <span className="flex-shrink-0 text-violet-400/60 text-[11px] px-2.5 py-1 rounded-lg bg-violet-500/[0.06] border border-violet-500/[0.12] whitespace-nowrap">
              +ещё
            </span>
          </div>
        </motion.div>

        {/* Modules grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {siteConfig.inside.modules.map((module, i) => (
            <motion.div
              key={module.number}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.035 }}
              className="glass-card-hover rounded-2xl p-5 group"
            >
              <div className="font-mono text-xs text-violet-400/50 mb-3 group-hover:text-violet-400/80 transition-colors">
                {module.number}
              </div>
              <h3 className="text-white font-semibold text-sm mb-2 leading-snug">
                {module.title}
              </h3>
              <p className="text-white/40 text-xs leading-relaxed">
                {module.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
