'use client';

import {Lang, UI_COPY} from '@/data/ecosolver';

interface FooterProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export default function Footer({lang, onChangeLang}: FooterProps) {
  return (
    <footer className="py-10 bg-[#F7F6F2]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="font-display text-lg font-semibold text-[#141A1F]">
            EcoSolver
          </div>
          <p className="text-xs text-[#5A636A]">
            {lang === 'uk'
              ? 'Erasmus+ KA220-HED · Міждисциплінарна інженерно-екологічна освіта'
              : 'Erasmus+ KA220-HED · Interdisciplinary Environmental Engineering Education'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#525B63]">
          <a href="#framework" className="hover:text-[#141A1F] whitespace-nowrap">
            {UI_COPY.nav.framework[lang]}
          </a>
          <a href="#media-hub" className="hover:text-[#141A1F] whitespace-nowrap">
            {UI_COPY.nav.media[lang]}
          </a>
          <a href="#invitation" className="hover:text-[#141A1F] whitespace-nowrap">
            {UI_COPY.nav.invitation[lang]}
          </a>
          <a href="#consortium" className="hover:text-[#141A1F] whitespace-nowrap">
            {UI_COPY.nav.consortium[lang]}
          </a>
          <a
            href={UI_COPY.hero.active4th.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#14532D] font-medium whitespace-nowrap"
          >
            Active4th
          </a>

          <span aria-hidden="true" className="text-[#C7C4BC]">
            |
          </span>

          <button
            type="button"
            onClick={() => onChangeLang(lang === 'en' ? 'uk' : 'en')}
            className="font-medium text-[#14532D] hover:underline whitespace-nowrap cursor-pointer"
          >
            {lang === 'en' ? 'Українською' : 'In English'}
          </button>
        </div>
      </div>
    </footer>
  );
}
