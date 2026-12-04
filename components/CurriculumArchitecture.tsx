'use client';

import {useState} from 'react';
import {Lang, UI_COPY} from '@/data/ecosolver';

interface CurriculumArchitectureProps {
  lang: Lang;
}

export default function CurriculumArchitecture({
  lang,
}: CurriculumArchitectureProps) {
  const [phase, setPhase] = useState<'phase1' | 'phase2'>('phase1');

  const tiers =
    phase === 'phase1'
      ? [
          {
            level: {en: 'Year 2 Master’s · Specialization & Thesis', uk: '2-й курс магістратури · Спеціалізація та диплом'},
            ects: '60 ECTS',
            desc: {
              en: 'Host or partner specialization track leading to an institutional 120 ECTS Double Degree Agreement across partner HEIs.',
              uk: 'Профільна спеціалізація в партнерському ЗВО з отриманням подвійного диплома (Double Degree, 120 ECTS).',
            },
            highlight: false,
          },
          {
            level: {en: 'Year 1 Master’s · Joint EcoSolver Core', uk: '1-й курс магістратури · Спільне ядро EcoSolver'},
            ects: '60 ECTS',
            desc: {
              en: 'Unified interdisciplinary curriculum uniting Chemical Technology, Biotechnology, and Thermal Power Engineering via RBE, simulators, ML, and VR.',
              uk: 'Єдине міждисциплінарне ядро (хімічна технологія, біотехнологія, теплоенергетика) на базі RBE, симуляторів, ML та VR.',
            },
            highlight: true,
          },
          {
            level: {en: 'Bachelor Foundation (Years 1–4)', uk: 'Бакалаврат (1–4 курси)'},
            ects: '240 ECTS',
            desc: {
              en: 'Traditional disciplinary tracks feeding into the shared Year-1 Master’s interdisciplinary matrix.',
              uk: 'Традиційні галузеві програми підготовки перед входом у спільне міждисциплінарне магістерське ядро.',
            },
            highlight: false,
          },
        ]
      : [
          {
            level: {en: 'Master’s & PhD Levels · Pure R&D Projects', uk: 'Магістратура та PhD · Чисті R&D проєкти'},
            ects: 'R&D Focus',
            desc: {
              en: 'Liberated from foundational bridging courses so MSc and doctoral researchers work directly on advanced industrial innovation.',
              uk: 'Повністю звільнені від базового вирівнювання — магістранти й аспіранти зосереджені виключно на наукових R&D проєктах.',
            },
            highlight: true,
          },
          {
            level: {en: 'Bachelor Years 3–4 · Shifted Interdisciplinary Matrix', uk: 'Бакалаврат 3–4 курси · Перенесене ядро'},
            ects: 'Core Matrix',
            desc: {
              en: 'Long-term curriculum pyramid restructuring moves the core EcoSolver interdisciplinary block into upper undergraduate years.',
              uk: 'Перспективна реструктуризація переносить міждисциплінарну матрицю на 3–4 курси бакалаврату.',
            },
            highlight: true,
          },
          {
            level: {en: 'Bachelor Years 1–2 · Engineering Fundamentals', uk: 'Бакалаврат 1–2 курси · Фундаментальна база'},
            ects: 'Foundation',
            desc: {
              en: 'Core mathematics, polytechnic chemistry, physics, and scientific methodology grounded in primary sources.',
              uk: 'Фундаментальна математика, політехнічна хімія, фізика та методологія наукового пошуку.',
            },
            highlight: false,
          },
        ];

  const workPackages = [
    {
      code: 'WP-A',
      title: {
        en: 'Curriculum & Double Degree Design',
        uk: 'Дизайн програм і подвійного диплома',
      },
      summary: {
        en: 'Lead co-creation of the 60 ECTS joint core, RBE syllabi, and 120 ECTS institutional Double Degree agreements.',
        uk: 'Лідерство у розробці спільного ядра 60 ECTS, RBE-силабусів та угод про подвійний диплом (120 ECTS).',
      },
    },
    {
      code: 'WP-B',
      title: {
        en: 'Digital Hub, Simulators & VR/ML',
        uk: 'Цифровий хаб, симулятори, ML і VR',
      },
      summary: {
        en: 'Coordinate development of analytical/SCADA computer simulators, Orange Data Mining / PyCaret labs, and VR safety scenarios.',
        uk: 'Координація створення симуляторів аналітичних приладів і SCADA, лабораторних з Orange/PyCaret та VR-безпеки.',
      },
    },
    {
      code: 'WP-C',
      title: {
        en: 'Mobility & Consortium Quality',
        uk: 'Мобільність і управління якістю',
      },
      summary: {
        en: 'Manage faculty/student exchanges, dual-anchor industrial site visits, and Erasmus+ quality dissemination.',
        uk: 'Організація академічної мобільності, візитів на промислові об’єкти та поширення результатів Erasmus+.',
      },
    },
  ];

  return (
    <section
      id="consortium"
      className="py-16 sm:py-20 bg-[#141A1F] text-[#F7F6F2]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[#A7B5AC]">
            {UI_COPY.architecture.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
            {UI_COPY.architecture.title[lang]}
          </h2>
          <p className="mt-3 text-base text-[#C6CDD2] leading-relaxed">
            {UI_COPY.architecture.subtitle[lang]}
          </p>
        </div>

        {/* Phase Toggle */}
        <div className="mt-8 flex flex-wrap gap-2 p-1 bg-[#1E262D] border border-[#2D3740] rounded-lg w-fit">
          <button
            type="button"
            onClick={() => setPhase('phase1')}
            aria-pressed={phase === 'phase1'}
            className={`px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              phase === 'phase1'
                ? 'bg-[#14532D] text-white'
                : 'text-[#C6CDD2] hover:text-white'
            }`}
          >
            {UI_COPY.architecture.horizon1Btn[lang]}
          </button>
          <button
            type="button"
            onClick={() => setPhase('phase2')}
            aria-pressed={phase === 'phase2'}
            className={`px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              phase === 'phase2'
                ? 'bg-[#14532D] text-white'
                : 'text-[#C6CDD2] hover:text-white'
            }`}
          >
            {UI_COPY.architecture.horizon2Btn[lang]}
          </button>
        </div>

        {/* Pyramid Tiers + Work Packages */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 space-y-3">
            {tiers.map((tier) => (
              <div
                key={tier.level.en}
                className={`rounded-lg border p-5 sm:p-6 transition-colors ${
                  tier.highlight
                    ? 'bg-[#1B242B] border-[#346E4B]'
                    : 'bg-[#182026] border-[#29323A]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {tier.level[lang]}
                  </h3>
                  <span className="font-mono text-xs font-medium text-[#8AD1A4] tabular-nums shrink-0">
                    {tier.ects}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#C6CDD2] leading-relaxed">
                  {tier.desc[lang]}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 bg-[#182026] border border-[#29323A] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#29323A]">
                <h3 className="font-display text-2xl font-semibold text-white">
                  {UI_COPY.architecture.workPackagesTitle[lang]}
                </h3>
                <span className="font-mono text-sm text-[#8AD1A4] tabular-nums shrink-0">
                  €400,000 · 36m
                </span>
              </div>

              <div className="mt-5 divide-y divide-[#29323A]">
                {workPackages.map((wp) => (
                  <div key={wp.code} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#8AD1A4] tabular-nums">
                        {wp.code}
                      </span>
                      <h4 className="text-base font-semibold text-white">
                        {wp.title[lang]}
                      </h4>
                    </div>
                    <p className="mt-1.5 text-sm text-[#C6CDD2] leading-relaxed">
                      {wp.summary[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-[#29323A] text-xs text-[#9AA6AF] leading-relaxed">
              {UI_COPY.architecture.coordinatorLabel[lang]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
