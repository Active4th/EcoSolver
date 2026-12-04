'use client';

import {useEffect, useState, useSyncExternalStore} from 'react';
import {
  Lang,
  MEDIA_RESOURCES,
  MediaResource,
} from '@/data/ecosolver';
import Header from './Header';
import HeroSection from './HeroSection';
import MediaHub from './MediaHub';
import SynergyFramework from './SynergyFramework';
import DigitalPedagogy from './DigitalPedagogy';
import CoreTheses from './CoreTheses';
import CurriculumArchitecture from './CurriculumArchitecture';
import ContactSection from './ContactSection';
import Footer from './Footer';
import ResourceModal from './ResourceModal';

import type {LoadedEcoSolverData} from '@/lib/content-loader';

const STORAGE_KEY_URLS = 'ecosolver_media_urls_v1';
const EMPTY_JSON = '{}';
const urlListeners = new Set<() => void>();

function subscribeUrls(callback: () => void) {
  urlListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY_URLS) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    urlListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getUrlsSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY_URLS) ?? EMPTY_JSON;
  } catch {
    return EMPTY_JSON;
  }
}

function getServerUrlsSnapshot(): string {
  return EMPTY_JSON;
}

interface EcoSolverAppProps {
  initialData: LoadedEcoSolverData;
}

export default function EcoSolverApp({initialData}: EcoSolverAppProps) {
  const [lang, setLang] = useState<Lang>('en');
  const rawUrls = useSyncExternalStore(
    subscribeUrls,
    getUrlsSnapshot,
    getServerUrlsSnapshot,
  );
  const [selectedResource, setSelectedResource] =
    useState<MediaResource | null>(null);
  const [manageMode, setManageMode] = useState(false);

  const mediaResources =
    initialData.mediaResources.length > 0
      ? initialData.mediaResources
      : MEDIA_RESOURCES;

  let customUrls: Record<string, string> = {};
  try {
    const parsed = JSON.parse(rawUrls);
    if (parsed && typeof parsed === 'object') {
      customUrls = parsed as Record<string, string>;
    }
  } catch {
    customUrls = {};
  }

  useEffect(() => {
    document.documentElement.lang = lang === 'uk' ? 'uk' : 'en';
  }, [lang]);

  const handleSaveUrl = (id: string, targetLang: Lang, url: string) => {
    const key = `${id}:${targetLang}`;
    const next = {...customUrls, [key]: url};
    try {
      window.localStorage.setItem(STORAGE_KEY_URLS, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    urlListeners.forEach((listener) => listener());
  };

  const handleOpenShortVideo = () => {
    const shortItem =
      mediaResources.find((m) => m.id === 'yt-short') ?? mediaResources[0];
    setManageMode(false);
    setSelectedResource(shortItem);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header lang={lang} onChangeLang={setLang} />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          heroCopy={initialData.heroCopy}
          onOpenShortVideo={handleOpenShortVideo}
        />

        <MediaHub
          lang={lang}
          resources={mediaResources}
          customUrls={customUrls}
          onSelectResource={(res) => {
            setManageMode(false);
            setSelectedResource(res);
          }}
          onOpenManageModal={() => {
            setSelectedResource(null);
            setManageMode(true);
          }}
        />

        <SynergyFramework lang={lang} />
        <DigitalPedagogy lang={lang} />
        <CoreTheses lang={lang} theses={initialData.theses} />
        <CurriculumArchitecture lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} onChangeLang={setLang} />

      <ResourceModal
        key={`${manageMode ? 'manage' : selectedResource?.id ?? 'closed'}-${lang}`}
        lang={lang}
        resources={mediaResources}
        resource={selectedResource}
        manageMode={manageMode}
        customUrls={customUrls}
        presentationScripts={initialData.presentationScripts}
        onSaveUrl={handleSaveUrl}
        onClose={() => {
          setSelectedResource(null);
          setManageMode(false);
        }}
      />
    </div>
  );
}
