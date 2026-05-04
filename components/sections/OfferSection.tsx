"use client";

import { motion } from "framer-motion";
import { Check, TrendingDown, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Heading from "@/components/shared/Heading";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const OLD_PRICE = "15 000₸";

export default function OfferSection() {
  return (
    <Section className="section-glow">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="mb-14"
        >
          <Heading>{siteConfig.offer.heading}</Heading>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="max-w-xl mx-auto"
        >
          <div
            className="rounded-3xl p-8 sm:p-10 border border-violet-500/30 relative overflow-hidden glow-violet"
            style={{
              background:
                "linear-gradient(145deg, rgba(139,92,246,0.1), rgba(59,130,246,0.06), rgba(10,10,25,0.92))",
            }}
          >
            {/* Decorative glows */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-violet-500/12 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-52 h-52 bg-blue-500/8 blur-3xl rounded-full pointer-events-none" />

            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-violet-500/30">
                НС
              </div>
              <div>
                <p className="text-white font-semibold">{siteConfig.name}</p>
                <p className="text-white/40 text-xs">Telegram-курс по ИИ</p>
              </div>
            </div>

            {/* Feature list */}
            <ul className="space-y-3.5 mb-8">
              {siteConfig.offer.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/12 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-emerald-400" />
                  </div>
                  <span className="text-white/80 text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            {/* Divider */}
            <div className="border-t border-white/[0.08] pt-7">
              {/* Price row */}
              <div className="flex items-end justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-white/30 text-sm line-through decoration-white/25">
                      {OLD_PRICE}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-xs font-semibold">
                      <TrendingDown className="w-3 h-3" />
                      Скидка 47%
                    </span>
                  </div>
                  <p className="text-7xl font-bold gold-text leading-none tracking-tight">
                    {siteConfig.price}
                  </p>
                </div>

                <Button size="lg" className="btn-glow min-h-[52px]" asChild>
                  <a
                    href={siteConfig.cta.primary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {siteConfig.cta.primary.label}
                  </a>
                </Button>
              </div>

              {/* Micro-copy */}
              <p className="text-white/25 text-xs mt-2">
                Нажимая кнопку, вы переходите в WhatsApp
              </p>

              {/* Fear removal */}
              <div className="mt-5 flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-blue-400/60 flex-shrink-0" />
                <span className="text-white/45 text-sm">
                  Если не разберётесь — поможем в чате
                </span>
              </div>

              {/* Soft scarcity */}
              <p className="text-white/25 text-xs mt-3 flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-amber-400/60 inline-block" />
                Цена может вырасти
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
