'use client';

import Link from 'next/link';
import {useEffect, useState, useSyncExternalStore} from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  FileText,
  Mic,
  Printer,
} from 'lucide-react';
import {formatResourceHref, Lang} from '@/data/ecosolver';
import type {PresentationScriptData} from '@/lib/content-loader';

interface PresentationTextReaderProps {
  scripts: {
    en: PresentationScriptData;
    uk: PresentationScriptData;
  };
  presentationPdf: {
    en: string;
    uk: string;
  };
}

const RAW_TXT_PATH: Record<Lang, string> = {
  en: '/docs/ecosolver-presentation-text-en.txt',
  uk: '/docs/ecosolver-presentation-text-uk.txt',
};

function subscribeNoop() {
  return () => {};
}

function getQueryLangSnapshot(): Lang {
  if (typeof window === 'undefined') return 'en';
  const param = new URLSearchParams(window.location.search).get('lang');
  return param === 'uk' ? 'uk' : 'en';
}

function getServerLangSnapshot(): Lang {
  return 'en';
}

function renderKeyValueBullet(text: string) {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 0 && colonIdx < 48) {
    const label = text.slice(0, colonIdx + 1);
    const rest = text.slice(colonIdx + 1);
    return (
      <>
        <span className="font-semibold text-[#141A1F]">{label}</span>
        <span>{rest}</span>
      </>
    );
  }
  return <span>{text}</span>;
}

export default function PresentationTextReader({
  scripts,
  presentationPdf,
}: PresentationTextReaderProps) {
  const queryLang = useSyncExternalStore(
    subscribeNoop,
    getQueryLangSnapshot,
    getServerLangSnapshot,
  );
  const [overrideLang, setOverrideLang] = useState<Lang | null>(null);
  const lang: Lang = overrideLang ?? queryLang;

  useEffect(() => {
    document.documentElement.lang = lang === 'uk' ? 'uk' : 'en';
  }, [lang]);

  const activeData = scripts[lang];
  const pdfHref = formatResourceHref(presentationPdf[lang]);
  const rawTxtHref = formatResourceHref(RAW_TXT_PATH[lang]);

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#141A1F]">
      {/* Sticky Editorial Top Bar */}
      <header className="sticky top-0 z-40 bg-[#F7F6F2]/95 backdrop-blur-sm border-b border-[#E2E0D8] print:hidden">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#14532D] hover:text-[#0F3F22] whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'uk' ? 'На головну EcoSolver' : 'Back to EcoSolver'}</span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center border border-[#D8D5CC] rounded-md bg-white overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOverrideLang('en')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#525B63] hover:text-[#141A1F]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setOverrideLang('uk')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  lang === 'uk'
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#525B63] hover:text-[#141A1F]'
                }`}
              >
                УКР
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium bg-white hover:bg-[#EFECE4] border border-[#D8D5CC] rounded-md text-[#141A1F] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#14532D]" />
              <span className="hidden sm:inline">
                {lang === 'uk' ? 'Друк / PDF' : 'Print / PDF'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1120px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Document Title & Companion Links */}
        <div className="pb-8 border-b border-[#E2E0D8] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-widest text-[#14532D]">
              {lang === 'uk'
                ? 'Erasmus+ KA220-HED · Матеріали доповіді'
                : 'Erasmus+ KA220-HED · Presentation Companion'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A1F] leading-tight">
              {lang === 'uk'
                ? 'Текст презентації та доповідь спікера'
                : 'EcoSolver Presentation Outline & Speaker Script'}
            </h1>
            <p className="text-sm sm:text-base text-[#475057] leading-relaxed">
              {lang === 'uk'
                ? 'Послайдова структура виступу для презентації проєкту «EcoSolver» на засіданнях вчених рад, деканатів та зустрічах міжнародного консорціуму.'
                : 'Slide-by-slide bullet structure and full speaker narrative accompanying the EcoSolver consortium presentation deck.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 print:hidden">
            {pdfHref && (
              <a
                href={pdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                <span>
                  {lang === 'uk' ? 'Відкрити слайди (PDF)' : 'Open Slide Deck (PDF)'}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <a
              href={rawTxtHref}
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-sm font-medium text-[#141A1F] bg-white hover:bg-[#EFECE4] border border-[#D8D5CC] rounded-md transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-[#14532D]" />
              <span>{lang === 'uk' ? 'Завантажити .txt' : 'Download .txt'}</span>
            </a>
          </div>
        </div>

        {/* Quick Slide Navigation */}
        <nav
          aria-label="Slide index"
          className="py-5 border-b border-[#E2E0D8] grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 print:hidden"
        >
          {activeData.slides.map((slide) => (
            <a
              key={slide.number}
              href={`#slide-${slide.number}`}
              className="px-3 py-2 rounded-md bg-white hover:bg-[#EFECE4] border border-[#DFDDD6] transition-colors flex flex-col gap-0.5"
            >
              <span className="font-mono text-[11px] font-medium text-[#14532D]">
                {lang === 'uk' ? `Слайд ${slide.number}` : `Slide ${slide.number}`}
              </span>
              <span className="text-xs font-medium text-[#141A1F] line-clamp-1">
                {slide.heading}
              </span>
            </a>
          ))}
        </nav>

        {/* Slide Cards */}
        <div className="mt-8 space-y-6">
          {activeData.slides.map((slide) => (
            <article
              key={`${lang}-${slide.number}`}
              id={`slide-${slide.number}`}
              className="bg-white border border-[#DFDDD6] rounded-lg p-6 sm:p-8 scroll-mt-20 break-inside-avoid"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#EEEDE7]">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#141A1F]">
                  {slide.heading}
                </h2>
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#14532D] shrink-0">
                  {lang === 'uk'
                    ? `Слайд ${slide.number} / ${String(activeData.slides.length).padStart(2, '0')}`
                    : `Slide ${slide.number} / ${String(activeData.slides.length).padStart(2, '0')}`}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                {/* Slide Bullet Points */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#525B63]">
                    <FileText className="w-3.5 h-3.5 text-[#14532D]" />
                    <span>
                      {lang === 'uk' ? 'Тези на слайді' : 'Slide Bullet Points'}
                    </span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#363E45] leading-relaxed">
                    {slide.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#14532D] shrink-0" />
                        <span>{renderKeyValueBullet(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Speaker Script */}
                <div className="lg:col-span-7">
                  <div className="h-full bg-[#FAF9F6] border border-[#E7E5DD] border-l-4 border-l-[#14532D] rounded-r-md p-5 sm:p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                      <Mic className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'uk' ? 'Текст доповіді спікера' : 'Speaker Script'}
                      </span>
                    </div>
                    <div className="space-y-3 text-sm sm:text-base text-[#141A1F] leading-relaxed">
                      {slide.script.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
