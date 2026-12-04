'use client';

import {useState} from 'react';
import Image from 'next/image';
import wteImg from '@/src/assets/images/anchor_waste_to_energy_1796322330294.jpg';
import wwtpImg from '@/src/assets/images/anchor_wastewater_biotech_1796322330407.jpg';
import {INDUSTRIAL_ANCHORS, Lang, UI_COPY} from '@/data/ecosolver';

interface SynergyFrameworkProps {
  lang: Lang;
}

export default function SynergyFramework({lang}: SynergyFrameworkProps) {
  const [activeAnchorId, setActiveAnchorId] = useState<'wte' | 'wwtp'>('wte');
  const activeAnchor =
    INDUSTRIAL_ANCHORS.find((a) => a.id === activeAnchorId) ?? INDUSTRIAL_ANCHORS[0];

  const activeImage = activeAnchor.id === 'wte' ? wteImg : wwtpImg;

  return (
    <section
      id="framework"
      className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E2E0D8]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[#525B63]">
            {UI_COPY.synergy.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A1F] text-balance">
            {UI_COPY.synergy.title[lang]}
          </h2>
          <p className="mt-3 text-base text-[#475057] leading-relaxed">
            {UI_COPY.synergy.subtitle[lang]}
          </p>
        </div>

        {/* Interactive Anchor Switcher */}
        <div className="mt-10 flex flex-wrap items-center gap-2 p-1 bg-[#F1EFE9] rounded-lg w-fit">
          {INDUSTRIAL_ANCHORS.map((anchor) => {
            const selected = anchor.id === activeAnchorId;
            return (
              <button
                key={anchor.id}
                type="button"
                onClick={() => setActiveAnchorId(anchor.id)}
                aria-pressed={selected}
                className={`px-4 py-2.5 min-h-[40px] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-white text-[#141A1F] shadow-sm'
                    : 'text-[#525B63] hover:text-[#141A1F]'
                }`}
              >
                {anchor.title[lang]}
              </button>
            );
          })}
        </div>

        {/* Balanced 2-Column Split */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <figure className="lg:col-span-6 flex flex-col">
            <div className="relative aspect-[4/3] lg:flex-1 lg:min-h-[380px] w-full overflow-hidden rounded-lg border border-[#DCDAD2] bg-gradient-to-br from-[#E4EAE3] to-[#D4DDD2]">
              <Image
                src={activeImage}
                alt={activeAnchor.caption[lang]}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#5A636A] leading-relaxed">
              {activeAnchor.caption[lang]}
            </figcaption>
          </figure>

          <div className="lg:col-span-6 flex flex-col justify-between bg-[#F7F6F2] border border-[#E2E0D8] rounded-lg p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium text-[#14532D] uppercase tracking-wider">
                {activeAnchor.subtitle[lang]}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#141A1F]">
                {activeAnchor.title[lang]}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#424B52] leading-relaxed">
                {activeAnchor.summary[lang]}
              </p>
            </div>

            <div className="mt-8 divide-y divide-[#DFDDD6] border-t border-[#DFDDD6]">
              {activeAnchor.disciplines.map((disc, index) => (
                <div key={disc.name.en} className="py-4 first:pt-4 last:pb-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-sm font-semibold text-[#141A1F]">
                      {disc.name[lang]}
                    </h4>
                    <span className="font-mono text-xs text-[#747C82] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#475057] leading-relaxed">
                    {disc.role[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
