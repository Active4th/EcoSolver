export type Lang = 'en' | 'uk';

export type ThesisCategory = 'all' | 'curriculum' | 'digital' | 'consortium';

export interface MediaResource {
  id: string;
  kind: 'video' | 'visual' | 'document';
  format: string;
  title: Record<Lang, string>;
  caption: Record<Lang, string>;
  description: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  /** Paste the real YouTube, Google Drive, or PDF URLs for each language before deploying to GitHub Pages. */
  defaultUrl: Record<Lang, string>;
}

export function getResourceUrlKey(id: string, lang: Lang): string {
  return `${id}:${lang}`;
}

export function resolveResourceUrl(
  item: MediaResource,
  lang: Lang,
  customUrls: Record<string, string>,
): string {
  const key = getResourceUrlKey(item.id, lang);
  const stored = customUrls[key];
  if (stored && stored.trim()) return stored.trim();
  return (item.defaultUrl[lang] || '').trim();
}

export function isValidResourceUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }
  try {
    const u = new URL(trimmed);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export function formatResourceHref(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
    if (basePath && !trimmed.startsWith(`${basePath}/`)) {
      return `${basePath}${trimmed}`;
    }
  }
  return trimmed;
}

export interface CoreThesis {
  index: string;
  category: Exclude<ThesisCategory, 'all'>;
  title: Record<Lang, string>;
  body: Record<Lang, string>;
}

export interface IndustrialAnchor {
  id: 'wte' | 'wwtp';
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  summary: Record<Lang, string>;
  disciplines: {
    name: Record<Lang, string>;
    role: Record<Lang, string>;
  }[];
  caption: Record<Lang, string>;
}

