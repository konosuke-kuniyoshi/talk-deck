'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  OFFLINE_CARD_COUNTS,
  OFFLINE_CARDS,
  OFFLINE_CUSTOM_CARDS_STORAGE_KEY,
  LEGACY_OFFLINE_CUSTOM_CARDS_STORAGE_KEY,
  OFFLINE_GENRES,
  type LocalCard,
} from '../lib/offline-data';
import { getLocalizedOfflineCard } from '../lib/offline-card-translations';
import { getGenreLabel, useI18n, type MessageKey } from '../lib/i18n';

const TIME_LIMIT_OPTIONS = [10, 30, 60, 120, 300];

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
}

export default function OfflineMode() {
  const { language, t } = useI18n();
  const [selectedGenres, setSelectedGenres] = useState<string[]>(OFFLINE_GENRES.map((genre) => genre.id));
  const [cardCount, setCardCount] = useState(5);
  const [timeLimitSeconds, setTimeLimitSeconds] = useState<number | null>(null);
  const [deck, setDeck] = useState<LocalCard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingTimeMs, setRemainingTimeMs] = useState<number | null>(null);
  const [customCards, setCustomCards] = useState<LocalCard[]>([]);
  const [customQuestion, setCustomQuestion] = useState('');
  const [customDescription, setCustomDescription] = useState('');
  const [isCustomCardModalOpen, setIsCustomCardModalOpen] = useState(false);
  const customCardDialogRef = useRef<HTMLDialogElement>(null);
  const [isTopicListModalOpen, setIsTopicListModalOpen] = useState(false);
  const topicListDialogRef = useRef<HTMLDialogElement>(null);
  const [storageReady, setStorageReady] = useState(false);
  const [storageError, setStorageError] = useState<MessageKey | null>(null);

  useEffect(() => {
    if (!isCustomCardModalOpen && !isTopicListModalOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentOverflow;
    };
  }, [isCustomCardModalOpen, isTopicListModalOpen]);

  useEffect(() => {
    const dialog = customCardDialogRef.current;
    if (!dialog) return;
    if (isCustomCardModalOpen && !dialog.open) dialog.showModal();
    if (!isCustomCardModalOpen && dialog.open) dialog.close();
  }, [isCustomCardModalOpen]);

  useEffect(() => {
    const dialog = topicListDialogRef.current;
    if (!dialog) return;
    if (isTopicListModalOpen && !dialog.open) dialog.showModal();
    if (!isTopicListModalOpen && dialog.open) dialog.close();
  }, [isTopicListModalOpen]);

  useEffect(() => {
    try {
      const currentCards = window.localStorage.getItem(OFFLINE_CUSTOM_CARDS_STORAGE_KEY);
      const legacyCards = currentCards === null
        ? window.localStorage.getItem(LEGACY_OFFLINE_CUSTOM_CARDS_STORAGE_KEY)
        : null;
      const savedCards = currentCards ?? legacyCards;
      if (savedCards) {
        const parsed: unknown = JSON.parse(savedCards);
        if (!Array.isArray(parsed)) {
          throw new Error('Invalid saved cards');
        }
        const loadedCards = parsed.filter((card): card is LocalCard =>
          typeof card?.id === 'string'
          && card.genreId === 'original'
          && typeof card.question === 'string'
          && typeof card.description === 'string',
        );
        setCustomCards(loadedCards);
        if (loadedCards.length > 0) {
          setSelectedGenres((current) => current.includes('original') ? current : [...current, 'original']);
        }
        if (legacyCards) {
          try {
            window.localStorage.setItem(OFFLINE_CUSTOM_CARDS_STORAGE_KEY, legacyCards);
            window.localStorage.removeItem(LEGACY_OFFLINE_CUSTOM_CARDS_STORAGE_KEY);
          } catch (error) {
            console.error('Failed to migrate custom cards:', error);
            setStorageError('storage.saveError');
          }
        }
      }
    } catch (error) {
      console.error('Failed to load custom cards:', error);
      setStorageError('storage.loadError');
    } finally {
      setStorageReady(true);
    }
  }, []);

  const saveCustomCards = (nextCards: LocalCard[]) => {
    try {
      window.localStorage.setItem(OFFLINE_CUSTOM_CARDS_STORAGE_KEY, JSON.stringify(nextCards));
      setCustomCards(nextCards);
      setStorageError(null);
      return true;
    } catch (error) {
      console.error('Failed to save custom cards:', error);
      setStorageError('storage.saveError');
      return false;
    }
  };

  const addCustomCard = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = customQuestion.trim();
    if (!question) return;

    const nextCards = [
      ...customCards,
      {
        id: `original-${crypto.randomUUID()}`,
        genreId: 'original',
        question,
        description: customDescription.trim(),
      },
    ];
    if (saveCustomCards(nextCards)) {
      setSelectedGenres((current) => current.includes('original') ? current : [...current, 'original']);
      setCustomQuestion('');
      setCustomDescription('');
      setIsCustomCardModalOpen(false);
    }
  };

  const removeCustomCard = (cardId: string) => {
    saveCustomCards(customCards.filter((card) => card.id !== cardId));
  };

  const availableGenres = customCards.length > 0
    ? [...OFFLINE_GENRES, { id: 'original', name: 'オリジナル', color: '#7c3aed', icon: '🃏' }]
    : OFFLINE_GENRES;
  const allCards = useMemo(() => [...OFFLINE_CARDS, ...customCards], [customCards]);

  const availableCards = useMemo(
    () => allCards.filter((card) => selectedGenres.includes(card.genreId)),
    [allCards, selectedGenres],
  );
  const effectiveCardCount = OFFLINE_CARD_COUNTS.includes(cardCount) && cardCount <= availableCards.length
    ? cardCount
    : [...OFFLINE_CARD_COUNTS].reverse().find((count) => count <= availableCards.length) ?? 0;
  const isPlaying = deck.length > 0;
  const isFinished = isPlaying && currentIndex >= deck.length;
  const currentCard = deck[currentIndex];
  const displayedCard = currentCard ? getLocalizedOfflineCard(currentCard, language) : null;

  useEffect(() => {
    if (!isPlaying || isFinished || timeLimitSeconds === null) return;

    const durationMs = timeLimitSeconds * 1000;
    const deadline = Date.now() + durationMs;
    setRemainingTimeMs(durationMs);

    const intervalId = window.setInterval(() => {
      setRemainingTimeMs(Math.max(0, deadline - Date.now()));
    }, 200);
    const timeoutId = window.setTimeout(() => {
      setCurrentIndex((index) => index + 1);
    }, durationMs);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, [isPlaying, isFinished, currentIndex, timeLimitSeconds]);

  const toggleGenre = (genreId: string) => {
    setSelectedGenres((current) =>
      current.includes(genreId) ? current.filter((id) => id !== genreId) : [...current, genreId],
    );
  };

  const startGame = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const shuffled = [...availableCards];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    setDeck(shuffled.slice(0, effectiveCardCount));
    setCurrentIndex(0);
  };

  const returnToSettings = () => {
    setDeck([]);
    setCurrentIndex(0);
  };

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white/90 shadow-xl shadow-slate-200/50">
      <div className="flex flex-col gap-3 bg-gradient-to-r from-violet-700 via-violet-600 to-indigo-600 px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <h2 className="mt-1 text-2xl font-extrabold">{t('offline.title')}</h2>
          <p className="mt-1 text-sm text-violet-100">{t('offline.description')}</p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold">
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          {t('offline.badge')}
        </div>
      </div>

      {!isPlaying ? (
        <div className="space-y-8 p-5 sm:p-8">
          <form onSubmit={startGame} className="space-y-8">
          <section aria-label={t('offline.solo')} className="rounded-2xl border border-violet-100 bg-violet-50/70 p-4">
            <div>
              <p className="text-sm font-bold text-violet-950">{t('offline.solo')}</p>
              <p className="mt-0.5 text-xs text-violet-700">{t('offline.soloDescription')}</p>
            </div>
          </section>

          <section aria-labelledby="genres-title">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <h3 id="genres-title" className="font-bold text-slate-900">{t('themes.title')}</h3>
                <p className="mt-1 text-xs text-slate-500">{t('themes.hint')}</p>
              </div>
              <span className="text-xs font-semibold text-slate-500">{t('themes.availableCards', { count: availableCards.length })}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {availableGenres.map((genre) => {
                const active = selectedGenres.includes(genre.id);
                return (
                  <button
                    key={genre.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleGenre(genre.id)}
                    className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition ${active ? 'border-slate-300 bg-slate-50 shadow-sm' : 'border-slate-200 bg-white opacity-60 hover:opacity-100'}`}
                  >
                    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-base" style={{ backgroundColor: genre.color }}>
                      {genre.icon}
                    </span>
                    <span className="flex-1 text-sm font-bold text-slate-700">{getGenreLabel(language, genre.id, genre.name)}</span>
                    <span className={`grid h-5 w-5 place-items-center rounded-full text-xs ${active ? 'bg-violet-600 text-white' : 'border border-slate-300 text-transparent'}`}>✓</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setIsCustomCardModalOpen(true)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-violet-300 bg-violet-50 px-4 py-3 text-sm font-bold text-violet-700 transition hover:border-violet-500 hover:bg-violet-100"
            >
              <span className="text-xl leading-none" aria-hidden="true">+</span>
              <span>{t('themes.addCustom')}</span>
              {customCards.length > 0 && (
                <span className="rounded-full bg-white px-2 py-0.5 text-xs">{t('cards.count', { count: customCards.length })}</span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsTopicListModalOpen(true)}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
            >
              {t('themes.topicList', { count: availableCards.length })}
            </button>
          </section>

          <section aria-labelledby="count-title">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <h3 id="count-title" className="font-bold text-slate-900">{t('cards.countTitle')}</h3>
                <p className="mt-1 text-xs text-slate-500">{t('cards.countDescription')}</p>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {OFFLINE_CARD_COUNTS.map((count) => {
                const disabled = count > availableCards.length;
                return (
                  <button
                    key={count}
                    type="button"
                    aria-pressed={effectiveCardCount === count}
                    disabled={disabled}
                    onClick={() => setCardCount(count)}
                    className={`rounded-xl border px-2 py-3 text-sm font-bold transition ${effectiveCardCount === count ? 'border-violet-600 bg-violet-600 text-white shadow-md shadow-violet-200' : 'border-slate-200 text-slate-600 hover:bg-slate-50'} disabled:cursor-not-allowed disabled:opacity-35`}
                  >
                    {t('cards.count', { count })}
                  </button>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="time-limit-title">
            <label id="time-limit-title" htmlFor="time-limit-select" className="mb-3 block font-bold text-slate-900">
              {t('setup.timeLimit')}
            </label>
            <select
              id="time-limit-select"
              value={timeLimitSeconds ?? ''}
              onChange={(event) => {
                const value = event.currentTarget.value;
                setTimeLimitSeconds(value === '' ? null : Number(value));
              }}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
            >
              <option value="">{t('time.unlimited')}</option>
              {TIME_LIMIT_OPTIONS.map((seconds) => (
                <option key={seconds} value={seconds}>
                  {seconds < 60
                    ? t('time.seconds', { count: seconds })
                    : t('time.minutes', { count: seconds / 60 })}
                </option>
              ))}
            </select>
          </section>

          <button
            type="submit"
            disabled={effectiveCardCount === 0 || availableCards.length === 0}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-4 font-bold text-white shadow-lg shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 disabled:hover:bg-slate-900"
          >
            {t('game.start')} <span aria-hidden="true" className="icon-arrow-right" />
          </button>
          <p className="text-center text-xs text-slate-400">{t('offline.privacy')}</p>
        </form>
        <dialog
          ref={customCardDialogRef}
          aria-labelledby="custom-cards-title"
          onClick={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < bounds.left
              || event.clientX > bounds.right
              || event.clientY < bounds.top
              || event.clientY > bounds.bottom
            ) {
              setIsCustomCardModalOpen(false);
            }
          }}
          onClose={() => setIsCustomCardModalOpen(false)}
          className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-950/60"
        >
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h3 id="custom-cards-title" className="text-lg font-bold text-slate-900">{t('custom.title')}</h3>
                <p className="mt-1 text-sm text-slate-500">{t('custom.savedLocally')}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsCustomCardModalOpen(false)}
                aria-label={t('common.close')}
                className="rounded-lg px-2 py-1 text-xl leading-none text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                ×
              </button>
            </div>
            <form onSubmit={addCustomCard} className="space-y-3">
              <div>
                <label htmlFor="custom-question" className="mb-1 block text-sm font-semibold text-slate-700">{t('custom.question')}</label>
                <input
                  id="custom-question"
                  type="text"
                  value={customQuestion}
                  onChange={(event) => setCustomQuestion(event.target.value)}
                  maxLength={160}
                  placeholder={t('custom.questionPlaceholder')}
                  required
                  disabled={!storageReady}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100 disabled:opacity-60"
                />
              </div>
              <div>
                <label htmlFor="custom-description" className="mb-1 block text-sm font-semibold text-slate-700">{t('custom.description')}</label>
                <input
                  id="custom-description"
                  type="text"
                  value={customDescription}
                  onChange={(event) => setCustomDescription(event.target.value)}
                  maxLength={300}
                  placeholder={t('custom.descriptionPlaceholder')}
                  disabled={!storageReady}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100 disabled:opacity-60"
                />
              </div>
              <button
                type="submit"
                disabled={!storageReady || !customQuestion.trim()}
                className="w-full rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-45"
              >
                {t('custom.add')}
              </button>
            </form>
            {storageError && <p role="alert" className="mt-3 text-sm text-red-700">{t(storageError)}</p>}
            {customCards.length > 0 && (
              <div className="mt-5">
                <h4 className="mb-2 text-sm font-bold text-slate-700">{t('custom.registered', { count: customCards.length })}</h4>
                <ul className="divide-y divide-violet-100 rounded-xl border border-violet-100">
                  {customCards.map((card) => (
                    <li key={card.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                      <span className="min-w-0 break-words text-sm text-slate-700">{card.question}</span>
                      <button
                        type="button"
                        onClick={() => removeCustomCard(card.id)}
                        className="shrink-0 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-700"
                        aria-label={`${t('custom.delete')}: ${card.question}`}
                      >
                        {t('custom.delete')}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </dialog>
        <dialog
          ref={topicListDialogRef}
          aria-labelledby="topic-list-title"
          onClick={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < bounds.left
              || event.clientX > bounds.right
              || event.clientY < bounds.top
              || event.clientY > bounds.bottom
            ) {
              setIsTopicListModalOpen(false);
            }
          }}
          onClose={() => setIsTopicListModalOpen(false)}
          className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-950/60"
        >
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h3 id="topic-list-title" className="text-lg font-bold text-slate-900">{t('topics.title')}</h3>
                <p className="mt-1 text-sm text-slate-500">{t('topics.description', { count: availableCards.length })}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsTopicListModalOpen(false)}
                aria-label={t('common.close')}
                className="rounded-lg px-2 py-1 text-xl leading-none text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                ×
              </button>
            </div>
            {availableCards.length === 0 ? (
              <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">{t('topics.empty')}</p>
            ) : (
              <ul className="max-h-[65vh] divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200">
                {availableCards.map((card) => {
                  const genre = availableGenres.find((option) => option.id === card.genreId);
                  const localizedCard = getLocalizedOfflineCard(card, language);
                  return (
                    <li key={card.id} className="px-4 py-3">
                      <span
                        className="inline-block rounded-full px-2 py-0.5 text-xs font-bold text-white"
                        style={{ backgroundColor: genre?.color ?? '#64748b' }}
                      >
                        {genre ? getGenreLabel(language, genre.id, genre.name) : t('genre.fallback')}
                      </span>
                      <p className="mt-2 font-semibold text-slate-800">{localizedCard.question}</p>
                      {localizedCard.description && <p className="mt-1 text-sm text-slate-500">{localizedCard.description}</p>}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </dialog>
        </div>
      ) : isFinished ? (
        <div className="px-6 py-16 text-center sm:px-8">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-3xl text-emerald-700" aria-hidden="true">✓</span>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">{t('game.finishedLabel')}</p>
          <h3 className="mt-2 text-2xl font-extrabold text-slate-900">{t('game.finishedTitle')}</h3>
          <p className="mt-2 text-sm text-slate-500">{t('game.cardsPlayed', { count: deck.length })}</p>
          <div className="mx-auto mt-6 max-w-xl text-left">
            <h4 className="mb-2 font-bold text-slate-800">{t('game.playedTopics')}</h4>
            <ol className="max-h-80 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200 bg-white">
              {deck.map((card, index) => {
                const genre = availableGenres.find((option) => option.id === card.genreId);
                const localizedCard = getLocalizedOfflineCard(card, language);
                return (
                  <li key={card.id} className="flex items-start gap-3 px-4 py-3">
                    <span className="pt-0.5 text-xs font-bold text-slate-400">{index + 1}.</span>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800">{localizedCard.question}</p>
                      <span className="mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-bold text-white" style={{ backgroundColor: genre?.color ?? '#64748b' }}>
                        {genre ? getGenreLabel(language, genre.id, genre.name) : t('genre.fallback')}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <button type="button" onClick={returnToSettings} className="mt-7 rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-700">
            {t('game.backToSettings')}
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl px-5 py-8 sm:px-10 sm:py-12">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={returnToSettings} className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800">
              <span aria-hidden="true" className="icon-arrow-left" />
              {t('game.backToSettings')}
            </button>
            <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
              {t('game.progress', { current: currentIndex + 1, total: deck.length })}
            </span>
          </div>

          <div className="mb-5 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label={t('game.progressLabel')} aria-valuenow={currentIndex + 1} aria-valuemin={0} aria-valuemax={deck.length}>
            <div className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 transition-all" style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }} />
          </div>

          <article key={currentIndex} className="animate-card-flip relative flex min-h-64 flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-white px-6 pb-10 pt-16 text-center shadow-[0_20px_60px_-25px_rgba(54,44,90,0.28)] sm:px-12 sm:py-14">
            <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-violet-500 via-fuchsia-400 to-amber-300" />
            <span className="absolute left-5 top-5 rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
              {currentCard && getGenreLabel(
                language,
                currentCard.genreId,
                availableGenres.find((genre) => genre.id === currentCard.genreId)?.name ?? t('genre.fallback'),
              )}
            </span>
            <h3 className="text-2xl font-extrabold leading-relaxed text-slate-900 sm:text-3xl">{displayedCard?.question}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-500">{displayedCard?.description}</p>
          </article>

          <div className="mt-7 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
              disabled={currentIndex === 0}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-35"
            >
              {t('game.back')}
            </button>
            <button
              type="button"
              onClick={() => setCurrentIndex((index) => index + 1)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-300 transition hover:bg-violet-700"
            >
              {currentIndex === deck.length - 1 ? t('game.end') : (
                <>
                  {t('game.next')}
                  <span aria-hidden="true" className="icon-arrow-right shrink-0" />
                </>
              )}
            </button>
          </div>
          {timeLimitSeconds === null ? (
            <p className="mt-4 text-center text-xs text-slate-400">{t('game.reflect')}</p>
          ) : (
            <div className="mt-4" aria-label={t('game.timeRemainingLabel')}>
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>{t('game.timeRemainingLabel')}</span>
                <span>{formatTime(Math.ceil((remainingTimeMs ?? timeLimitSeconds * 1000) / 1000))}</span>
              </div>
              <div
                className="h-2 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label={t('game.timeRemainingLabel')}
                aria-valuemin={0}
                aria-valuemax={timeLimitSeconds}
                aria-valuenow={Math.ceil((remainingTimeMs ?? timeLimitSeconds * 1000) / 1000)}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 transition-[width] duration-200"
                  style={{ width: `${Math.max(0, Math.min(100, (remainingTimeMs ?? timeLimitSeconds * 1000) / (timeLimitSeconds * 1000) * 100))}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
