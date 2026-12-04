'use client';

import Link from 'next/link';
import {useState} from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  ImageIcon,
  Link2,
  Mic,
  PlayCircle,
  X,
} from 'lucide-react';
import {
  formatResourceHref,
  isValidResourceUrl,
  Lang,
  MediaResource,
  resolveResourceUrl,
} from '@/data/ecosolver';
import type {PresentationScriptData} from '@/lib/content-loader';

interface ResourceModalProps {
  lang: Lang;
  resources: MediaResource[];
  resource: MediaResource | null;
  manageMode: boolean;
  customUrls: Record<string, string>;
  presentationScripts?: {
    en: PresentationScriptData;
    uk: PresentationScriptData;
  };
  onSaveUrl: (id: string, targetLang: Lang, url: string) => void;
  onClose: () => void;
}

function getYouTubeEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '').split('/')[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/shorts/')[1]?.split('/')[0];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      const v = parsed.searchParams.get('v');
      return v ? `https://www.youtube.com/embed/${v}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export default function ResourceModal({
  lang,
  resources,
  resource,
  manageMode,
  customUrls,
  presentationScripts,
  onSaveUrl,
  onClose,
}: ResourceModalProps) {
  const [draftEn, setDraftEn] = useState(
    resource ? resolveResourceUrl(resource, 'en', customUrls) : '',
  );
  const [draftUk, setDraftUk] = useState(
    resource ? resolveResourceUrl(resource, 'uk', customUrls) : '',
  );
  const [urlError, setUrlError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);

  if (!resource && !manageMode) return null;

  const handleSaveBoth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resource) return;
    const trimmedEn = draftEn.trim();
    const trimmedUk = draftUk.trim();

    if (
      (trimmedEn && !isValidResourceUrl(trimmedEn)) ||
      (trimmedUk && !isValidResourceUrl(trimmedUk))
    ) {
      setUrlError(
        lang === 'uk'
          ? 'Введіть https://... або локальний шлях /docs/...'
          : 'Please enter a valid https://... URL or local path like /docs/...',
      );
      return;
    }

    setUrlError('');
    onSaveUrl(resource.id, 'en', trimmedEn);
    onSaveUrl(resource.id, 'uk', trimmedUk);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleCopyMarkdown = async () => {
    const sections = resources.map((item) => {
      const enVal = resolveResourceUrl(item, 'en', customUrls);
      const ukVal = resolveResourceUrl(item, 'uk', customUrls);
      return `## ${item.id}\n- en: ${enVal}\n- uk: ${ukVal}`;
    });
    const md = `# EcoSolver Media & Document Links\n\n${sections.join('\n\n')}\n`;

    try {
      await navigator.clipboard.writeText(md);
      setCopiedMarkdown(true);
      setTimeout(() => setCopiedMarkdown(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  if (manageMode) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={
          lang === 'uk' ? 'Налаштування посилань на матеріали' : 'Manage Media Links'
        }
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        onClick={onClose}
      >
        <div
          className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-lg bg-white border border-[#DCDAD2] p-6 sm:p-8 shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E5E3DC]">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#141A1F]">
                {lang === 'uk'
                  ? 'Налаштування посилань (EN / УКР)'
                  : 'Bind Media & Document URLs (EN / UK)'}
              </h3>
              <p className="mt-1.5 text-sm text-[#525B63]">
                {lang === 'uk'
                  ? 'Можна вставляти зовнішні посилання (https://...) або шляхи до локальних PDF/графіки з папки public/docs/ (напр. /docs/file.pdf). Скопіюйте Markdown у файл content/media-links.md перед пушем на GitHub.'
                  : 'Enter external URLs (https://...) or local files placed inside public/docs/ (e.g. /docs/file.pdf). Copy the Markdown snippet into content/media-links.md before pushing to GitHub.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#525B63] hover:text-[#141A1F] hover:bg-[#F3F2EE] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 space-y-5">
            {resources.map((item) => {
              const currentEn = resolveResourceUrl(item, 'en', customUrls);
              const currentUk = resolveResourceUrl(item, 'uk', customUrls);
              return (
                <div
                  key={item.id}
                  className="pb-5 border-b border-[#EFECE6] last:border-b-0 last:pb-0 space-y-2.5"
                >
                  <div className="text-sm font-semibold text-[#141A1F]">
                    {item.title[lang]}{' '}
                    <span className="text-xs font-normal text-[#5A636A]">
                      ({item.format})
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label
                        htmlFor={`manage-${item.id}-en`}
                        className="block text-xs font-medium text-[#525B63]"
                      >
                        English (EN)
                      </label>
                      <input
                        id={`manage-${item.id}-en`}
                        type="text"
                        value={currentEn}
                        onChange={(e) => onSaveUrl(item.id, 'en', e.target.value)}
                        placeholder="https://... or /docs/file-en.pdf"
                        className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#D8D5CC] rounded-md text-[#141A1F] placeholder:text-[#8A9299] focus:outline-none focus:border-[#14532D]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor={`manage-${item.id}-uk`}
                        className="block text-xs font-medium text-[#525B63]"
                      >
                        Українською (УКР)
                      </label>
                      <input
                        id={`manage-${item.id}-uk`}
                        type="text"
                        value={currentUk}
                        onChange={(e) => onSaveUrl(item.id, 'uk', e.target.value)}
                        placeholder="https://... or /docs/file-uk.pdf"
                        className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#D8D5CC] rounded-md text-[#141A1F] placeholder:text-[#8A9299] focus:outline-none focus:border-[#14532D]"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-[#E5E3DC] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-sm font-medium bg-[#F3F2EE] hover:bg-[#E7E5DD] text-[#141A1F] rounded-md transition-colors cursor-pointer"
            >
              {copiedMarkdown ? (
                <Check className="w-4 h-4 text-[#14532D]" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>
                {copiedMarkdown
                  ? lang === 'uk'
                    ? 'Скопійовано Markdown'
                    : 'Copied Markdown'
                  : lang === 'uk'
                    ? 'Копіювати для content/media-links.md'
                    : 'Copy for content/media-links.md'}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 min-h-[40px] text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer"
            >
              {lang === 'uk' ? 'Готово' : 'Done'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!resource) return null;

  const rawActiveUrl = resolveResourceUrl(resource, lang, customUrls);
  const safeActive = Boolean(rawActiveUrl && isValidResourceUrl(rawActiveUrl));
  const resolvedHref = safeActive ? formatResourceHref(rawActiveUrl) : '';
  const isPresentationText = resource.id === 'presentation-text';
  const isInternalPageRoute =
    safeActive && rawActiveUrl.trim().startsWith('/presentation-text');
  const ytEmbed = safeActive ? getYouTubeEmbedUrl(rawActiveUrl) : null;
  const activeSlides =
    isPresentationText && presentationScripts
      ? presentationScripts[lang].slides
      : [];
  const rawTxtHref = formatResourceHref(
    `/docs/ecosolver-presentation-text-${lang}.txt`,
  );

  const Icon =
    resource.kind === 'video'
      ? PlayCircle
      : resource.kind === 'visual'
        ? ImageIcon
        : FileText;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={resource.title[lang]}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={onClose}
    >
      <div
        className={`w-full ${
          isPresentationText && activeSlides.length > 0
            ? 'max-w-4xl'
            : 'max-w-2xl'
        } max-h-[90vh] overflow-y-auto rounded-lg bg-white border border-[#DCDAD2] p-6 sm:p-8 shadow-xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E5E3DC]">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-[#525B63]">
              <Icon className="w-4 h-4 text-[#14532D]" />
              <span>{resource.format}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'uk' ? 'Версія УКР' : 'EN Version'}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#141A1F]">
              {resource.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#525B63] hover:text-[#141A1F] hover:bg-[#F3F2EE] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Embedded YouTube player if bound for active language */}
        {ytEmbed && (
          <div className="mt-6 aspect-video w-full overflow-hidden rounded-md border border-[#DCDAD2] bg-black">
            <iframe
              src={ytEmbed}
              title={resource.title[lang]}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        )}

        <div className="mt-6 space-y-4">
          <p className="text-sm sm:text-base text-[#363E45] leading-relaxed">
            {resource.description[lang]}
          </p>

          <div className="pt-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#525B63]">
              {lang === 'uk' ? 'Ключовий зміст' : 'Included Highlights'}
            </h4>
            <ul className="mt-3 space-y-2">
              {resource.highlights[lang].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[#141A1F]"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#14532D] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Inline Formatted Presentation Script Reader */}
        {isPresentationText && activeSlides.length > 0 && (
          <div className="mt-6 space-y-4">
            {activeSlides.map((slide) => (
              <div
                key={`${lang}-modal-slide-${slide.number}`}
                className="rounded-md border border-[#DFDDD6] bg-[#FAF9F6] p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#E5E3DC]">
                  <h4 className="font-display text-base sm:text-lg font-semibold text-[#141A1F]">
                    {slide.heading}
                  </h4>
                  <span className="font-mono text-[11px] font-medium text-[#14532D] shrink-0">
                    {lang === 'uk'
                      ? `Слайд ${slide.number}`
                      : `Slide ${slide.number}`}
                  </span>
                </div>

                {slide.bullets.length > 0 && (
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#363E45]">
                    {slide.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#14532D] shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {slide.script.length > 0 && (
                  <div className="bg-white border border-[#E5E3DC] border-l-4 border-l-[#14532D] rounded-r p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#14532D]">
                      <Mic className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'uk'
                          ? 'Текст доповіді спікера'
                          : 'Speaker Script'}
                      </span>
                    </div>
                    {slide.script.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-xs sm:text-sm text-[#141A1F] leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {safeActive && (
          <div className="mt-6 pt-5 border-t border-[#E5E3DC] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#525B63] truncate max-w-sm">
              {rawActiveUrl}
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {isPresentationText && (
                <a
                  href={rawTxtHref}
                  download
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[40px] text-sm font-medium text-[#141A1F] bg-[#F3F2EE] hover:bg-[#E7E5DD] rounded-md transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-[#14532D]" />
                  <span>{lang === 'uk' ? 'Завантажити .txt' : 'Download .txt'}</span>
                </a>
              )}
              {isInternalPageRoute ? (
                <Link
                  href={rawActiveUrl.trim()}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>
                    {lang === 'uk'
                      ? 'Окрема сторінка · Друк / PDF'
                      : 'Full Page · Print / PDF'}
                  </span>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              ) : (
                <a
                  href={resolvedHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>
                    {lang === 'uk' ? 'Відкрити ресурс' : 'Open Resource'}
                  </span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        )}

        {/* Dual-Language Quick Link Binding Form */}
        <form
          onSubmit={handleSaveBoth}
          className="mt-6 pt-5 border-t border-[#E5E3DC] space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-medium text-[#525B63]">
            <Link2 className="w-3.5 h-3.5 text-[#14532D]" />
            <span>
              {lang === 'uk'
                ? 'Окремі посилання або шляхи /docs/... (EN / УКР)'
                : 'Separate URLs or /docs/... paths per language (EN / UK)'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label
                htmlFor={`modal-url-${resource.id}-en`}
                className="block text-xs font-medium text-[#525B63]"
              >
                English (EN)
              </label>
              <input
                id={`modal-url-${resource.id}-en`}
                type="text"
                value={draftEn}
                onChange={(e) => setDraftEn(e.target.value)}
                placeholder="https://... or /docs/file-en.pdf"
                className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#D8D5CC] rounded-md text-[#141A1F] placeholder:text-[#8A9299] focus:outline-none focus:border-[#14532D]"
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor={`modal-url-${resource.id}-uk`}
                className="block text-xs font-medium text-[#525B63]"
              >
                Українською (УКР)
              </label>
              <input
                id={`modal-url-${resource.id}-uk`}
                type="text"
                value={draftUk}
                onChange={(e) => setDraftUk(e.target.value)}
                placeholder="https://... or /docs/file-uk.pdf"
                className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#D8D5CC] rounded-md text-[#141A1F] placeholder:text-[#8A9299] focus:outline-none focus:border-[#14532D]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {urlError ? (
              <p className="text-xs text-red-700">{urlError}</p>
            ) : savedNotice ? (
              <p className="text-xs text-[#14532D] font-medium">
                {lang === 'uk' ? 'Посилання збережено.' : 'URLs saved.'}
              </p>
            ) : (
              <span />
            )}

            <button
              type="submit"
              className="px-4 py-2 min-h-[40px] text-sm font-medium bg-[#141A1F] hover:bg-[#273038] text-white rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              {lang === 'uk' ? 'Зберегти обидва URL' : 'Save URLs'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