export const MEDIA_RESOURCES: MediaResource[] = [
  {
    id: 'yt-short',
    kind: 'video',
    format: 'YouTube Short · 60s',
    title: {
      en: 'In Brief — EcoSolver YT Short',
      uk: 'Коротке відео — EcoSolver YT Short',
    },
    caption: {
      en: '60-second executive pitch for university leadership and faculty',
      uk: '60-секундний огляд ідеї проєкту (з дубляжем українською)',
    },
    description: {
      en: 'A concise 1-minute vertical overview introducing the EcoSolver Erasmus+ KA220-HED consortium, the convergence of three engineering fields, and the €400,000 cooperation framework.',
      uk: 'Стислий однохвилинний відеоанонс проєкту Erasmus+ KA220-HED «EcoSolver»: об’єднання трьох інженерних галузей навколо реальної міської інфраструктури та грантова рамка €400,000.',
    },
    highlights: {
      en: [
        '36-month Erasmus+ KA220-HED partnership overview',
        'Waste-to-Energy & WWTP dual industrial anchors',
        'Open invitation for European and Ukrainian HEIs',
      ],
      uk: [
        'Огляд 36-місячного партнерства Erasmus+ KA220-HED',
        'Два промислові якорі: Waste-to-Energy та очисні споруди',
        'Запрошення для університетів-партнерів консорціуму',
      ],
    },
    defaultUrl: {en: '', uk: ''},
  },
  {
    id: 'more-detail',
    kind: 'video',
    format: 'Detailed Video Brief',
    title: {
      en: 'In More Detail — Video Walkthrough',
      uk: 'Більш детально — розширений огляд',
    },
    caption: {
      en: 'Deep-dive into RBE pedagogy, simulators, and work packages',
      uk: 'Детальний розбір RBE-підходу, симуляторів та робочих пакетів',
    },
    description: {
      en: 'Detailed explanation of the Two-Fold Research-Based Education (RBLearning + RBTeaching) model, analytical & SCADA simulator suite, Orange Data Mining / PyCaret ML integration, and VR safety modules.',
      uk: 'Поглиблений розбір двостороннього підходу Research-Based Education (RBE), комплексу тренажерів-симуляторів, інтеграції Data Science (Orange / PyCaret) та VR-модулів безпеки.',
    },
    highlights: {
      en: [
        'Total Science & Polytechnic Chemistry methodology',
        'Analytical equipment & SCADA digital simulators',
        '60 ECTS joint Master’s core & 120 ECTS Double Degree',
      ],
      uk: [
        'Методологія «Total Science» та «Політехнічна хімія»',
        'Цифрові симулятори аналітичних приладів і SCADA',
        'Спільне ядро 60 ECTS і подвійний диплом 120 ECTS',
      ],
    },
    defaultUrl: {en: '', uk: ''},
  },
  {
    id: 'general-concept',
    kind: 'video',
    format: 'YouTube · Full Concept',
    title: {
      en: 'General Concept — YouTube',
      uk: 'Загальна ідея — YouTube',
    },
    caption: {
      en: 'All video briefings available with Ukrainian dubbing',
      uk: 'Усі відеоматеріали доступні з дубляжем українською',
    },
    description: {
      en: 'Systemic vision of overcoming departmental fragmentation across chemical technology, biotechnology, and thermal power engineering through curriculum pyramid restructuring.',
      uk: 'Системне бачення подолання факультетської фрагментації між хімічною технологією, біотехнологією та теплоенергетикою з реструктуризацією освітньої піраміди.',
    },
    highlights: {
      en: [
        'Overcoming departmental silos across three faculties',
        'Shifting interdisciplinary core to Bachelor Years 3–4',
        'Liberating Master’s & PhD levels for R&D projects',
      ],
      uk: [
        'Подолання бар’єрів між трьома факультетами',
        'Перенесення міждисциплінарного ядра на 3–4 курси бакалаврату',
        'Звільнення магістратури й аспірантури для реальних R&D',
      ],
    },
    defaultUrl: {en: '', uk: ''},
  },
  {
    id: 'infographic',
    kind: 'visual',
    format: 'Visual Infographic',
    title: {
      en: 'Project Architecture Infographic',
      uk: 'Інфографіка структури проєкту',
    },
    caption: {
      en: 'Visual map of disciplines, anchors, ECTS core, and digital hub',
      uk: 'Візуальна схема дисциплін, промислових якорів та ECTS-ядра',
    },
    description: {
      en: 'Single-page visual diagram synthesizing how Chemical Technology, Biotechnology, and Thermal Power Engineering converge at Waste-to-Energy and Wastewater Treatment facilities.',
      uk: 'Візуальна схема взаємодії хімічної технології, біотехнології та теплоенергетики на сміттєспалювальних заводах і станціях очищення стічних вод.',
    },
    highlights: {
      en: [
        '3 converging fields → 2 urban infrastructure anchors',
        'Digital Hub: SCADA + Orange ML + VR Safety',
        '36-month timeline & €400,000 Lump Sum overview',
      ],
      uk: [
        '3 галузі → 2 об’єкти міської інфраструктури',
        'Цифровий хаб: SCADA + Orange ML + VR-безпека',
        'Таймлайн 36 місяців та структура гранту €400,000',
      ],
    },
    defaultUrl: {en: '', uk: ''},
  },
  {
    id: 'presentation',
    kind: 'document',
    format: 'Slide Deck',
    title: {
      en: 'Presentation',
      uk: 'Презентація',
    },
    caption: {
      en: 'Visual slide deck for academic senates, deans, and partners',
      uk: 'Слайдова презентація для вчених рад, деканатів та партнерів',
    },
    description: {
      en: 'Visual presentation deck illustrating the EcoSolver interdisciplinary synergy, industrial anchors, digital simulator architecture, and consortium milestones.',
      uk: 'Візуальна презентація з оглядом міждисциплінарної синергії, промислових якорів, симуляторів та етапів реалізації проєкту «EcoSolver».',
    },
    highlights: {
      en: [
        'Pedagogical model & RBE course transformation',
        'Dual-anchor facility diagrams & digital hub',
        'Double Degree (120 ECTS) institutional pathways',
      ],
      uk: [
        'Педагогічна модель та трансформація курсів RBE',
        'Схеми промислових об’єктів та цифрового хабу',
        'Інституційні механізми подвійного диплома (120 ECTS)',
      ],
    },
    defaultUrl: {en: '', uk: ''},
  },
  {
    id: 'presentation-text',
    kind: 'document',
    format: 'Speaker Script · Text',
    title: {
      en: 'Presentation Text (With Text)',
      uk: 'Текст до презентації (з текстом)',
    },
    caption: {
      en: 'Full speaker narrative and detailed slide-by-slide commentary',
      uk: 'Повний супровідний текст виступу та коментарі до слайдів',
    },
    description: {
      en: 'Complete written script and analytical commentary accompanying the presentation slides, ready for internal review by university leadership and grant teams.',
      uk: 'Повний текстовий супровід та пояснювальні тези до слайдів презентації для детального ознайомлення керівництвом університетів і грантовими командами.',
    },
    highlights: {
      en: [
        'Slide-by-slide speaker commentary and rationale',
        'Detailed explanation of Total Science & RBE',
        'Ready reference text for partner briefings',
      ],
      uk: [
        'Послайдовий текст виступу й аргументація',
        'Детальне розкриття концепцій Total Science та RBE',
        'Готовий довідковий матеріал для партнерських зустрічей',
      ],
    },
    defaultUrl: {en: '', uk: ''},
  },
  {
    id: 'application-package',
    kind: 'document',
    format: 'Consortium Package',
    title: {
      en: 'Project Application Package',
      uk: 'Заявковий пакет проєкту',
    },
    caption: {
      en: 'Draft KA220-HED documentation, work packages, and partner scope',
      uk: 'Робочий пакет документації KA220-HED, WP-структура та ролі партнерів',
    },
    description: {
      en: 'Working consortium package covering Erasmus+ KA220-HED objectives, work package leadership options (curriculum design, digital hub, mobility management), and budget allocation.',
      uk: 'Робочий заявковий пакет проєкту Erasmus+ KA220-HED: опис робочих пакетів, можливості лідерства партнерів та розподіл гранту Lump Sum €400,000.',
    },
    highlights: {
      en: [
        'Work Package leadership opportunities for partners',
        '€400,000 Lump Sum budget & 36-month work plan',
        'Coordination framework (Igor Sikorsky KPI, TBD)',
      ],
      uk: [
        'Лідерство партнерів у ключових робочих пакетах',
        'Бюджет €400,000 (Lump Sum) та план на 36 місяців',
        'Координаційна рамка (КПІ ім. Ігоря Сікорського, можливо)',
      ],
    },
    defaultUrl: {en: '', uk: ''},
  },
];

