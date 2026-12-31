'use client';

import { useEffect, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS, useI18n } from '../lib/i18n';

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    let frameId = 0;

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;

        if (currentScrollY <= 56) {
          setIsHeaderVisible(true);
        } else if (currentScrollY > previousScrollY) {
          setIsHeaderVisible(false);
          setIsOpen(false);
        } else if (previousScrollY - currentScrollY > 8) {
          setIsHeaderVisible(true);
        }

        previousScrollY = currentScrollY;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const currentLanguage = LANGUAGE_OPTIONS.find((option) => option.value === language);

  return (
    <div
      className={`fixed inset-x-0 top-0 z-[100] h-14 border-b border-slate-200/70 bg-white/90 backdrop-blur transition-transform duration-200 ${
        isHeaderVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="mx-auto flex h-full max-w-5xl items-center justify-end px-4 sm:px-6">
        <div ref={menuRef} className="relative">
          <button
            type="button"
            aria-label={t('language.select')}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-sm font-semibold text-slate-700 shadow-md backdrop-blur transition hover:border-violet-300 hover:text-violet-700"
          >
            <span aria-hidden="true">🌐</span>
            <span>{currentLanguage?.label}</span>
            <span aria-hidden="true" className="text-xs">{isOpen ? '▲' : '▼'}</span>
          </button>
          {isOpen && (
            <div className="absolute right-0 top-full mt-2 min-w-52 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-xl">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={language === option.value}
                  onClick={() => {
                    setLanguage(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                    language === option.value
                      ? 'bg-violet-50 font-bold text-violet-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {option.name} <span className="text-slate-400">({option.label})</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
