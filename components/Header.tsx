'use client';

import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {Lang, UI_COPY} from '@/data/ecosolver';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export default function Header({lang, onChangeLang}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {href: '#framework', label: UI_COPY.nav.framework[lang]},
    {href: '#media-hub', label: UI_COPY.nav.media[lang]},
    {href: '#invitation', label: UI_COPY.nav.invitation[lang]},
    {href: '#consortium', label: UI_COPY.nav.consortium[lang]},
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F7F6F2]/95 backdrop-blur-sm border-b border-[#E2E0D8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#141A1F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
        >
          EcoSolver
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#475057]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 hover:text-[#141A1F] underline-offset-4 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center p-0.5 bg-[#EAE8E0] rounded-md shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1.5 min-h-[34px] text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-[#141A1F] shadow-sm'
                  : 'text-[#525B63] hover:text-[#141A1F]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('uk')}
              aria-pressed={lang === 'uk'}
              className={`px-2.5 py-1.5 min-h-[34px] text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'uk'
                  ? 'bg-white text-[#141A1F] shadow-sm'
                  : 'text-[#525B63] hover:text-[#141A1F]'
              }`}
            >
              УКР
            </button>
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            {UI_COPY.nav.cta[lang]}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141A1F] rounded-md border border-[#DFDDD6] bg-white hover:bg-[#EFECE4] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E0D8] bg-[#F7F6F2] px-4 py-4">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 text-base font-medium text-[#141A1F] rounded-md hover:bg-[#EBE9E1]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center py-3 px-4 text-sm font-medium text-white bg-[#14532D] rounded-md"
            >
              {UI_COPY.nav.cta[lang]}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
