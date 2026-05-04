"use client";

import { siteConfig } from "@/config/site";

export default function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
      <div
        className="px-4 py-3 pb-5"
        style={{
          background:
            "linear-gradient(to top, rgba(10,10,20,0.98) 60%, transparent)",
        }}
      >
        <a
          href={siteConfig.cta.primary.href}
          target="_blank"
          rel="noopener noreferrer"
          className="pulse-ring relative flex items-center justify-center gap-2.5 w-full h-14 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-bold text-sm shadow-[0_0_24px_rgba(139,92,246,0.45)] hover:shadow-[0_0_36px_rgba(139,92,246,0.6)] hover:from-violet-500 hover:to-blue-500 transition-all active:scale-[0.97]"
        >
          {/* Online dot */}
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          {siteConfig.cta.primary.label}
        </a>
        <p className="text-center text-white/25 text-[11px] mt-2">
          Переходит в WhatsApp
        </p>
      </div>
    </div>
  );
}
