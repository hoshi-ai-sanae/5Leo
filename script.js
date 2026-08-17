const questions = [
  ['みんなといるとき、どんなことが好き？', ['みんなを元気にする', '好きなことを教える', 'おもしろいことを考える', 'そっと見守る'], ['sun', 'star', 'creative', 'heart']],
  ['だれかがやってみたいことがあるとき…', ['まずやってみよう！と言う', 'ちゃんと準備してからにする', '静かに一緒に考える', '楽しくなる工夫をする'], ['sun', 'lion', 'heart', 'story']],
  ['いちばんうれしいのはどんなとき？', ['「すごいね！」とほめられた', '自分らしくできたとき', '誰かが笑顔になったとき', '夢中になれるものを見つけたとき'], ['star', 'sun', 'creative', 'lion']],
  ['もし舞台に立つなら？', ['みんなを引っぱる主役', 'きれいな歌をうたう人', '楽しい話をする人', 'みんなを支える人'], ['lion', 'heart', 'star', 'story']],
  ['あなたの「好き」に近いのは？', ['きらきらしたもの', '創ること', '考えること', '誰かを大切にすること'], ['creative', 'lion', 'story', 'heart']],
  ['友だちに言われたらうれしいことは？', ['頼れるね', 'センスがあるね', '元気があるね', 'やさしいね'], ['lion', 'story', 'star', 'heart']],
  ['休みの日にしたいことは？', ['楽しいイベントに行く', '好きなものを作る', '自然や本の世界にひたる', '大切な人と過ごす'], ['story', 'creative', 'sun', 'lion']],
  ['あなたが大切にしたいのは？', ['自分らしさ', '表現すること', '夢', 'あたたかい心'], ['sun', 'heart', 'story', 'creative']]
];

const types = {
  sun: { title: '太陽タイプ', card: 'assets/card-sun.png' },
  star: { title: 'スタータイプ', card: 'assets/card-star.png' },
  creative: { title: 'クリエイタータイプ', card: 'assets/card-creative.png' },
  lion: { title: 'ライオンハートタイプ', card: 'assets/card-lion.png' },
  heart: { title: 'ハートタイプ', card: 'assets/card-heart.png' },
  story: { title: '物語タイプ', card: 'assets/card-story.png' }
};

let index = 0;
let answers = [];
const $ = (id) => document.getElementById(id);

function show(name) {
  document.querySelectorAll('.screen').forEach((screen) => screen.classList.remove('active'));
  $(`${name}-screen`).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderQuestion() {
  const question = questions[index];
  $('count').textContent = `質問 ${index + 1} / ${questions.length}`;
  $('progress-fill').style.width = `${((index + 1) / questions.length) * 100}%`;
  $('question-no').textContent = `QUESTION ${String(index + 1).padStart(2, '0')}`;
  $('question-text').textContent = question[0];
  $('answers').innerHTML = question[1].map((answer, answerIndex) => `
    <button class="answer" data-index="${answerIndex}"><b>${'ABCD'[answerIndex]}</b>${answer}</button>
  `).join('');
  document.querySelectorAll('.answer').forEach((button) => button.addEventListener('click', () => selectAnswer(Number(button.dataset.index))));
  $('back-button').disabled = index === 0;
}

function selectAnswer(choice) {
  answers[index] = choice;
  if (index < questions.length - 1) { index += 1; renderQuestion(); } else { finish(); }
}

function finish() {
  const score = Object.fromEntries(Object.keys(types).map((key) => [key, 0]));
  answers.forEach((choice, questionIndex) => { score[questions[questionIndex][2][choice]] += 1; });
  const highScore = Math.max(...Object.values(score));
  const winners = Object.keys(score).filter((key) => score[key] === highScore);
  const key = winners.length === 1 ? winners[0] : winners[(answers.reduce((total, answer) => total + answer, 0)) % winners.length];
  const type = types[key];
  $('result-image').src = type.card;
  $('result-image').alt = `あなたの診断結果：${type.title}`;
  $('result-card').dataset.type = key;
  show('result');
}

$('start-button').addEventListener('click', () => { index = 0; answers = []; show('quiz'); renderQuestion(); });
$('back-button').addEventListener('click', () => { if (index > 0) { index -= 1; renderQuestion(); } });
$('retry-button').addEventListener('click', () => show('start'));

const challenges = ['鏡の前で、今日の自分の好きなところをひとつ見つけよう。', '「ありがとう」をひとつ、声に出して伝えてみよう。', '空を見上げて、きれいだと思った色を覚えておこう。', '好きな歌を1曲、心をこめて聴いてみよう。', '小さな勇気をひとつ。いつもより先にあいさつしてみよう。', 'だれかの良いところを、ひとつ見つけて伝えよう。', '今の気持ちを、好きな色で描いてみよう。'];
const today = new Date();
$('daily-date').textContent = `TODAY'S STAR MESSAGE · ${today.getMonth() + 1}/${today.getDate()}`;
$('daily-text').textContent = challenges[(today.getDate() + today.getMonth()) % challenges.length];

$('share-button').addEventListener('click', async () => {
  const type = types[$('result-card').dataset.type];
  const text = `わたしの中の星の光は「${type.title}」でした！ #星座の光診断 #星の学園リリス`;
  try {
    if (navigator.share) await navigator.share({ title: 'あなたの中の星の光を見つけよう！', text });
    else { await navigator.clipboard.writeText(text); $('share-note').textContent = 'シェア用の文章をコピーしました。'; }
  } catch { $('share-note').textContent = 'シェアはいつでも、あなたの好きな方法で。'; }
});

$('save-button').addEventListener('click', () => {
  const type = types[$('result-card').dataset.type];
  const link = document.createElement('a');
  link.href = type.card;
  link.download = `${type.title}.png`;
  link.setAttribute('aria-label', `${type.title}の結果カードをダウンロード`);
  link.click();
});
