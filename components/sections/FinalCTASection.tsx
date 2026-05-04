"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function FinalCTASection() {
  return (
    <Section>
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="text-center relative"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-radial from-violet-500/10 to-transparent blur-3xl pointer-events-none" />

          <div className="relative">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6 max-w-3xl mx-auto">
              {siteConfig.finalCta.heading}
            </h2>

            <p className="text-white/50 text-base sm:text-lg mb-10 max-w-xl mx-auto">
              {siteConfig.finalCta.subheading}
            </p>

            <div className="flex flex-col items-center gap-3">
              <Button size="xl" className="btn-glow min-h-[60px]" asChild>
                <a
                  href={siteConfig.cta.primary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {siteConfig.cta.primary.label}
                </a>
              </Button>

              {/* Micro-copy */}
              <p className="text-white/25 text-xs">
                Нажимая кнопку, вы переходите в WhatsApp
              </p>
            </div>

            {/* Trust footer */}
            <p className="text-white/20 text-sm mt-8">
              Доступ сразу · Пожизненный доступ · Цена может вырасти
            </p>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
