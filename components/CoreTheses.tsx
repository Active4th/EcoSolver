'use client';

import {useState} from 'react';
import {
  CoreThesis,
  Lang,
  ThesisCategory,
  UI_COPY,
} from '@/data/ecosolver';

interface CoreThesesProps {
  lang: Lang;
  theses: CoreThesis[];
}

const FILTER_KEYS: ThesisCategory[] = [
  'all',
  'curriculum',
  'digital',
  'consortium',
];

export default function CoreTheses({lang, theses}: CoreThesesProps) {
  const [filter, setFilter] = useState<ThesisCategory>('all');

  const visibleTheses =
    filter === 'all'
      ? theses
      : theses.filter((item) => item.category === filter);

  return (
    <section
      id="invitation"
      className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E2E0D8]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E0D8]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[#525B63]">
              {UI_COPY.thesesSection.eyebrow[lang]}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A1F] text-balance">
              {UI_COPY.thesesSection.title[lang]}
            </h2>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="group"
            aria-label={
              lang === 'uk' ? 'Фільтр тез проєкту' : 'Filter project theses'
            }
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F1EFE9] rounded-lg self-start lg:self-auto"
          >
            {FILTER_KEYS.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#141A1F] shadow-sm'
                      : 'text-[#525B63] hover:text-[#141A1F]'
                  }`}
                >
                  {UI_COPY.thesesSection.filters[key][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Numbered Theses Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {visibleTheses.map((thesis) => (
            <article
              key={thesis.index}
              className="pb-6 border-b border-[#ECEAE3] flex gap-4 items-start"
            >
              <span className="font-mono text-sm font-medium text-[#14532D] tabular-nums pt-1 shrink-0">
                {thesis.index}.
              </span>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#141A1F]">
                  {thesis.title[lang]}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#424B52] leading-relaxed">
                  {thesis.body[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
