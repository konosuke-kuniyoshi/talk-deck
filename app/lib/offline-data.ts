export type LocalGenre = {
  id: string;
  name: string;
  color: string;
  icon: string;
};

export type LocalCard = {
  id: string;
  genreId: string;
  question: string;
  description: string;
};

export const OFFLINE_GENRES: LocalGenre[] = [
  { id: 'love', name: '恋愛', color: '#db2777', icon: '💗' },
  { id: 'work', name: '仕事', color: '#2563eb', icon: '💼' },
  { id: 'hobby', name: '趣味', color: '#059669', icon: '🎨' },
  { id: 'past', name: '過去', color: '#d97706', icon: '🕰️' },
  { id: 'future', name: '未来', color: '#7c3aed', icon: '🚀' },
  { id: 'what-if', name: 'もしも', color: '#000', icon: '✨' },
  { id: 'ultimate-choice', name: '究極の2択', color: '#ea580c', icon: '⚖️' },
];

export const OFFLINE_CARDS: LocalCard[] = [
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
  { id: 'ultimate-choice-1', genreId: 'ultimate-choice', question: '無人島なら、音楽と本、どちらを持っていく？', description: 'どちらを選んでも、理由を教えてください' },
  { id: 'ultimate-choice-2', genreId: 'ultimate-choice', question: '朝型と夜型、どちらになりたい？', description: 'その生活が合う理由は？' },
  { id: 'ultimate-choice-3', genreId: 'ultimate-choice', question: 'お金持ちになるか、時間に余裕がある人になるか？', description: 'どちらを選ぶ人生が好きですか？' },
  { id: 'ultimate-choice-4', genreId: 'ultimate-choice', question: '都会暮らしと田舎暮らし、どちらが好き？', description: 'どんな一日を想像しましたか？' },
  { id: 'ultimate-choice-5', genreId: 'ultimate-choice', question: '過去に戻れるなら、未来が見えるならどちら？', description: 'どちらを選ぶと後悔しなさそうですか？' },
  { id: 'ultimate-choice-6', genreId: 'ultimate-choice', question: '料理を作るのと片付けをするの、どちらを選ぶ？', description: 'ずっと続けるならどちらですか？' },
  { id: 'ultimate-choice-7', genreId: 'ultimate-choice', question: 'ずっと夏とずっと冬、どちらに住む？', description: '気候以外のメリットも考えてみてください' },
  { id: 'ultimate-choice-8', genreId: 'ultimate-choice', question: '世界一周旅行か、憧れの家を持つか？', description: 'どちらに長く幸せを感じそうですか？' },
  { id: 'ultimate-choice-9', genreId: 'ultimate-choice', question: 'よく知られた人になるか、多くの友達ができるか？', description: '人生で何がいちばん大切ですか？' },
  { id: 'ultimate-choice-10', genreId: 'ultimate-choice', question: '一つだけ才能を極めるか、多くの趣味を楽しむか？', description: 'どんな人生がいちばんワクワクしますか？' },
];

export const OFFLINE_CARD_COUNTS: number[] = [5, 10, 20, 30];
export const OFFLINE_CUSTOM_CARDS_STORAGE_KEY = 'talk-thema-card-custom-cards';
export const LEGACY_OFFLINE_CUSTOM_CARDS_STORAGE_KEY = 'talk-deck-custom-cards';
