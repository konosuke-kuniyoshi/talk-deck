'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

type LocalGenre = {
  id: string;
  name: string;
  color: string;
};

type LocalCard = {
  id: string;
  genreId: string;
  question: string;
  description: string;
};

const genres: LocalGenre[] = [
  { id: 'love', name: '恋愛', color: '#db2777' },
  { id: 'work', name: '仕事', color: '#2563eb' },
  { id: 'hobby', name: '趣味', color: '#059669' },
  { id: 'past', name: '過去', color: '#d97706' },
  { id: 'future', name: '未来', color: '#7c3aed' },
  { id: 'what-if', name: 'もしも', color: '#dc2626' },
];

const cards: LocalCard[] = [
  { id: 'love-1', genreId: 'love', question: '初恋はいつでしたか？', description: 'その時の気持ちを教えてください' },
  { id: 'love-2', genreId: 'love', question: '理想のデートプランは？', description: 'どんなデートをしてみたいですか' },
  { id: 'love-3', genreId: 'love', question: '告白された・した経験は？', description: '印象に残っているエピソードを教えてください' },
  { id: 'love-4', genreId: 'love', question: '恋人に求める条件TOP3は？', description: '何を重視しますか？' },
  { id: 'love-5', genreId: 'love', question: '遠距離恋愛はアリ？ナシ？', description: 'その理由も教えてください' },
  { id: 'work-1', genreId: 'work', question: '今の仕事の好きなところは？', description: 'やりがいを感じる瞬間は？' },
  { id: 'work-2', genreId: 'work', question: '仕事で一番大変だったことは？', description: 'どう乗り越えましたか？' },
  { id: 'work-3', genreId: 'work', question: 'リモートワークと出社、どっち派？', description: 'それぞれの良さを教えてください' },
  { id: 'work-4', genreId: 'work', question: '尊敬する上司や先輩はいますか？', description: 'どんなところを尊敬していますか？' },
  { id: 'work-5', genreId: 'work', question: '転職を考えたことはありますか？', description: 'その理由を教えてください' },
  { id: 'hobby-1', genreId: 'hobby', question: '最近ハマっていることは？', description: 'どんなところが面白いですか？' },
  { id: 'hobby-2', genreId: 'hobby', question: '休日の過ごし方を教えてください', description: '理想の休日は？' },
  { id: 'hobby-3', genreId: 'hobby', question: '今年挑戦したいことは？', description: '新しい趣味や目標はありますか？' },
  { id: 'hobby-4', genreId: 'hobby', question: '好きな映画やドラマは？', description: 'おすすめを教えてください' },
  { id: 'hobby-5', genreId: 'hobby', question: 'インドア派？アウトドア派？', description: 'どんな遊びが好きですか？' },
  { id: 'past-1', genreId: 'past', question: '子供の頃の夢は？', description: '何になりたかったですか？' },
  { id: 'past-2', genreId: 'past', question: '学生時代の思い出を教えてください', description: '一番印象に残っていることは？' },
  { id: 'past-3', genreId: 'past', question: '人生で一番恥ずかしかった出来事は？', description: '今は笑い話になっていますか？' },
  { id: 'past-4', genreId: 'past', question: '初めてのアルバイトは？', description: 'どんな経験をしましたか？' },
  { id: 'past-5', genreId: 'past', question: '昔と今で変わったことは？', description: '性格や考え方の変化はありますか？' },
  { id: 'future-1', genreId: 'future', question: '5年後の自分を想像してください', description: 'どんな生活をしていたいですか？' },
  { id: 'future-2', genreId: 'future', question: 'いつか行きたい場所は？', description: '旅行先の夢を教えてください' },
  { id: 'future-3', genreId: 'future', question: '将来住みたい場所は？', description: '都会？田舎？海外？' },
  { id: 'future-4', genreId: 'future', question: '老後の夢はありますか？', description: 'どんな人生を送りたいですか？' },
  { id: 'future-5', genreId: 'future', question: '人生でやり遂げたいことは？', description: 'バケットリストを教えてください' },
  { id: 'future-6', genreId: 'future', question: '次に旅行するならどこへ行きたい？', description: 'そこで何をしてみたいですか？' },
  { id: 'future-7', genreId: 'future', question: '将来住んでみたい場所は？', description: 'そこでどんな暮らしをしたいですか？' },
  { id: 'future-8', genreId: 'future', question: 'これから身につけたいことは？', description: '学んでみたい理由も教えてください' },
  { id: 'future-9', genreId: 'future', question: 'これから実現したい小さな目標は？', description: 'まず何から始められそうですか？' },
  { id: 'future-10', genreId: 'future', question: 'いつか参加してみたいイベントは？', description: '誰と行ってみたいですか？' },
  { id: 'what-if-1', genreId: 'what-if', question: 'もし宝くじで1億円当たったら？', description: '何に使いますか？' },
  { id: 'what-if-2', genreId: 'what-if', question: 'もし1日だけ誰かと入れ替われるなら？', description: '誰になってみたいですか？' },
  { id: 'what-if-3', genreId: 'what-if', question: 'もし透明人間になれたら？', description: '何をしてみたいですか？' },
  { id: 'what-if-4', genreId: 'what-if', question: 'もし無人島に1つだけ持っていけるなら？', description: '何を選びますか？' },
  { id: 'what-if-5', genreId: 'what-if', question: 'もしタイムマシンがあったら？', description: '過去と未来、どちらに行きますか？' },
  { id: 'what-if-6', genreId: 'what-if', question: '自由に1か月過ごせるなら何をする？', description: '仕事や予定を気にせず考えてみてください' },
  { id: 'what-if-7', genreId: 'what-if', question: 'どこにでも瞬間移動できるならどこへ行く？', description: 'そこで何をしたいですか？' },
  { id: 'what-if-8', genreId: 'what-if', question: '動物と話せたら、どの動物に何を聞く？', description: '気になる理由も教えてください' },
  { id: 'what-if-9', genreId: 'what-if', question: '特別な才能を一つ得られるなら何を選ぶ？', description: 'その才能でやってみたいことは？' },
  { id: 'what-if-10', genreId: 'what-if', question: '今日から新しいルールを一つ作るなら？', description: 'どんなルールがあったら楽しそうですか？' },
  { id: 'love-6', genreId: 'love', question: 'どんな愛情表現をされるとうれしい？', description: '言葉や行動など、思い浮かぶものを教えてください' },
  { id: 'love-7', genreId: 'love', question: '好きな人と一緒に行ってみたい場所は？', description: '場所でもデートのアイデアでも大丈夫です' },
  { id: 'love-8', genreId: 'love', question: '恋愛で意見が違ったとき、どう向き合いたい？', description: '話し合うときに大切にしたいことは？' },
  { id: 'love-9', genreId: 'love', question: '相手のどんな一面に惹かれますか？', description: '外見でも内面でも、印象に残るところを教えてください' },
  { id: 'love-10', genreId: 'love', question: '恋愛で大切にしたい時間の過ごし方は？', description: '一緒の時間と一人の時間、どちらも聞かせてください' },
  { id: 'work-6', genreId: 'work', question: '働くうえで一番大切にしたいことは？', description: 'そう思う理由も教えてください' },
  { id: 'work-7', genreId: 'work', question: '仕事でこれから身につけたいスキルは？', description: 'どんな場面で活かしたいですか？' },
  { id: 'work-8', genreId: 'work', question: 'どんなときに仕事で成長したと感じる？', description: '最近の経験を振り返ってみてください' },
  { id: 'work-9', genreId: 'work', question: '理想の働き方はどんなスタイル？', description: '場所や時間、チームの雰囲気など' },
  { id: 'work-10', genreId: 'work', question: '一緒に働きたいと思うのはどんな人？', description: 'その人のどんなところに惹かれますか？' },
  { id: 'hobby-6', genreId: 'hobby', question: '時間を忘れて夢中になれることは？', description: 'どんなところが楽しいですか？' },
  { id: 'hobby-7', genreId: 'hobby', question: '人におすすめしたい趣味や作品は？', description: 'おすすめポイントを教えてください' },
  { id: 'hobby-8', genreId: 'hobby', question: 'これから始めてみたい趣味は？', description: '始めるならいつ、何から？' },
  { id: 'hobby-9', genreId: 'hobby', question: '最近よく聴いている曲やアーティストは？', description: 'どんなときに聴きたくなりますか？' },
  { id: 'hobby-10', genreId: 'hobby', question: '楽器を始めるなら何に挑戦したい？', description: '弾いてみたい曲はありますか？' },
  { id: 'past-6', genreId: 'past', question: 'これまで訪れた場所で印象に残っているのは？', description: 'そこでの思い出を教えてください' },
  { id: 'past-7', genreId: 'past', question: '昔好きだった遊びや夢中だったことは？', description: '今も好きなところはありますか？' },
  { id: 'past-8', genreId: 'past', question: 'これまで頑張って乗り越えたことは？', description: '乗り越える助けになったものは？' },
  { id: 'past-9', genreId: 'past', question: '今の自分に影響を与えた人や出来事は？', description: 'どんな影響がありましたか？' },
  { id: 'past-10', genreId: 'past', question: '過去の自分に一言伝えるなら？', description: 'いつ頃の自分に伝えたいですか？' },
];

