import fs from 'node:fs';
import path from 'node:path';
import {
  CORE_THESES,
  CoreThesis,
  MEDIA_RESOURCES,
  MediaResource,
  ThesisCategory,
  UI_COPY,
} from '@/data/ecosolver';

export interface LoadedEcoSolverData {
  mediaResources: MediaResource[];
  theses: CoreThesis[];
  heroCopy: {
    headline: {en: string; uk: string};
    subheading: {en: string; uk: string};
    lead: {en: string; uk: string};
  };
  presentationScripts: {
    en: PresentationScriptData;
    uk: PresentationScriptData;
  };
}

interface ParsedLangMarkdown {
  headline?: string;
  subheading?: string;
  lead?: string;
  theses: {
    index: string;
    category: Exclude<ThesisCategory, 'all'>;
    title: string;
    body: string;
  }[];
}

function safeReadFile(relativePath: string): string | null {
  try {
    const fullPath = path.join(process.cwd(), relativePath);
    return fs.readFileSync(fullPath, 'utf8');
  } catch {
    return null;
  }
}

function parseMediaLinksMarkdown(
  raw: string,
): Record<string, {en?: string; uk?: string}> {
  const result: Record<string, {en?: string; uk?: string}> = {};
  let currentId: string | null = null;

  for (const line of raw.split(/\r?\n/)) {
    const headingMatch = line.match(/^##\s+([a-z0-9-]+)\s*$/i);
    if (headingMatch) {
      currentId = headingMatch[1].trim();
      if (!result[currentId]) {
        result[currentId] = {};
      }
      continue;
    }

    if (currentId) {
      const enMatch = line.match(/^-\s+en:\s*(.*)$/i);
      if (enMatch) {
        result[currentId].en = enMatch[1].trim();
        continue;
      }
      const ukMatch = line.match(/^-\s+uk:\s*(.*)$/i);
      if (ukMatch) {
        result[currentId].uk = ukMatch[1].trim();
      }
    }
  }

  return result;
}

function parseLangMarkdown(raw: string): ParsedLangMarkdown {
  const lines = raw.split(/\r?\n/);
  let headline: string | undefined;
  let subheading: string | undefined;
  const leadLines: string[] = [];
  let inTheses = false;

  const theses: ParsedLangMarkdown['theses'] = [];
  let currentThesis: {
    index: string;
    category: Exclude<ThesisCategory, 'all'>;
    title: string;
    bodyLines: string[];
  } | null = null;

  const flushThesis = () => {
    if (currentThesis) {
      theses.push({
        index: currentThesis.index,
        category: currentThesis.category,
        title: currentThesis.title,
        body: currentThesis.bodyLines.join(' ').trim(),
      });
      currentThesis = null;
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (!inTheses) {
      if (/^##\s+/.test(trimmed)) {
        inTheses = true;
        continue;
      }
      if (!headline && /^#\s+/.test(trimmed)) {
        headline = trimmed.replace(/^#\s+/, '').trim();
        continue;
      }
      if (!subheading && /^>\s+/.test(trimmed)) {
        subheading = trimmed.replace(/^>\s+/, '').trim();
        continue;
      }
      if (trimmed) {
        leadLines.push(trimmed);
      }
      continue;
    }

    const thesisHeader = trimmed.match(
      /^###\s+(\d{2})\.\s+(.+?)\s*(?:\[(curriculum|digital|consortium)\])?\s*$/i,
    );
    if (thesisHeader) {
      flushThesis();
      const cat = (thesisHeader[3]?.toLowerCase() ?? 'consortium') as Exclude<
        ThesisCategory,
        'all'
      >;
      currentThesis = {
        index: thesisHeader[1],
        title: thesisHeader[2].trim(),
        category: cat,
        bodyLines: [],
      };
      continue;
    }

    if (currentThesis && trimmed) {
      currentThesis.bodyLines.push(trimmed);
    }
  }

  flushThesis();

  return {
    headline,
    subheading,
    lead: leadLines.length > 0 ? leadLines.join(' ') : undefined,
    theses,
  };
}

export function loadEcoSolverData(): LoadedEcoSolverData {
  const linksRaw = safeReadFile('content/media-links.md');
  const enRaw = safeReadFile('content/en.md');
  const ukRaw = safeReadFile('content/uk.md');

  const parsedLinks = linksRaw ? parseMediaLinksMarkdown(linksRaw) : {};
  const mediaResources: MediaResource[] = MEDIA_RESOURCES.map((item) => {
    const fromMd = parsedLinks[item.id];
    return {
      ...item,
      defaultUrl: {
        en: fromMd?.en || item.defaultUrl.en,
        uk: fromMd?.uk || item.defaultUrl.uk,
      },
    };
  });

  const parsedEn = enRaw ? parseLangMarkdown(enRaw) : {theses: []};
  const parsedUk = ukRaw ? parseLangMarkdown(ukRaw) : {theses: []};

  const heroCopy = {
    headline: {
      en: parsedEn.headline || UI_COPY.hero.headline.en,
      uk: parsedUk.headline || UI_COPY.hero.headline.uk,
    },
    subheading: {
      en: parsedEn.subheading || UI_COPY.hero.subheading.en,
      uk: parsedUk.subheading || UI_COPY.hero.subheading.uk,
    },
    lead: {
      en: parsedEn.lead || UI_COPY.hero.lead.en,
      uk: parsedUk.lead || UI_COPY.hero.lead.uk,
    },
  };

  const theses: CoreThesis[] = CORE_THESES.map((base) => {
    const enItem = parsedEn.theses.find((t) => t.index === base.index);
    const ukItem = parsedUk.theses.find((t) => t.index === base.index);
    return {
      index: base.index,
      category: enItem?.category ?? ukItem?.category ?? base.category,
      title: {
        en: enItem?.title || base.title.en,
        uk: ukItem?.title || base.title.uk,
      },
      body: {
        en: enItem?.body || base.body.en,
        uk: ukItem?.body || base.body.uk,
      },
    };
  });

  const scriptEnRaw = safeReadFile('public/docs/ecosolver-presentation-text-en.txt') ?? '';
  const scriptUkRaw = safeReadFile('public/docs/ecosolver-presentation-text-uk.txt') ?? '';

  return {
    mediaResources,
    theses,
    heroCopy,
    presentationScripts: {
      en: parsePresentationScript(scriptEnRaw),
      uk: parsePresentationScript(scriptUkRaw),
    },
  };
}

export interface PresentationSlide {
  number: string;
  heading: string;
  bullets: string[];
  script: string[];
}

export interface PresentationScriptData {
  intro?: string;
  slides: PresentationSlide[];
}

function parsePresentationScript(raw: string): PresentationScriptData {
  const cleanRaw = raw.replace(/^\uFEFF/, '');
  const lines = cleanRaw.split(/\r?\n/);

  let intro: string | undefined;
  const slides: PresentationSlide[] = [];
  let current: PresentationSlide | null = null;
  let section: 'bullets' | 'script' | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const slideMatch =
      line.match(/^(?:Slide|Слайд)\s+(\d+)\s*[:.]\s*(.+)$/i) ||
      line.match(/^(\d+)\.\s+(.+)$/);
    if (slideMatch) {
      if (current) slides.push(current);
      current = {
        number: slideMatch[1].padStart(2, '0'),
        heading: slideMatch[2].trim(),
        bullets: [],
        script: [],
      };
      section = null;
      continue;
    }

    if (!current) {
      if (!intro) intro = line;
      continue;
    }

    const stripped = line.replace(/^\*\s*/, '').trim();

    if (/^(?:Slide Bullet Points|Тези на слайді)\s*:?$/i.test(stripped)) {
      section = 'bullets';
      continue;
    }

    if (/^(?:Speaker Script|Текст доповіді спікера)\s*:?$/i.test(stripped)) {
      section = 'script';
      continue;
    }

    if (section === 'script') {
      current.script.push(stripped);
    } else {
      current.bullets.push(stripped);
    }
  }

  if (current) slides.push(current);

  return {intro, slides};
}

export function loadPresentationScripts(): {
  en: PresentationScriptData;
  uk: PresentationScriptData;
  presentationPdf: {en: string; uk: string};
} {
  const enRaw = safeReadFile('public/docs/ecosolver-presentation-text-en.txt') ?? '';
  const ukRaw = safeReadFile('public/docs/ecosolver-presentation-text-uk.txt') ?? '';
  const linksRaw = safeReadFile('content/media-links.md');
  const parsedLinks = linksRaw ? parseMediaLinksMarkdown(linksRaw) : {};

  return {
    en: parsePresentationScript(enRaw),
    uk: parsePresentationScript(ukRaw),
    presentationPdf: {
      en: parsedLinks.presentation?.en || '/docs/ecosolver-presentation-en.pdf',
      uk: parsedLinks.presentation?.uk || '/docs/ecosolver-presentation-uk.pdf',
    },
  };
}

