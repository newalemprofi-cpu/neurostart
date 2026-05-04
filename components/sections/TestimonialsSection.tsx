"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Heading from "@/components/shared/Heading";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function renderWithBold(text: string, bold?: string) {
  if (!bold) return <span className="text-white/75 text-sm leading-relaxed">{text}</span>;
  const idx = text.indexOf(bold);
  if (idx === -1) return <span className="text-white/75 text-sm leading-relaxed">{text}</span>;
  return (
    <span className="text-white/75 text-sm leading-relaxed">
      {text.slice(0, idx)}
      <strong className="text-white font-semibold">{bold}</strong>
      {text.slice(idx + bold.length)}
    </span>
  );
}

export default function TestimonialsSection() {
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
          <Heading>{siteConfig.testimonials.heading}</Heading>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {siteConfig.testimonials.items.map((item, i) => (
            <motion.div
              key={item.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.12 }}
              className="flex flex-col gap-3"
            >
              {/* Chat bubble container */}
              <div className="glass-card rounded-2xl rounded-tl-none p-5 flex flex-col gap-4 border-l-2"
                style={{ borderLeftColor: item.color + "50" }}>

                {/* Message text */}
                <p>{renderWithBold(item.text, item.bold)}</p>

                {/* Sender row */}
                <div className="flex items-center gap-2.5 pt-2 border-t border-white/[0.06]">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 shadow-md"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm leading-tight truncate">
                      {item.name}
                    </p>
                    <p className="text-white/30 text-xs">{item.time}</p>
                  </div>
                  {/* Double-check read mark */}
                  <svg
                    width="18"
                    height="12"
                    viewBox="0 0 18 12"
                    fill="none"
                    className="flex-shrink-0"
                    style={{ color: item.color }}
                  >
                    <path d="M1 6l4 4L13 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
                    <path d="M5 6l4 4L17 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
