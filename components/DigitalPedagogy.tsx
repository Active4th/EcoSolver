'use client';

import Image from 'next/image';
import digitalLabImg from '@/src/assets/images/digital_simulators_vr_1796322330648.jpg';
import {Lang, UI_COPY} from '@/data/ecosolver';

interface DigitalPedagogyProps {
  lang: Lang;
}

export default function DigitalPedagogy({lang}: DigitalPedagogyProps) {
  return (
    <section className="py-16 sm:py-20 bg-[#F7F6F2] border-b border-[#E2E0D8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Column + Lab Photograph */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#525B63]">
                {UI_COPY.pedagogy.eyebrow[lang]}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A1F] text-balance">
                {UI_COPY.pedagogy.title[lang]}
              </h2>
              <p className="mt-3 text-base text-[#475057] leading-relaxed">
                {UI_COPY.pedagogy.subtitle[lang]}
              </p>
            </div>

            <figure>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DCDAD2] bg-gradient-to-br from-[#E4E7E4] to-[#D2D8D4]">
                <Image
                  src={digitalLabImg}
                  alt={UI_COPY.pedagogy.figureCaption[lang]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#5A636A] leading-relaxed">
                {UI_COPY.pedagogy.figureCaption[lang]}
              </figcaption>
            </figure>
          </div>

          {/* Right Numbered Methodological Pillars */}
          <div className="lg:col-span-7 bg-white border border-[#DFDDD6] rounded-lg divide-y divide-[#E8E6DF]">
            {UI_COPY.pedagogy.pillars.map((pillar) => (
              <div key={pillar.code} className="p-6 sm:p-7 flex gap-5">
                <span className="font-mono text-sm font-medium text-[#14532D] tabular-nums pt-0.5 shrink-0">
                  {pillar.code}.
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#141A1F]">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#475057] leading-relaxed">
                    {pillar.detail[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