export const CORE_THESES: CoreThesis[] = [
  {
    index: '01',
    category: 'consortium',
    title: {
      en: 'Partnership Context',
      uk: 'Контекст партнерства',
    },
    body: {
      en: 'We cordially invite your university to join our international Erasmus+ KA220-HED consortium for the implementation of the ‘EcoSolver’ project, dedicated to the systemic modernization of environmental engineering education.',
      uk: 'Запрошуємо ваш університет приєднатися до міжнародного консорціуму Erasmus+ KA220-HED для реалізації проєкту «EcoSolver», присвяченого системній модернізації інженерно-екологічної освіти.',
    },
  },
  {
    index: '02',
    category: 'curriculum',
    title: {
      en: 'Interdisciplinary Synergy',
      uk: 'Міждисциплінарний синергізм',
    },
    body: {
      en: 'The core innovation of the project lies in overcoming departmental fragmentation by synergistically integrating three historically distinct engineering fields: chemical technology, biotechnology, and thermal power engineering.',
      uk: 'Ключова інновація проєкту полягає у подоланні факультетської фрагментації через синергетичне об’єднання трьох історично розрізнених галузей: хімічної технології, біотехнології та теплоенергетиків.',
    },
  },
  {
    index: '03',
    category: 'curriculum',
    title: {
      en: 'Dual-Anchor Industrial Framework',
      uk: 'Двоядерні промислові якорі',
    },
    body: {
      en: 'The educational process is anchored around two real urban infrastructure facilities — Waste-to-Energy plants and municipal wastewater treatment plants (WWTPs), where these engineering disciplines are inherently interconnected into a unified technological complex.',
      uk: 'Навчальний процес сфокусовано на двох реальних інфраструктурних об’єктах — сміттєспалювальних заводах (Waste-to-Energy) та станціях очищення стічних вод, де ці галузі переплетені в єдиний технологічний комплекс.',
    },
  },
  {
    index: '04',
    category: 'curriculum',
    title: {
      en: '‘Total Science’ & ‘Polytechnic Chemistry’ Concepts',
      uk: 'Концепція «Total Science» та «Політехнічна хімія»',
    },
    body: {
      en: 'The educational model replaces passive textbook memorization with active exploration of the living methodology of scientific discovery, patent analysis, and primary research sources.',
      uk: 'Освітня модель відмовляється від пасивного заучування підручників на користь вивчення живої методології наукового відкриття, опрацювання патентів та першоджерел.',
    },
  },
  {
    index: '05',
    category: 'curriculum',
    title: {
      en: 'Two-Fold Research-Based Education (RBE)',
      uk: 'Двосторонній підхід Research-Based Education (RBE)',
    },
    body: {
      en: 'The pedagogical approach combines independent student research (RBLearning) with faculty course development directly grounded in state-of-the-art international scientific publications (RBTeaching).',
      uk: 'Навчання поєднує самостійні наукові дослідження студентів (RBLearning) із розробкою викладачами курсів на основі найновіших світових публікацій (RBTeaching).',
    },
  },
  {
    index: '06',
    category: 'digital',
    title: {
      en: 'Digital Accessibility via Simulators',
      uk: 'Цифрова доступність через симулятори',
    },
    body: {
      en: 'To overcome laboratory equipment constraints, a dedicated suite of computer analytical equipment simulators and SCADA interfaces is developed to provide equal hands-on digital access.',
      uk: 'Для подолання обмежень матеріально-технічної бази розробляється комплекс комп’ютерних тренажерів-симуляторів аналітичного обладнання та SCADA-систем.',
    },
  },
  {
    index: '07',
    category: 'digital',
    title: {
      en: 'Data Science & Machine Learning Integration',
      uk: 'Data Science та Machine Learning',
    },
    body: {
      en: 'Machine learning tools (within the visual Orange Data Mining or low-code with PyCaret) are embedded into the curriculum to analyze real industrial data archives and optimize environmental process parameters.',
      uk: 'До навчального плану інтегровано інструменти машинного навчання (у середовищі Orange Data Mining або low-code PyCaret) для аналізу реальних виробничих архівів та оптимізації екологічних режимів.',
    },
  },
  {
    index: '08',
    category: 'digital',
    title: {
      en: 'VR Modeling & Industrial Safety',
      uk: 'VR-моделювання та промислова безпека',
    },
    body: {
      en: 'The practical module incorporates VR technologies for immersive occupational safety training, accident prevention, and waste management logistics.',
      uk: 'Практичний блок охоплює застосування VR-технологій для вивчення охорони праці, запобігання аваріям та логістики управління відходами.',
    },
  },
  {
    index: '09',
    category: 'consortium',
    title: {
      en: '60 ECTS Joint Core & Double Degree',
      uk: 'Ядро 60 ECTS та подвійний диплом',
    },
    body: {
      en: 'The project foresees establishing a joint 60 ECTS interdisciplinary Master’s 1st-year core curriculum alongside an institutional Double Degree Agreement (120 ECTS) among partner HEIs.',
      uk: 'Проєкт передбачає створення спільного 60 ECTS міждисциплінарного ядра 1-го року магістратури та укладення угоди про Подвійний диплом (Double Degree, 120 ECTS).',
    },
  },
  {
    index: '10',
    category: 'consortium',
    title: {
      en: 'Curriculum Pyramid Restructuring',
      uk: 'Реструктуризація освітньої піраміди',
    },
    body: {
      en: 'The long-term framework proposes shifting the core interdisciplinary matrix to the 3rd and 4th Bachelor years, thereby liberating Master’s and PhD levels strictly for advanced R&D projects.',
      uk: 'Концепція пропонує подальше перенесення базового міждисциплінарного ядра на 3–4 курси бакалаврату, що дозволить звільнити магістратуру й аспірантуру безпосередньо для R&D проєктів.',
    },
  },
  {
    index: '11',
    category: 'consortium',
    title: {
      en: 'Organizational & Grant Framework',
      uk: 'Організаційно-фінансові рамки',
    },
    body: {
      en: 'The 36-month project with a €400,000 Lump Sum budget is coordinated by Igor Sikorsky KPI (may be) and offers partner universities leadership opportunities across key work packages (curriculum design, digital hub, or mobility management).',
      uk: 'Проєкт тривалістю 36 місяців із бюджетом €400,000 (Lump Sum) координується (можливо) КПІ ім. Ігоря Сікорського та дає змогу партнерам очолити розробку окремих цифрових, навчальних чи мобільних блоків.',
    },
  },
];

