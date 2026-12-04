'use client';

import Image from 'next/image';
import {motion} from 'motion/react';
import {ArrowRight, ArrowUpRight, Play} from 'lucide-react';
import heroCampusImg from '@/src/assets/images/hero_ecosolver_campus_1796322330699.jpg';
import {Lang, UI_COPY} from '@/data/ecosolver';

interface HeroSectionProps {
  lang: Lang;
  heroCopy: {
    headline: Record<Lang, string>;
    subheading: Record<Lang, string>;
    lead: Record<Lang, string>;
  };
  onOpenShortVideo: () => void;
}

export default function HeroSection({
  lang,
  heroCopy,
  onOpenShortVideo,
}: HeroSectionProps) {
  return (
    <section id="top" className="pt-7 pb-16 sm:pt-10 sm:pb-20 border-b border-[#E2E0D8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Top Initiative Link Strip (Active4th) */}
        <div className="pb-6 border-b border-[#E2E0D8] flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#525B63] flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{UI_COPY.hero.active4th.prefix[lang]}</span>
            <a
              href={UI_COPY.hero.active4th.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>{UI_COPY.hero.active4th.linkLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span aria-hidden="true" className="text-[#C7C4BC]">
              ·
            </span>
            <a
              href={UI_COPY.hero.active4th.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#141A1F] hover:text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 text-[#14532D]" />
              <span>{UI_COPY.hero.active4th.videoLabel[lang]}</span>
            </a>
          </p>
        </div>

        {/* Hero Split Grid */}
        <div className="pt-9 sm:pt-11 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <h1
                className="font-display font-semibold tracking-tight text-[#141A1F] leading-[1.12] text-balance"
                style={{fontSize: 'clamp(2.25rem, 3.6vw, 3.35rem)'}}
              >
                {heroCopy.headline[lang]}
              </h1>

              <p className="mt-5 text-lg sm:text-xl font-medium text-[#14532D] leading-snug max-w-xl">
                {heroCopy.subheading[lang]}
              </p>

              <p className="mt-5 text-base text-[#424B52] leading-relaxed max-w-xl">
                {heroCopy.lead[lang]}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#media-hub"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenShortVideo}
                className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-medium text-[#141A1F] bg-white hover:bg-[#EFECE4] border border-[#D8D5CC] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <Play className="w-4 h-4 text-[#14532D]" />
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
              </button>
            </div>
          </motion.div>

          {/* Dominant 16:9 Architectural Visual */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col"
          >
            <figure className="flex-1 flex flex-col">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[360px] w-full overflow-hidden rounded-lg border border-[#DCDAD2] bg-gradient-to-br from-[#E6EAE4] to-[#D4DBD1]">
                <Image
                  src={heroCampusImg}
                  alt={UI_COPY.hero.heroFigure[lang]}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#5A636A] leading-relaxed">
                {UI_COPY.hero.heroFigure[lang]}
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Institutional KPI Strip */}
        <div className="mt-12 pt-8 border-t border-[#E2E0D8] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {UI_COPY.hero.kpis.map((kpi) => (
            <div key={kpi.value} className="space-y-1">
              <div className="font-mono text-xl sm:text-2xl font-medium tracking-tight text-[#141A1F] tabular-nums">
                {lang === 'uk' ? kpi.valueUk : kpi.value}
              </div>
              <div className="text-xs sm:text-sm text-[#525B63]">
                {kpi.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
