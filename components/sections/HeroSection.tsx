"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import Container from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Users } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const HEADING_HIGHLIGHT = "через ИИ";

export default function HeroSection() {
  const heading = siteConfig.hero.heading;
  const splitIdx = heading.indexOf(HEADING_HIGHLIGHT);
  const before = splitIdx > -1 ? heading.slice(0, splitIdx) : heading;
  const after = splitIdx > -1 ? heading.slice(splitIdx + HEADING_HIGHLIGHT.length) : "";

  return (
    <section className="relative min-h-screen flex items-center pt-16 pb-28 overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[700px] h-[700px] rounded-full bg-blue-600/[0.06] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-violet-600/[0.07] blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-blue-500/[0.04] blur-3xl pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: content */}
          <div className="flex flex-col items-start">

            {/* Badges row */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-wrap gap-2 mb-7"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                {siteConfig.hero.badge}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-sm font-medium">
                <Users className="w-3.5 h-3.5" />
                {siteConfig.hero.participantsBadge}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.45, delay: 0.18 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight mb-7"
            >
              <span className="text-white">{before}</span>
              <span className="gradient-text">{HEADING_HIGHLIGHT}</span>
              <span className="text-white">{after}</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.4, delay: 0.26 }}
              className="text-white/55 text-base sm:text-lg leading-relaxed mb-8 max-w-xl"
            >
              {siteConfig.hero.subheading}
            </motion.p>

            {/* Price */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.4, delay: 0.32 }}
              className="mb-8"
            >
              <span className="text-white/35 text-xs uppercase tracking-wider">Полный доступ</span>
              <div className="text-5xl sm:text-6xl font-bold gold-text mt-1 leading-none">
                {siteConfig.price}
              </div>
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.4, delay: 0.38 }}
              className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
            >
              <Button size="lg" className="btn-glow min-h-[52px]" asChild>
                <a
                  href={siteConfig.cta.primary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {siteConfig.cta.primary.label}
                </a>
              </Button>
              <Button size="lg" variant="secondary" className="min-h-[52px]" asChild>
                <a href={siteConfig.cta.secondary.href}>
                  {siteConfig.cta.secondary.label}
                </a>
              </Button>
            </motion.div>

            {/* Micro-copy under CTA */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.4, delay: 0.43 }}
              className="text-white/25 text-xs mt-2 mb-2"
            >
              Нажимая кнопку, вы переходите в WhatsApp
            </motion.p>

            {/* Trust micro-line */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.4, delay: 0.46 }}
              className="text-white/35 text-xs mb-8 tracking-wide"
            >
              Уже более 1400 человек внутри&nbsp;•&nbsp;Telegram формат&nbsp;•&nbsp;Без сложных терминов
            </motion.p>

            {/* Trust badges */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.4, delay: 0.5 }}
              className="flex flex-wrap gap-x-5 gap-y-2 mb-10"
            >
              {siteConfig.hero.trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 text-white/45 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400/70 flex-shrink-0" />
                  {badge.label}
                </div>
              ))}
            </motion.div>

            {/* How it works */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.4, delay: 0.56 }}
              className="w-full pt-8 border-t border-white/[0.06]"
            >
              <p className="text-white/25 text-[11px] uppercase tracking-widest mb-5">
                {siteConfig.howItWorks.label}
              </p>
              <div className="flex items-start gap-2">
                {siteConfig.howItWorks.steps.map((step, i) => (
                  <div key={step.title} className="flex items-center gap-2 flex-1">
                    <div className="flex flex-col items-center text-center gap-1.5 flex-1">
                      <div className="w-8 h-8 rounded-full bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-violet-300 text-xs font-bold flex-shrink-0">
                        {i + 1}
                      </div>
                      <p className="text-white/80 text-xs font-medium leading-tight">{step.title}</p>
                      <p className="text-white/35 text-[11px] leading-tight">{step.desc}</p>
                    </div>
                    {i < siteConfig.howItWorks.steps.length - 1 && (
                      <ChevronRight className="w-4 h-4 text-white/20 flex-shrink-0 mb-5" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-6 bg-violet-500/25 blur-3xl rounded-full" />
              <div className="absolute inset-10 bg-blue-500/15 blur-2xl rounded-full" />

              {/* Phone frame */}
              <div className="animate-float relative w-[260px] sm:w-[280px] rounded-[40px] border border-white/[0.12] bg-[#0c0c1b] shadow-2xl overflow-hidden">
                <div className="h-7 flex items-center justify-center bg-[#0c0c1b]">
                  <div className="w-16 h-1 rounded-full bg-white/10" />
                </div>

                <div className="px-4 py-3 bg-[#10102a] flex items-center gap-3 border-b border-white/[0.06]">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-lg shadow-violet-500/30">
                    НС
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-semibold leading-tight">Нейро Старт</p>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                      <p className="text-emerald-400/80 text-[11px]">онлайн чат</p>
                    </div>
                  </div>
                </div>

                <div className="px-3 py-2 space-y-1.5 max-h-[400px] overflow-hidden">
                  {siteConfig.hero.channelSections.map((section, i) => (
                    <div
                      key={i}
                      className="py-2 px-3 rounded-xl bg-white/[0.04] border border-white/[0.05] text-white/70 text-xs leading-snug"
                    >
                      {section}
                    </div>
                  ))}
                </div>

                <div className="px-4 py-3 bg-[#0c0c1b] border-t border-white/[0.06] flex items-center gap-3">
                  <div className="flex-1 h-8 rounded-xl bg-white/[0.04] border border-white/[0.06]" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                    <div className="w-3 h-3 border-t-2 border-r-2 border-white/90 rounded-sm rotate-45 -translate-x-0.5" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
