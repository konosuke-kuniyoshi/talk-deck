'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import GameSetup from './components/GameSetup';
import OfflineMode from './components/OfflineMode';

type Tab = 'online' | 'offline';

export default function Home() {
  const [tab, setTab] = useState<Tab>('offline');
  const offlineOnly = process.env.NEXT_PUBLIC_OFFLINE_ONLY === 'true';

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#f4f0ff,_#f8fafc_55%)] px-4 py-8 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-violet-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            TALK DECK
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">会話が弾む、トークテーマカード</h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">カードをきっかけに、いつもの会話をもっと楽しく。</p>
        </header>

        {!offlineOnly && (
          <nav aria-label="プレイモード" className="mx-auto mb-6 grid max-w-md grid-cols-2 rounded-2xl border border-slate-200 bg-white/80 p-1.5 shadow-sm">
            <button
              type="button"
              aria-pressed={tab === 'offline'}
              onClick={() => setTab('offline')}
              className={`rounded-xl px-4 py-3 text-sm font-bold transition ${tab === 'offline' ? 'bg-violet-600 text-white shadow-md shadow-violet-200' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              🏠 オフライン
            </button>
            <button
              type="button"
              aria-pressed={tab === 'online'}
              onClick={() => setTab('online')}
              className={`rounded-xl px-4 py-3 text-sm font-bold transition ${tab === 'online' ? 'bg-violet-600 text-white shadow-md shadow-violet-200' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              🌐 オンライン
            </button>
          </nav>
        )}

        {offlineOnly || tab === 'offline' ? <OfflineMode /> : <OnlineMode />}
        <footer className="mt-8 pb-4 text-center text-xs text-slate-400">TALK DECK · みんなの会話を、もっと自由に。</footer>
      </div>
    </main>
  );
}

function OnlineMode() {
  const router = useRouter();

  return (
    <section className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-xl shadow-slate-200/50 sm:p-8">
      <div role="status" className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
        オンラインモードは現在ご利用いただけません。オフラインモードをご利用ください。
      </div>
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600">Connect & play</p>
        <h2 className="mt-1 text-2xl font-extrabold text-slate-900">オンラインで遊ぶ</h2>
        <p className="mt-2 text-sm text-slate-500">ルームを作って、離れた友達と一緒にプレイ。</p>
      </div>
      <GameSetup
        onComplete={async (data) => {
          const newRoomId = uuidv4();
          const initialPlayers = Array(data.requiredCount).fill('');
          initialPlayers[0] = data.ownerName;
          await fetch('/api/room', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              roomId: newRoomId,
              players: initialPlayers,
              requiredCount: data.requiredCount,
              selectedGenres: data.selectedGenres,
              cardCount: data.cardCount,
              ownerName: data.ownerName,
            }),
          });
          router.push(`/room/${newRoomId}`);
        }}
      />
    </section>
  );
}
