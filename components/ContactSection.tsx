'use client';

import {useState} from 'react';
import {Check, Copy, Mail, Send} from 'lucide-react';
import {Lang, UI_COPY} from '@/data/ecosolver';

interface ContactSectionProps {
  lang: Lang;
}

export default function ContactSection({lang}: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [university, setUniversity] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [role, setRole] = useState('curriculum');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const roleLabels: Record<string, Record<Lang, string>> = {
    curriculum: {
      en: 'Curriculum Design & 60/120 ECTS Core',
      uk: 'Розробка програм і подвійного диплома',
    },
    digital: {
      en: 'Digital Hub (Simulators, Orange ML, VR)',
      uk: 'Цифровий хаб (симулятори, ML, VR)',
    },
    mobility: {
      en: 'Mobility & Consortium Management',
      uk: 'Мобільність та управління якістю',
    },
    general: {
      en: 'General Partner / Industrial Anchor',
      uk: 'Участь як партнер або промислова база',
    },
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(UI_COPY.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const buildInquiryText = () => {
    const selectedRole = roleLabels[role]?.[lang] ?? role;
    if (lang === 'uk') {
      return `Вітаю! Зацікавлені у партнерстві в проєкті Erasmus+ KA220-HED «EcoSolver».\n\nУніверситет / установа: ${university.trim()}\nКонтактний e-mail: ${senderEmail.trim()}\nБажана роль у консорціумі: ${selectedRole}\nКоментар: ${notes.trim() || 'Готові обговорити деталі співпраці.'}`;
    }
    return `Dear EcoSolver Coordinator,\n\nOur institution is interested in joining the Erasmus+ KA220-HED 'EcoSolver' consortium.\n\nUniversity / Institution: ${university.trim()}\nContact Email: ${senderEmail.trim()}\nPreferred Work Package Role: ${selectedRole}\nNotes: ${notes.trim() || 'We would welcome a call to discuss partnership scope.'}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!university.trim()) {
      setError(
        lang === 'uk'
          ? 'Вкажіть назву вашого університету або факультету.'
          : 'Please enter your university or faculty name.',
      );
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(senderEmail.trim())) {
      setError(
        lang === 'uk'
          ? 'Введіть коректну електронну адресу.'
          : 'Please enter a valid contact email address.',
      );
      return;
    }
    setError('');
    setPrepared(true);

    const subject = encodeURIComponent(
      `EcoSolver Erasmus+ KA220-HED Partnership — ${university.trim()}`,
    );
    const body = encodeURIComponent(buildInquiryText());
    window.location.href = `mailto:${UI_COPY.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(buildInquiryText());
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 bg-[#F7F6F2] border-b border-[#E2E0D8]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#525B63]">
                {UI_COPY.contact.eyebrow[lang]}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A1F] text-balance">
                {UI_COPY.contact.title[lang]}
              </h2>
              <p className="mt-3 text-base text-[#475057] leading-relaxed">
                {UI_COPY.contact.subtitle[lang]}
              </p>
            </div>

            <div className="bg-white border border-[#DFDDD6] rounded-lg divide-y divide-[#ECEAE3]">
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xs text-[#5A636A]">
                    {lang === 'uk' ? 'Електронна пошта' : 'Coordinator Email'}
                  </div>
                  <a
                    href={`mailto:${UI_COPY.contact.email}`}
                    className="mt-1 block text-sm sm:text-base font-medium text-[#141A1F] hover:text-[#14532D] truncate"
                  >
                    {UI_COPY.contact.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy coordinator email"
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium bg-[#F3F2EE] hover:bg-[#E7E5DC] text-[#141A1F] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[#14532D]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedEmail
                      ? lang === 'uk'
                        ? 'Скопійовано'
                        : 'Copied'
                      : lang === 'uk'
                        ? 'Копіювати'
                        : 'Copy'}
                  </span>
                </button>
              </div>

              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[#5A636A]">Telegram</div>
                  <a
                    href={UI_COPY.contact.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm sm:text-base font-medium text-[#141A1F] hover:text-[#14532D]"
                  >
                    {UI_COPY.contact.telegramHandle}
                  </a>
                </div>
                <a
                  href={UI_COPY.contact.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium bg-[#F3F2EE] hover:bg-[#E7E5DC] text-[#141A1F] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-3.5 h-3.5 text-[#14532D]" />
                  <span>{lang === 'uk' ? 'Написати' : 'Message'}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Static-Compatible Inquiry Composer */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white border border-[#DFDDD6] rounded-lg p-6 sm:p-8 space-y-5"
          >
            <div className="pb-4 border-b border-[#ECEAE3]">
              <h3 className="font-display text-2xl font-semibold text-[#141A1F]">
                {lang === 'uk'
                  ? 'Попередня заявка партнера (Expression of Interest)'
                  : 'Partner Expression of Interest'}
              </h3>
              <p className="mt-1 text-sm text-[#525B63]">
                {lang === 'uk'
                  ? 'Сформує готовий лист у вашому поштовому клієнті або текст для надсилання у Telegram.'
                  : 'Prepares a structured email draft in your mail client or a formatted note for Telegram.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="eoi-university"
                  className="block text-sm font-medium text-[#141A1F]"
                >
                  {lang === 'uk'
                    ? 'Університет / факультет'
                    : 'University / Faculty'}
                </label>
                <input
                  id="eoi-university"
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder={
                    lang === 'uk'
                      ? 'Напр., КПІ ім. Ігоря Сікорського'
                      : 'e.g., Technical University of ...'
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D5CC] rounded-md text-[#141A1F] placeholder:text-[#8A9299] focus:outline-none focus:border-[#14532D]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="eoi-email"
                  className="block text-sm font-medium text-[#141A1F]"
                >
                  {lang === 'uk' ? 'Ваш e-mail' : 'Your Contact Email'}
                </label>
                <input
                  id="eoi-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="dean@university.edu"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D5CC] rounded-md text-[#141A1F] placeholder:text-[#8A9299] focus:outline-none focus:border-[#14532D]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="eoi-role"
                className="block text-sm font-medium text-[#141A1F]"
              >
                {lang === 'uk'
                  ? 'Бажаний напрям участі'
                  : 'Preferred Work Package Role'}
              </label>
              <select
                id="eoi-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D5CC] rounded-md text-[#141A1F] focus:outline-none focus:border-[#14532D]"
              >
                {Object.entries(roleLabels).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="eoi-notes"
                className="block text-sm font-medium text-[#141A1F]"
              >
                {lang === 'uk'
                  ? 'Короткий коментар (необов’язково)'
                  : 'Brief Note (optional)'}
              </label>
              <textarea
                id="eoi-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  lang === 'uk'
                    ? 'Вкажіть профільні кафедри або досвід у Erasmus+...'
                    : 'Share relevant departments, laboratory anchors, or Erasmus+ experience...'
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D5CC] rounded-md text-[#141A1F] placeholder:text-[#8A9299] focus:outline-none focus:border-[#14532D]"
              />
            </div>

            {error && <p className="text-sm text-red-700">{error}</p>}

            {prepared && (
              <div className="p-4 rounded-md bg-[#F0F7F2] border border-[#C3DFCC] text-sm text-[#14532D] flex flex-wrap items-center justify-between gap-3">
                <span>
                  {lang === 'uk'
                    ? 'Чернетку листа відкрито. Також можете скопіювати текст для Telegram:'
                    : 'Email draft opened. You can also copy the message text for Telegram:'}
                </span>
                <button
                  type="button"
                  onClick={handleCopyInquiry}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#B3D5BF] rounded-md text-[#14532D] cursor-pointer"
                >
                  {copiedMessage ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedMessage
                      ? lang === 'uk'
                        ? 'Скопійовано'
                        : 'Copied'
                      : lang === 'uk'
                        ? 'Копіювати текст'
                        : 'Copy Text'}
                  </span>
                </button>
              </div>
            )}

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>
                  {lang === 'uk'
                    ? 'Підготувати лист координатору'
                    : 'Prepare Email to Coordinator'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