export const INDUSTRIAL_ANCHORS: IndustrialAnchor[] = [
  {
    id: 'wte',
    title: {
      en: 'Waste-to-Energy Plants',
      uk: 'Сміттєспалювальні заводи (Waste-to-Energy)',
    },
    subtitle: {
      en: 'Thermal valorization, flue-gas treatment & energy recovery',
      uk: 'Термічна утилізація, газоочищення та регенерація енергії',
    },
    summary: {
      en: 'A unified urban facility where combustion thermodynamics, catalytic flue-gas cleaning, and biological leachate/ash stabilization operate side by side.',
      uk: 'Єдиний технологічний комплекс, де термодинаміка горіння, хімічне очищення димових газів і біотехнологічна обробка фільтратів нероздільно пов’язані.',
    },
    caption: {
      en: 'Fig. 02 — Urban Waste-to-Energy thermal conversion and multi-stage filtration complex.',
      uk: 'Рис. 02 — Сучасний міський комплекс Waste-to-Energy з багатоступеневим газоочищенням.',
    },
    disciplines: [
      {
        name: {en: 'Thermal Power Engineering', uk: 'Теплоенергетика'},
        role: {
          en: 'Boiler efficiency, steam turbine cogeneration, heat recovery cycles',
          uk: 'Ефективність котлів, когенерація пари та рекуперація тепла',
        },
      },
      {
        name: {en: 'Chemical Technology', uk: 'Хімічна технологія'},
        role: {
          en: 'Multi-stage flue-gas scrubbing, dioxin/NOx catalysis, ash chemistry',
          uk: 'Багатоступенева нейтралізація газів, каталіз NOx та хімія золи',
        },
      },
      {
        name: {en: 'Biotechnology', uk: 'Біотехнологія'},
        role: {
          en: 'Pre-sorting bio-drying, landfill gas / leachate biotreatment',
          uk: 'Біосушіння органічної фракції та біодеградація фільтрату',
        },
      },
    ],
  },
  {
    id: 'wwtp',
    title: {
      en: 'Municipal Wastewater Treatment Plants',
      uk: 'Станції очищення стічних вод (WWTP)',
    },
    subtitle: {
      en: 'Biological reactors, nutrient recovery & biogas cogeneration',
      uk: 'Біореактори, вилучення нутрієнтів та когенерація біогазу',
    },
    summary: {
      en: 'Modern municipal WWTPs operate as resource-recovery biorefineries requiring joint chemical, microbial, and energetic process control.',
      uk: 'Сучасні очисні станції працюють як ресурсні біопереробні комплекси, що потребують одночасного хімічного, мікробіологічного та енергетичного керування.',
    },
    caption: {
      en: 'Fig. 03 — Municipal biological clarifiers, stainless aeration manifolds, and water quality loop.',
      uk: 'Рис. 03 — Муніципальні біологічні відстійники, аераційні модулі та контур контролю якості води.',
    },
    disciplines: [
      {
        name: {en: 'Biotechnology', uk: 'Біотехнологія'},
        role: {
          en: 'Activated sludge consortia, anaerobic digestion, biogas generation',
          uk: 'Активний мул, анаеробне зброджування та генерація біогазу',
        },
      },
      {
        name: {en: 'Chemical Technology', uk: 'Хімічна технологія'},
        role: {
          en: 'Coagulation, phosphorus/nitrogen precipitation, micropollutant oxidation',
          uk: 'Коагуляція, осадження фосфору/азоту та доочищення мікродомішок',
        },
      },
      {
        name: {en: 'Thermal Power Engineering', uk: 'Теплоенергетика'},
        role: {
          en: 'Biogas CHP heat-and-power loops, sludge drying thermal balance',
          uk: 'Когенерація на біогазі та тепловий баланс зневоднення осаду',
        },
      },
    ],
  },
];

