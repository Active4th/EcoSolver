'use client';

import {
  ArrowUpRight,
  FileText,
  ImageIcon,
  Link2,
  PlayCircle,
} from 'lucide-react';
import {
  Lang,
  MediaResource,
  resolveResourceUrl,
  UI_COPY,
} from '@/data/ecosolver';

interface MediaHubProps {
  lang: Lang;
  resources: MediaResource[];
  customUrls: Record<string, string>;
  onSelectResource: (resource: MediaResource) => void;
  onOpenManageModal: () => void;
}

export default function MediaHub({
  lang,
  resources,
  customUrls,
  onSelectResource,
  onOpenManageModal,
}: MediaHubProps) {
  return (
    <section id="media-hub" className="py-16 sm:py-20 border-b border-[#E2E0D8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[#525B63]">
              {UI_COPY.mediaHub.eyebrow[lang]}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A1F] text-balance">
              {UI_COPY.mediaHub.title[lang]}
            </h2>
            <p className="mt-3 text-base text-[#475057] leading-relaxed">
              {UI_COPY.mediaHub.subtitle[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenManageModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-medium text-[#141A1F] bg-white hover:bg-[#EFECE4] border border-[#D8D5CC] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            <Link2 className="w-4 h-4 text-[#14532D]" />
            <span>{UI_COPY.mediaHub.manageLinks[lang]}</span>
          </button>
        </div>

        {/* 7-Item Editorial Grid (3x2 + Wide Application Package Bar) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {resources.map((item, idx) => {
            const boundUrl = resolveResourceUrl(item, lang, customUrls);
            const isLinked = Boolean(boundUrl);
            const isFullWidth = item.id === 'application-package';
            const Icon =
              item.kind === 'video'
                ? PlayCircle
                : item.kind === 'visual'
                  ? ImageIcon
                  : FileText;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectResource(item)}
                className={`group text-left bg-white hover:bg-[#FCFCFA] border border-[#DFDDD6] hover:border-[#14532D]/50 rounded-lg p-6 flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                  isFullWidth
                    ? 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8'
                    : ''
                }`}
              >
                <div className={isFullWidth ? 'lg:max-w-3xl' : ''}>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#5A636A]">
                    <span className="inline-flex items-center gap-1.5">
                      <Icon className="w-4 h-4 text-[#14532D]" />
                      <span>{item.format}</span>
                    </span>
                    <span className="font-mono tabular-nums text-[#747C82]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#141A1F] group-hover:text-[#14532D] transition-colors">
                    {item.title[lang]}
                  </h3>

                  <p className="mt-2 text-sm text-[#475057] leading-relaxed">
                    {item.caption[lang]}
                  </p>
                </div>

                <div
                  className={
                    isFullWidth
                      ? 'mt-5 pt-4 border-t border-[#EEEDE7] lg:mt-0 lg:pt-0 lg:border-t-0 flex items-center gap-2 text-xs font-medium shrink-0'
                      : 'mt-6 pt-4 border-t border-[#EEEDE7] flex items-center justify-between text-xs font-medium'
                  }
                >
                  <span className="text-[#14532D] whitespace-nowrap">
                    {isLinked
                      ? UI_COPY.mediaHub.openAction[lang]
                      : UI_COPY.mediaHub.previewAction[lang]}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#14532D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