const cardCounts = [5, 10, 20, 30];

export default function OfflineMode() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>(genres.map((genre) => genre.id));
  const [cardCount, setCardCount] = useState(5);
  const [deck, setDeck] = useState<LocalCard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [customCards, setCustomCards] = useState<LocalCard[]>([]);
  const [customQuestion, setCustomQuestion] = useState('');
  const [customDescription, setCustomDescription] = useState('');
  const [isCustomCardModalOpen, setIsCustomCardModalOpen] = useState(false);
  const customCardDialogRef = useRef<HTMLDialogElement>(null);
  const [isTopicListModalOpen, setIsTopicListModalOpen] = useState(false);
  const topicListDialogRef = useRef<HTMLDialogElement>(null);
  const [storageReady, setStorageReady] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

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
      const savedCards = window.localStorage.getItem('talk-deck-custom-cards');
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
      }
    } catch (error) {
      console.error('Failed to load custom cards:', error);
      setStorageError('保存済みのオリジナルカードを読み込めませんでした。ブラウザーの保存領域を確認してください。');
    } finally {
      setStorageReady(true);
    }
  }, []);

  const saveCustomCards = (nextCards: LocalCard[]) => {
    try {
      window.localStorage.setItem('talk-deck-custom-cards', JSON.stringify(nextCards));
      setCustomCards(nextCards);
      setStorageError(null);
      return true;
    } catch (error) {
      console.error('Failed to save custom cards:', error);
      setStorageError('オリジナルカードを保存できませんでした。ブラウザーの保存領域を確認してください。');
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
    ? [...genres, { id: 'original', name: 'オリジナル', color: '#7c3aed' }]
    : genres;
  const allCards = useMemo(() => [...cards, ...customCards], [customCards]);

  const availableCards = useMemo(
    () => allCards.filter((card) => selectedGenres.includes(card.genreId)),
    [allCards, selectedGenres],
  );
  const effectiveCardCount = cardCounts.includes(cardCount) && cardCount <= availableCards.length
    ? cardCount
    : [...cardCounts].reverse().find((count) => count <= availableCards.length) ?? 0;
  const isPlaying = deck.length > 0;
  const isFinished = isPlaying && currentIndex >= deck.length;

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
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-200">No connection needed</p>
          <h2 className="mt-1 text-2xl font-extrabold">ひとりで遊ぶ</h2>
          <p className="mt-1 text-sm text-violet-100">山札からランダムにカードを引いて、自分のペースで楽しめます。</p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold">
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          1人用 · オフライン
        </div>
      </div>

      {!isPlaying ? (
        <div className="space-y-8 p-5 sm:p-8">
          <form onSubmit={startGame} className="space-y-8">
          <section aria-label="プレイスタイル" className="rounded-2xl border border-violet-100 bg-violet-50/70 p-4">
            <div>
              <p className="text-sm font-bold text-violet-950">ソロプレイ</p>
              <p className="mt-0.5 text-xs text-violet-700">選んだテーマの山札から、カードをランダムに引きます。</p>
            </div>
          </section>

          <section aria-labelledby="genres-title">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <h3 id="genres-title" className="font-bold text-slate-900">話したいテーマ</h3>
                <p className="mt-1 text-xs text-slate-500">好きなジャンルを選んでください。</p>
              </div>
              <span className="text-xs font-semibold text-slate-500">{availableCards.length}枚のカード</span>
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
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-black text-white" style={{ backgroundColor: genre.color }}>
                      {genre.name.slice(0, 1)}
                    </span>
                    <span className="flex-1 text-sm font-bold text-slate-700">{genre.name}</span>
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
              <span>オリジナルカードを追加</span>
              {customCards.length > 0 && (
                <span className="rounded-full bg-white px-2 py-0.5 text-xs">{customCards.length}枚</span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsTopicListModalOpen(true)}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
            >
              話せるテーマ一覧を見る（{availableCards.length}枚）
            </button>
          </section>

          <section aria-labelledby="count-title">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <h3 id="count-title" className="font-bold text-slate-900">カードの枚数</h3>
                <p className="mt-1 text-xs text-slate-500">1ゲームで使うカードの枚数です。</p>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {cardCounts.map((count) => {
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
                    {count}枚
                  </button>
                );
              })}
            </div>
          </section>

          <button
            type="submit"
            disabled={effectiveCardCount === 0 || availableCards.length === 0}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-4 font-bold text-white shadow-lg shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 disabled:hover:bg-slate-900"
          >
            ゲームをはじめる <span aria-hidden="true">→</span>
          </button>
          <p className="text-center text-xs text-slate-400">カードはこのページ内でシャッフルされます。オリジナルカードを含め、カードのデータは外部へ送信されません。</p>
        </form>
        <dialog
          ref={customCardDialogRef}
          aria-labelledby="custom-cards-title"
          onClose={() => setIsCustomCardModalOpen(false)}
          className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-950/60"
        >
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h3 id="custom-cards-title" className="text-lg font-bold text-slate-900">オリジナルカードを追加</h3>
                <p className="mt-1 text-sm text-slate-500">カードはこのブラウザーに保存されます。</p>
              </div>
              <button
                type="button"
                onClick={() => setIsCustomCardModalOpen(false)}
                aria-label="閉じる"
                className="rounded-lg px-2 py-1 text-xl leading-none text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                ×
              </button>
            </div>
            <form onSubmit={addCustomCard} className="space-y-3">
              <div>
                <label htmlFor="custom-question" className="mb-1 block text-sm font-semibold text-slate-700">トークテーマ</label>
                <input
                  id="custom-question"
                  type="text"
                  value={customQuestion}
                  onChange={(event) => setCustomQuestion(event.target.value)}
                  maxLength={160}
                  placeholder="例：最近うれしかったことは？"
                  required
                  disabled={!storageReady}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100 disabled:opacity-60"
                />
              </div>
              <div>
                <label htmlFor="custom-description" className="mb-1 block text-sm font-semibold text-slate-700">補足（任意）</label>
                <input
                  id="custom-description"
                  type="text"
                  value={customDescription}
                  onChange={(event) => setCustomDescription(event.target.value)}
                  maxLength={300}
                  placeholder="話を広げるヒント"
                  disabled={!storageReady}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100 disabled:opacity-60"
                />
              </div>
              <button
                type="submit"
                disabled={!storageReady || !customQuestion.trim()}
                className="w-full rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-45"
              >
                カードを追加
              </button>
            </form>
            {storageError && <p role="alert" className="mt-3 text-sm text-red-700">{storageError}</p>}
            {customCards.length > 0 && (
              <div className="mt-5">
                <h4 className="mb-2 text-sm font-bold text-slate-700">登録済み（{customCards.length}枚）</h4>
                <ul className="divide-y divide-violet-100 rounded-xl border border-violet-100">
                  {customCards.map((card) => (
                    <li key={card.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                      <span className="min-w-0 break-words text-sm text-slate-700">{card.question}</span>
                      <button
                        type="button"
                        onClick={() => removeCustomCard(card.id)}
                        className="shrink-0 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-700"
                        aria-label={`「${card.question}」を削除`}
                      >
                        削除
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
          onClose={() => setIsTopicListModalOpen(false)}
          className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-950/60"
        >
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h3 id="topic-list-title" className="text-lg font-bold text-slate-900">話せるテーマ一覧</h3>
                <p className="mt-1 text-sm text-slate-500">選択中のジャンルから引けるカードです（{availableCards.length}枚）。</p>
              </div>
              <button
                type="button"
                onClick={() => setIsTopicListModalOpen(false)}
                aria-label="閉じる"
                className="rounded-lg px-2 py-1 text-xl leading-none text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                ×
              </button>
            </div>
            {availableCards.length === 0 ? (
              <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">ジャンルを選択すると、テーマ一覧が表示されます。</p>
            ) : (
              <ul className="max-h-[65vh] divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200">
                {availableCards.map((card) => {
                  const genre = availableGenres.find((option) => option.id === card.genreId);
                  return (
                    <li key={card.id} className="px-4 py-3">
                      <span
                        className="inline-block rounded-full px-2 py-0.5 text-xs font-bold text-white"
                        style={{ backgroundColor: genre?.color ?? '#64748b' }}
                      >
                        {genre?.name ?? 'テーマ'}
                      </span>
                      <p className="mt-2 font-semibold text-slate-800">{card.question}</p>
                      {card.description && <p className="mt-1 text-sm text-slate-500">{card.description}</p>}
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
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">All done!</p>
          <h3 className="mt-2 text-2xl font-extrabold text-slate-900">おつかれさまでした！</h3>
          <p className="mt-2 text-sm text-slate-500">{deck.length}枚のカードを楽しみました。</p>
          <button type="button" onClick={returnToSettings} className="mt-7 rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-700">
            設定に戻る
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl px-5 py-8 sm:px-10 sm:py-12">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={returnToSettings} className="rounded-lg px-2 py-1 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800">
              ← 設定に戻る
            </button>
            <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
              {currentIndex + 1} / {deck.length} 枚
            </span>
          </div>

          <div className="mb-5 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label="ゲームの進行状況" aria-valuenow={currentIndex + 1} aria-valuemin={0} aria-valuemax={deck.length}>
            <div className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 transition-all" style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }} />
          </div>

          <div className="mb-5 flex items-center justify-between rounded-2xl border border-violet-100 bg-violet-50/70 px-4 py-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-violet-500">SOLO PLAY</p>
              <p className="mt-0.5 font-bold text-violet-950">あなたが引いたカード</p>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-600 shadow-sm">
              {availableGenres.find((genre) => genre.id === deck[currentIndex].genreId)?.name}
            </span>
          </div>

          <article className="relative flex min-h-64 flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-white px-6 py-10 text-center shadow-[0_20px_60px_-25px_rgba(54,44,90,0.28)] sm:px-12 sm:py-14">
            <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-violet-500 via-fuchsia-400 to-amber-300" />
            <h3 className="text-2xl font-extrabold leading-relaxed text-slate-900 sm:text-3xl">{deck[currentIndex].question}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-500">{deck[currentIndex].description}</p>
          </article>

          <div className="mt-7 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
              disabled={currentIndex === 0}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-35"
            >
              戻る
            </button>
            <button
              type="button"
              onClick={() => setCurrentIndex((index) => index + 1)}
              className="flex-1 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-300 transition hover:bg-violet-700"
            >
              {currentIndex === deck.length - 1 ? 'ゲームを終了する' : '次のカードを引く →'}
            </button>
          </div>
          <p className="mt-4 text-center text-xs text-slate-400">自分のペースで考えてみましょう</p>
        </div>
      )}
    </section>
  );
}