export const UI_COPY = {
  nav: {
    framework: {en: 'Framework', uk: 'Концепція'},
    invitation: {en: 'Invitation', uk: 'Запрошення'},
    media: {en: 'Media Hub', uk: 'Матеріали'},
    consortium: {en: 'Consortium', uk: 'Консорціум'},
    cta: {en: 'Join Consortium', uk: 'Стати партнером'},
  },
  hero: {
    active4th: {
      prefix: {
        en: 'Part of the broader educational & research initiative',
        uk: 'Частина загальної освітньо-наукової ініціативи',
      },
      linkLabel: 'Active4th',
      url: 'https://active4th.github.io/Home',
      videoLabel: {
        en: 'Video Presentation',
        uk: 'Відеопрезентація',
      },
      videoUrl: 'https://www.youtube.com/watch?v=xiC8YXhOz40',
    },
    headline: {
      en: 'Invitation to Partnership in the ‘EcoSolver’ Cooperation Project',
      uk: 'Запрошення до партнерства у проєкті Erasmus+ KA220-HED «EcoSolver»',
    },
    subheading: {
      en: 'Interdisciplinary Research-Based Education Framework for Sustainable Urban Infrastructure',
      uk: 'Міждисциплінарна освітня модель на основі досліджень для сталої міської інфраструктури',
    },
    lead: {
      en: 'A systemic modernization of environmental engineering education that unites chemical technology, biotechnology, and thermal power engineering around real urban Waste-to-Energy and wastewater infrastructure.',
      uk: 'Системна модернізація інженерно-екологічної освіти, що об’єднує хімічну технологію, біотехнологію та теплоенергетику навколо реальних сміттєспалювальних заводів і станцій очищення стічних вод.',
    },
    primaryCta: {
      en: 'Explore Media & Package',
      uk: 'Матеріали та пакет',
    },
    secondaryCta: {
      en: 'Watch YT Short',
      uk: 'Коротке відео — YT Short',
    },
    heroFigure: {
      en: 'Fig. 01 — Interdisciplinary environmental engineering research campus uniting laboratory analytics, digital modeling, and sustainable infrastructure.',
      uk: 'Рис. 01 — Міждисциплінарний інженерно-екологічний дослідницький центр, що поєднує аналітичні лабораторії, цифрові моделі та сталу інфраструктуру.',
    },
    kpis: [
      {
        value: '36 Months',
        valueUk: '36 місяців',
        label: {en: 'Project Duration', uk: 'Тривалість проєкту'},
      },
      {
        value: '€400,000',
        valueUk: '€400,000',
        label: {en: 'Erasmus+ Lump Sum Grant', uk: 'Бюджет гранту Lump Sum'},
      },
      {
        value: '60 / 120 ECTS',
        valueUk: '60 / 120 ECTS',
        label: {en: 'Joint Core & Double Degree', uk: 'Спільне ядро та подвійний диплом'},
      },
      {
        value: '3 Fields · 2 Plants',
        valueUk: '3 галузі · 2 об’єкти',
        label: {en: 'ChemTech · BioTech · Thermal', uk: 'Хімтех · Біотех · Теплоенергетика'},
      },
    ],
  },
  mediaHub: {
    eyebrow: {
      en: 'Consortium Briefings & Documentation',
      uk: 'Відеоматеріали та документація проєкту',
    },
    title: {
      en: 'Media Briefs, Infographic & Application Package',
      uk: 'Оглядові відео, інфографіка та заявковий пакет',
    },
    subtitle: {
      en: 'All video briefings include Ukrainian dubbing. Select any card to preview the resource scope or bind your live YouTube / Google Drive URL.',
      uk: 'Усі відеоматеріали мають дубляж українською мовою. Оберіть будь-який ресурс для перегляду змісту або підключення актуального посилання YouTube / Google Drive.',
    },
    openAction: {en: 'Open Resource', uk: 'Відкрити ресурс'},
    previewAction: {en: 'Inspect & Link URL', uk: 'Переглянути / додати URL'},
    manageLinks: {en: 'Manage Media Links', uk: 'Налаштувати посилання'},
  },
  synergy: {
    eyebrow: {
      en: 'Theses 02 & 03 · Engineering Convergence',
      uk: 'Тези 02 та 03 · Міждисциплінарний синергізм',
    },
    title: {
      en: 'Three Engineering Disciplines. Two Real Urban Anchors.',
      uk: 'Три інженерні галузі. Два реальні міські якорі.',
    },
    subtitle: {
      en: 'Overcoming departmental fragmentation by training future engineers inside unified urban infrastructure complexes where chemical, biological, and thermal processes interact continuously.',
      uk: 'Подолання факультетської фрагментації шляхом підготовки фахівців на базі реальних інфраструктурних комплексів, де хімічні, біологічні та теплові процеси діють як єдина система.',
    },
  },
  pedagogy: {
    eyebrow: {
      en: 'Theses 04–08 · Pedagogy & Digital Lab',
      uk: 'Тези 04–08 · Педагогіка та цифрова лабораторія',
    },
    title: {
      en: 'Research-Based Education, Digital Simulators & VR Safety',
      uk: 'Дослідницьке навчання, цифрові симулятори та VR-безпека',
    },
    subtitle: {
      en: 'Moving beyond passive textbook memorization through primary scientific sources, analytical & SCADA simulators, machine learning on industrial archives, and immersive VR safety modeling.',
      uk: 'Відхід від пасивного заучування підручників на користь першоджерел, комп’ютерних симуляторів аналітики та SCADA, машинного навчання на виробничих архівах і VR-моделювання безпеки.',
    },
    figureCaption: {
      en: 'Fig. 04 — Digital twin SCADA consoles, industrial telemetry analytics, and VR occupational safety gear.',
      uk: 'Рис. 04 — Цифрові SCADA-консолі, аналітика виробничих даних і VR-обладнання для тренувань з охорони праці.',
    },
    pillars: [
      {
        code: '04',
        title: {
          en: '‘Total Science’ & ‘Polytechnic Chemistry’',
          uk: '«Total Science» та «Політехнічна хімія»',
        },
        detail: {
          en: 'Active exploration of scientific discovery methodology, patent landscapes, and primary research literature instead of static textbooks.',
          uk: 'Вивчення живої методології наукового відкриття, опрацювання патентів і наукових першоджерел замість пасивного зазубрювання.',
        },
      },
      {
        code: '05',
        title: {
          en: 'Two-Fold Research-Based Education (RBE)',
          uk: 'Двосторонній RBE (RBLearning + RBTeaching)',
        },
        detail: {
          en: 'Student-led independent investigations (RBLearning) paired with faculty curricula grounded in cutting-edge international papers (RBTeaching).',
          uk: 'Самостійні наукові дослідження студентів (RBLearning) у поєднанні з авторськими курсами викладачів на базі світових публікацій (RBTeaching).',
        },
      },
      {
        code: '06',
        title: {
          en: 'Analytical Equipment & SCADA Simulators',
          uk: 'Симулятори аналітичних приладів та SCADA',
        },
        detail: {
          en: 'Equal hands-on digital lab access across consortium universities, overcoming physical equipment bottlenecks.',
          uk: 'Рівний практичний доступ для всіх університетів консорціуму, що долає обмеження матеріально-технічної бази.',
        },
      },
      {
        code: '07',
        title: {
          en: 'Data Science & Machine Learning',
          uk: 'Data Science та Machine Learning',
        },
        detail: {
          en: 'Visual workflows in Orange Data Mining and low-code modeling with PyCaret on real plant archives to optimize ecological parameters.',
          uk: 'Аналіз реальних виробничих архівів у візуальному середовищі Orange Data Mining та low-code PyCaret для оптимізації еко-режимів.',
        },
      },
      {
        code: '08',
        title: {
          en: 'VR Modeling & Industrial Safety',
          uk: 'VR-моделювання та промислова безпека',
        },
        detail: {
          en: 'Immersive virtual reality scenarios for occupational safety, emergency accident prevention, and waste management logistics.',
          uk: 'Імерсивні VR-сценарії для відпрацювання охорони праці, запобігання аварійним ситуаціям та логістики поводження з відходами.',
        },
      },
    ],
  },
  thesesSection: {
    eyebrow: {
      en: 'Complete Charter · 11 Core Points',
      uk: 'Повний перелік · 11 ключових тез',
    },
    title: {
      en: 'Key Innovations & Core Features of EcoSolver',
      uk: 'Ключові тези проєкту (Project Summary & Core Innovations)',
    },
    filters: {
      all: {en: 'All Theses (11)', uk: 'Усі тези (11)'},
      curriculum: {en: 'Synergy & RBE', uk: 'Синергія та RBE'},
      digital: {en: 'Simulators, ML & VR', uk: 'Симулятори, ML і VR'},
      consortium: {en: 'ECTS & Governance', uk: 'ECTS і консорціум'},
    },
  },
  architecture: {
    eyebrow: {
      en: 'Theses 09–11 · Academic & Grant Architecture',
      uk: 'Тези 09–11 · Освітня піраміда та грант',
    },
    title: {
      en: '60 ECTS Joint Core, Double Degree & Pyramid Restructuring',
      uk: 'Спільне ядро 60 ECTS, подвійний диплом і реструктуризація піраміди',
    },
    subtitle: {
      en: 'A two-horizon academic transformation paired with clear partner leadership roles inside a 36-month €400,000 Lump Sum grant.',
      uk: 'Двоетапна трансформація освітніх програм та чіткий розподіл лідерства партнерів у межах 36-місячного проєкту з бюджетом €400,000 (Lump Sum).',
    },
    horizon1Btn: {
      en: 'Phase I · 60 ECTS MSc Core & 120 ECTS Double Degree',
      uk: 'Етап I · Ядро 60 ECTS і Подвійний диплом 120 ECTS',
    },
    horizon2Btn: {
      en: 'Phase II · Restructured Bachelor-to-PhD Pyramid',
      uk: 'Етап II · Реструктуризація піраміди Бакалавр–PhD',
    },
    workPackagesTitle: {
      en: 'Partner Leadership Opportunities',
      uk: 'Можливості лідерства для партнерів',
    },
    coordinatorLabel: {
      en: 'Prospective Coordinator: Igor Sikorsky Kyiv Polytechnic Institute (KPI) — open to consortium confirmation',
      uk: 'Потенційний координатор: КПІ ім. Ігоря Сікорського (відкрито до узгодження в консорціумі)',
    },
  },
  contact: {
    eyebrow: {
      en: 'Consortium Desk & Direct Contacts',
      uk: 'Контакти координації консорціуму',
    },
    title: {
      en: 'Join the EcoSolver Consortium',
      uk: 'Приєднатися до консорціуму «EcoSolver»',
    },
    subtitle: {
      en: 'Universities, engineering faculties, and research institutes interested in curriculum co-design, digital hub leadership, or mobility management are invited to reach out directly.',
      uk: 'Запрошуємо університети, інженерні факультети та наукові установи до прямого діалогу щодо участі у розробці навчальних модулів, цифрового хабу чи академічної мобільності.',
    },
    email: 'kontsevoi.serhii@edu.kpi.ua',
    telegramHandle: '@serkon157',
    telegramUrl: 'https://t.me/serkon157',
  },
};
