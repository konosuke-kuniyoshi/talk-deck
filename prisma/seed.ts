import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('データ投入を開始します...');

  // ジャンルの作成
  const genres = await Promise.all([
    prisma.genre.upsert({
      where: { name: '恋愛' },
      update: {},
      create: {
        name: '恋愛',
        description: '恋愛や好きな人についての話題',
        color: '#EC4899'
      }
    }),
    prisma.genre.upsert({
      where: { name: '仕事' },
      update: {},
      create: {
        name: '仕事',
        description: '仕事やキャリアについての話題',
        color: '#3B82F6'
      }
    }),
    prisma.genre.upsert({
      where: { name: '趣味' },
      update: {},
      create: {
        name: '趣味',
        description: '趣味や好きなことについての話題',
        color: '#10B981'
      }
    }),
    prisma.genre.upsert({
      where: { name: '過去' },
      update: {},
      create: {
        name: '過去',
        description: '思い出や過去の経験についての話題',
        color: '#F59E0B'
      }
    }),
    prisma.genre.upsert({
      where: { name: '未来' },
      update: {},
      create: {
        name: '未来',
        description: '将来の夢や目標についての話題',
        color: '#8B5CF6'
      }
    }),
    prisma.genre.upsert({
      where: { name: 'もしも' },
      update: {},
      create: {
        name: 'もしも',
        description: '仮定の質問や想像の話題',
        color: '#EF4444'
      }
    }),
    prisma.genre.upsert({
      where: { name: '究極の2択' },
      update: {},
      create: {
        name: '究極の2択',
        description: '究極の選択を決める2択クイズ',
        color: '#EA580C'
      }
    })
  ]);

  console.log(`ジャンルを ${genres.length} 件作成しました`);

  // カードの作成
  const cards = [
    // 恋愛
    { genreId: genres[0].id, question: '初恋はいつでしたか？', description: 'その時の気持ちを教えてください' },
    { genreId: genres[0].id, question: '理想のデートプランは？', description: 'どんなデートをしてみたいですか' },
    { genreId: genres[0].id, question: '告白された/した経験は？', description: '印象に残っているエピソードを教えてください' },
    { genreId: genres[0].id, question: '恋人に求める条件TOP3は？', description: '何を重視しますか' },
    { genreId: genres[0].id, question: '遠距離恋愛はアリ？ナシ？', description: 'その理由も教えてください' },

    // 仕事
    { genreId: genres[1].id, question: '仕事で一番大変だったことは？', description: 'どう乗り越えましたか' },
    { genreId: genres[1].id, question: 'リモートワークと出社、どっち派？', description: 'それぞれのメリット・デメリットは' },
    { genreId: genres[1].id, question: '尊敬する上司や先輩はいますか？', description: 'どんなところを尊敬していますか' },
    { genreId: genres[1].id, question: '転職を考えたことはありますか？', description: 'その理由を教えてください' },

    // 趣味
    { genreId: genres[2].id, question: '今年挑戦したいことは？', description: '新しい趣味や目標はありますか' },
    { genreId: genres[2].id, question: 'インドア派？アウトドア派？', description: 'どんな遊びが好きですか' },

    // 過去
    { genreId: genres[3].id, question: '子供の頃の夢は？', description: '何になりたかったですか' },
    { genreId: genres[3].id, question: '学生時代の思い出を教えてください', description: '一番印象に残っていることは' },
    { genreId: genres[3].id, question: '初めてのアルバイトは？', description: 'どんな経験をしましたか' },
    { genreId: genres[3].id, question: '昔と今で変わったことは？', description: '性格や考え方の変化はありますか' },

    // 未来
    { genreId: genres[4].id, question: '5年後の自分を想像してください', description: 'どんな生活をしていたいですか' },
    { genreId: genres[4].id, question: 'いつか行きたい場所は？', description: '旅行先の夢を教えてください' },
    { genreId: genres[4].id, question: '将来住みたい場所は？', description: '都会？田舎？海外？' },
    { genreId: genres[4].id, question: '老後の夢はありますか？', description: 'どんな人生を送りたいですか' },
    { genreId: genres[4].id, question: '人生でやり遂げたいことは？', description: 'バケットリストを教えてください' },

    // もしも
    { genreId: genres[5].id, question: 'もし宝くじで1億円当たったら？', description: '何に使いますか' },
    { genreId: genres[5].id, question: 'もし1日だけ誰かと入れ替われるなら？', description: '誰になってみたいですか' },
    { genreId: genres[5].id, question: 'もし透明人間になれたら？', description: '何をしてみたいですか' },
    { genreId: genres[5].id, question: 'もし無人島に1つだけ持っていけるなら？', description: '何を選びますか' },
    { genreId: genres[5].id, question: '人生最後の晩ごはんに選ぶなら、何を食べたい？', description: 'その一食に欠かせないものは？' },

    // 日常の話題
    { genreId: genres[2].id, question: '最近ちょっとうれしかったことや、買ってよかったものは？', description: '小さなことでも聞かせてください' },
    { genreId: genres[2].id, question: '最近ハマっている食べ物やコンビニスイーツは？', description: 'おすすめがあれば教えてください' },
    { genreId: genres[2].id, question: '最近観てよかった映画・ドラマ・動画は？', description: '人にすすめたいポイントは？' },
    { genreId: genres[2].id, question: '地元のちょっとした自慢、または休日の過ごし方を教えてください', description: '地元の人ならではのおすすめもぜひ' },
    { genreId: genres[2].id, question: 'スマホのバッテリー残量、何％くらいから気になりだす？', description: '充電器を持ち歩く派ですか？' },

    // 友達や飲み会で盛り上がる話題
    { genreId: genres[3].id, question: '子どものころに勘違いしていたことは？サンタを何歳まで信じていた？', description: '今思うと笑える思い違いを聞かせてください' },
    { genreId: genres[3].id, question: '人にはなかなか気づかれない、地味なこだわりは？', description: '自分だけのルールや習慣はありますか？' },
    { genreId: genres[3].id, question: '今まで食べた中で一番変だったものは？笑える失敗談もあれば教えてください', description: '今だから笑えるエピソードを聞かせてください' },

    // 職場やチームの話題
    { genreId: genres[1].id, question: '仕事をしていてうれしかったことは？', description: 'どんな出来事が印象に残っていますか？' },
    { genreId: genres[1].id, question: '仕事をするときに心がけていることは？', description: 'そうしている理由も教えてください' },
    { genreId: genres[1].id, question: 'この職場やチームに来て、驚いたことは？', description: 'よい意味でも意外だったことでも大丈夫です' },

    // 究極の2択
    { genreId: genres[6].id, question: '旅に行くなら、雪国の温泉街でのんびりする？それとも南の島で朝から海遊び？', description: 'その旅で一番楽しみにしたいことは？' },
    { genreId: genres[6].id, question: '一生食べ続けるなら、お米？それともパン？', description: '主食に欠かせないものは？' },
    { genreId: genres[6].id, question: '旅行は分刻みで計画して満喫する？それとも現地で気になった場所へ寄り道？', description: '過去の旅の思い出も教えてください' },
    { genreId: genres[6].id, question: '旅先で一日延長するなら、人気の観光地をもう一つ回る？それとも地元の人しか知らない場所を探す？', description: 'どんな場所を見つけたい？' },
    { genreId: genres[6].id, question: '初デートは相手が考えたサプライズ？それとも二人で相談して決めたプラン？', description: 'デートで大事にしたいことは？' },
    { genreId: genres[6].id, question: '住むなら、幽霊が出る家？それともゴキブリが出る家？', description: 'どちらならまだ耐えられそう？' },
    { genreId: genres[6].id, question: '意見がぶつかったらその場ですぐ話す？それとも一晩おいて落ち着いて話す？', description: 'そうしたい理由や経験はある？' },
    { genreId: genres[6].id, question: '大切な人には気持ちを言葉で伝える？それとも行動で伝える？', description: '言われてうれしかった言葉や行動は？' },
    { genreId: genres[6].id, question: '初対面で強く惹かれるけど趣味は合わない人？それとも話すほど気が合う人？', description: '惹かれるきっかけは何だと思う？' },
    { genreId: genres[6].id, question: '友達と同じ人を好きになったら、先に気持ちを打ち明ける？それとも友達の恋を応援する？', description: '友情と恋愛、どう向き合いたい？' },
    { genreId: genres[6].id, question: '親友には耳が痛くても本音を言ってほしい？それともまず気持ちに寄り添ってほしい？', description: '自分ならどちらの友達でいたい？' },
    { genreId: genres[6].id, question: '何でも話せる親友が一人いる？それとも気軽に誘える友達がたくさんいる？', description: '友達との理想の距離感は？' },
    { genreId: genres[6].id, question: '仕事は週4日で一日長め？それとも週5日で毎日早めに終わる？', description: '空いた時間をどう使いたい？' },
    { genreId: genres[6].id, question: '好きな仕事だけど予定は不規則？それとも安定した時間で働けるけど仕事は淡々？', description: '働くうえで譲れない条件は？' },
    { genreId: genres[6].id, question: '一年分の予算で夢の旅行を一度する？それとも毎日の暮らしを少しずつ快適にする？', description: '思い出と日々の便利さ、どちらを選ぶ？' },
    { genreId: genres[6].id, question: '年に一度、1か月まるごと休む？それとも毎月、三連休を一度ずつ増やす？', description: '理想の休みの過ごし方は？' },
    { genreId: genres[6].id, question: '毎日食べるなら、お寿司？それとも焼肉？', description: '飽きずに続けられる理由も教えてください' },
    { genreId: genres[6].id, question: 'タイムスリップするなら、過去？それとも未来？', description: '行ってみたい時代や見てみたいものは？' },
    { genreId: genres[6].id, question: 'きのこ派？それともたけのこ派？', description: '好きなところも教えてください' },
    { genreId: genres[6].id, question: '一生飲めないとしたら、炭酸飲料？それともコーヒー？', description: 'なくなると困るのはどっち？' }
  ];

  await prisma.card.deleteMany({
    where: {
      OR: [
        { genreId: genres[1].id, question: '今の仕事の好きなところは？' },
        { genreId: genres[2].id, question: '最近ハマっていることは？' },
        { genreId: genres[2].id, question: '休日の過ごし方を教えてください' },
        { genreId: genres[2].id, question: '好きな映画やドラマは？' },
        { genreId: genres[3].id, question: '人生で一番恥ずかしかった出来事は？' },
        { genreId: genres[5].id, question: 'もしタイムマシンがあったら？' },
        { genreId: genres[6].id, question: '大好きな定番メニューを毎回食べる？それとも初めての料理を毎日試す？' },
        { genreId: genres[6].id, question: '何時間でも話せる人と一緒にいたい？それとも無言でも気まずくない人？' },
        { genreId: genres[6].id, question: '世界中の好きな店を巡る旅？それとも行き慣れた場所で大切な人と過ごす休日？' },
        { genreId: genres[6].id, question: '過去の一日を今の自分でもう一度過ごす？それとも未来の自分の一日を先に見る？' },
        { genreId: genres[6].id, question: '人の少ない山で満天の星を見る？それとも静かな海辺で朝日を見る？' },
        { genreId: genres[6].id, question: '得意なことで広く知られる？それとも身近な人たちから深く信頼される？' },
      ],
    },
  });

  await prisma.card.deleteMany({
    where: {
      genreId: genres[6].id,
      question: {
        in: [
          'くしゃみをするたび紙吹雪が舞う or 登場するたびにファンファーレが鳴る？',
          '自分専属の実況アナウンサーがつく or いつも頭の上に今の気分が字幕で出る？',
          '動物と話せるけど天気の話しかできない or 植物と話せるけど愚痴しか聞けない？',
          'どこへでも飛べるけど地上1メートルまで or 行ったことのある場所へ1日1回だけ瞬間移動？',
          'どんな料理も作れるけど一品だけ or どんな料理も食べるたびに最高においしく感じる？',
          '一生パリパリした食べ物だけ or ふわふわした食べ物だけ？',
          '笑うたびに自分のテーマ曲が流れる or 何かするたびに効果音がつく？',
          '行列で待つたびにお小遣いがもらえる or 人生の行列待ち時間が全部なくなる？',
          '家電がスポーツ実況みたいに動作を解説する or 家のドアが開くたび違う景色が見える？',
          '何でも10分で着くけど必ず徒歩 or どこへでも瞬間移動できるけど1日1回だけ？',
          '退屈な作業が全部ミニゲームになる or 面倒な用事を一日一つだけ誰かが代わってくれる？',
          '毎日の出来事を一つも忘れない or 毎日ひとつだけ最高の思い出として残せる？',
          '服はいつも最高に似合うけど毎日同じコーデ or 毎日好きな服だけどサイズが少し合わない？',
          '毎年、子どもの頃の一日をやり直せる or 未来の自分と一日だけ過ごせる？',
          '自分の家に小さな秘密の部屋ができる or 近所に自分専用の秘密基地ができる？',
          '週休3日だけど長期休暇なし or 週休2日だけど年に一度一か月休める？',
          'どんな言語も読めるけど手書き限定 or 動物の言葉がわかるけど返事は絵文字だけ？',
          '家の中がいつも焼きたてパンの香り or どこにいても波の音が聞こえる？',
          'どんな楽器も一日で弾ける or どんなダンスも一日で踊れる？',
          '完璧な休日を毎月一度くり返せる or 毎日が予想外に楽しい新しい一日になる？',
        ],
      },
    },
  });

  for (const card of cards) {
    const existingCard = await prisma.card.findFirst({
      where: {
        genreId: card.genreId,
        question: card.question,
      },
    });
    if (!existingCard) {
      await prisma.card.create({
        data: card
      });
    }
  }

  console.log(`カードを ${cards.length} 件作成しました`);
  console.log('データ投入が完了しました！✨');
}

main()
  .catch((e) => {
    console.error('エラーが発生しました:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
