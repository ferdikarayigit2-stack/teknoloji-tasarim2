import { useEffect, useState } from 'react';
import { ArrowUp, Brain, CheckCircle2, Play, RotateCcw, RotateCw, Sparkles, Trophy, XCircle, Zap } from 'lucide-react';
import { APP_IMAGES } from '../data/assets';
import { SafeImage } from './SafeImage';

type GameTab = 'quiz' | 'memory' | 'robot';

interface GamesHubProps {
  bestQuizScore: number;
  onUpdateQuizScore: (score: number) => void;
}

const QUIZ_QUESTIONS = [
  {
    q: 'Bir ürünün insan anatomisine ve vücut ölçülerine uygun tasarlanmasını inceleyen bilim dalı hangisidir?',
    options: ['Ergonomi', 'Ekoloji', 'Aerodinamik', 'Metalurji'],
    answer: 0,
    info: 'Ergonomi, insan ile ürün arasındaki fiziksel ve zihinsel uyumu optimize eder.',
  },
  {
    q: 'Tasarım sürecinde seri üretime geçmeden önce hataları görmek için yapılan ilk örnek modele ne denir?',
    options: ['Patent', 'Prototip', 'Ambalaj', 'Logo'],
    answer: 1,
    info: 'Prototip, ürünün test edilip geliştirilmesini sağlayan ilk çalışma modelidir.',
  },
  {
    q: 'Aşağıdaki enerji kaynaklarından hangisi yenilenebilir ve temiz bir enerji kaynağıdır?',
    options: ['Taş kömürü', 'Doğal gaz', 'Güneş enerjisi', 'Fuel-oil'],
    answer: 2,
    info: 'Güneş, rüzgar, jeotermal ve su enerjisi doğada kendini yenileyen kaynaklardır.',
  },
  {
    q: 'Kullanılmış bir cam kavanozu eritmeden boyayarak kalemliğe dönüştürmek hangi kavramdır?',
    options: ['İleri dönüşüm (Upcycling)', 'Kısa devre', 'Fosil yakıt', 'İzometrik çizim'],
    answer: 0,
    info: 'İleri dönüşüm atık ürünleri ham maddeye parçalamadan daha değerli yeni eşyalara dönüştürür.',
  },
  {
    q: '1:100 ölçeği ile çizilmiş bir mimari planda 6 cm görünen duvar gerçekte kaç metredir?',
    options: ['0,6 metre', '6 metre', '60 metre', '600 metre'],
    answer: 1,
    info: '6 cm × 100 = 600 cm eder; 600 cm ise 6 metreye eşittir.',
  },
  {
    q: 'Robotik sistemlerde ortamdaki mesafe, ışık veya sıcaklığı algılayan bileşene ne ad verilir?',
    options: ['Sensör', 'Rulman', 'Jeneratör', 'Menteşe'],
    answer: 0,
    info: 'Sensörler fiziksel verileri elektrik sinyallerine çevirerek mikrodenetleyiciye iletir.',
  },
  {
    q: 'Bir buluşun teknik çalışma prensibini yasal olarak koruma altına alan belge hangisidir?',
    options: ['Marka', 'Patent', 'İrsaliye', 'Ölçek'],
    answer: 1,
    info: 'Patent, yeni ve sanayiye uygulanabilir teknik buluşları sahibine özel olarak korur.',
  },
  {
    q: 'Kaldıraçlarda aynı yükü daha az kuvvetle kaldırmak için hangi kol daha uzun olmalıdır?',
    options: ['Kuvvet kolu', 'Yük kolu', 'İkisi de eşit', 'Destek yüksekliği'],
    answer: 0,
    info: 'Kuvvet kolu uzadıkça uygulamanız gereken kuvvet azalır (Kuvvet kazancı artar).',
  },
];

const MEMORY_PAIRS = [
  { id: 'ergonomi', title: 'Ergonomi', match: 'İnsan-ürün uyumu' },
  { id: 'prototip', title: 'Prototip', match: 'İlk deneme modeli' },
  { id: 'sensor', title: 'Sensör', match: 'Ortam algılayıcı' },
  { id: 'patent', title: 'Patent', match: 'Buluş koruma hakkı' },
  { id: 'algoritma', title: 'Algoritma', match: 'Sıralı çözüm adımı' },
  { id: 'inovasyon', title: 'İnovasyon', match: 'Değer katan yenilik' },
];

interface MemoryCard {
  uid: string;
  pairId: string;
  text: string;
  kind: 'kavram' | 'tanım';
}

function buildShuffledMemoryDeck(): MemoryCard[] {
  const cards: MemoryCard[] = [];
  MEMORY_PAIRS.forEach((pair) => {
    cards.push({ uid: `${pair.id}-a`, pairId: pair.id, text: pair.title, kind: 'kavram' });
    cards.push({ uid: `${pair.id}-b`, pairId: pair.id, text: pair.match, kind: 'tanım' });
  });
  for (let i = cards.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

type Cmd = 'FORWARD' | 'LEFT' | 'RIGHT';

const ROBOT_LEVELS = [
  {
    level: 1,
    title: 'Başlangıç Rotası',
    start: { x: 0, y: 4, dir: 0 }, // 0=Up, 1=Right, 2=Down, 3=Left
    goal: { x: 2, y: 2 },
    obstacles: ['1,4', '0,2', '1,1'],
  },
  {
    level: 2,
    title: 'Engel Aşma',
    start: { x: 0, y: 4, dir: 1 },
    goal: { x: 4, y: 1 },
    obstacles: ['2,4', '2,3', '1,1', '3,2'],
  },
  {
    level: 3,
    title: 'Usta Algoritma',
    start: { x: 0, y: 4, dir: 0 },
    goal: { x: 4, y: 0 },
    obstacles: ['0,2', '1,2', '2,2', '3,1', '4,3'],
  },
];

export function GamesHub({ bestQuizScore, onUpdateQuizScore }: GamesHubProps) {
  const [activeGame, setActiveGame] = useState<GameTab>('quiz');

  // --- Game 1: Quiz State ---
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleAnswerQuiz = (optIdx: number) => {
    if (pickedOpt !== null) return;
    setPickedOpt(optIdx);
    const current = QUIZ_QUESTIONS[qIndex];
    if (optIdx === current.answer) {
      const gained = 10 + streak * 5;
      const nextScore = score + gained;
      setScore(nextScore);
      setStreak((s) => s + 1);
      if (nextScore > bestQuizScore) {
        onUpdateQuizScore(nextScore);
      }
    } else {
      setStreak(0);
    }
  };

  const nextQuizQuestion = () => {
    if (qIndex + 1 < QUIZ_QUESTIONS.length) {
      setQIndex((prev) => prev + 1);
      setPickedOpt(null);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setQIndex(0);
    setScore(0);
    setStreak(0);
    setPickedOpt(null);
    setQuizFinished(false);
  };

  // --- Game 2: Memory Match State ---
  const [deck, setDeck] = useState<MemoryCard[]>(() => buildShuffledMemoryDeck());
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [first, second] = flippedIndices;
      if (deck[first].pairId === deck[second].pairId) {
        setMatchedIds((prev) => [...prev, deck[first].pairId]);
        setFlippedIndices([]);
      } else {
        const timer = window.setTimeout(() => {
          setFlippedIndices([]);
        }, 700);
        return () => window.clearTimeout(timer);
      }
    }
  }, [flippedIndices, deck]);

  const flipCard = (idx: number) => {
    if (flippedIndices.length === 2) return;
    if (flippedIndices.includes(idx)) return;
    if (matchedIds.includes(deck[idx].pairId)) return;
    setFlippedIndices((prev) => [...prev, idx]);
    if (flippedIndices.length === 1) {
      setMoves((m) => m + 1);
    }
  };

  const resetMemory = () => {
    setDeck(buildShuffledMemoryDeck());
    setFlippedIndices([]);
    setMatchedIds([]);
    setMoves(0);
  };

  // --- Game 3: Robot Algorithm Puzzle ---
  const [levelIdx, setLevelIdx] = useState(0);
  const currentLevel = ROBOT_LEVELS[levelIdx];
  const [commands, setCommands] = useState<Cmd[]>([]);
  const [botPos, setBotPos] = useState(currentLevel.start);
  const [botStatus, setBotStatus] = useState<'idle' | 'running' | 'won' | 'crashed'>('idle');

  const resetBot = (nextIdx = levelIdx) => {
    const lvl = ROBOT_LEVELS[nextIdx];
    setBotPos(lvl.start);
    setBotStatus('idle');
  };

  const runBotCommands = async () => {
    if (commands.length === 0 || botStatus === 'running') return;
    setBotStatus('running');
    let state = { ...currentLevel.start };
    setBotPos(state);

    const dx = [0, 1, 0, -1];
    const dy = [-1, 0, 1, 0];

    for (const cmd of commands) {
      await new Promise((res) => setTimeout(res, 280));
      if (cmd === 'LEFT') {
        state = { ...state, dir: (state.dir + 3) % 4 };
      } else if (cmd === 'RIGHT') {
        state = { ...state, dir: (state.dir + 1) % 4 };
      } else {
        const nx = state.x + dx[state.dir];
        const ny = state.y + dy[state.dir];
        if (
          nx < 0 ||
          nx > 4 ||
          ny < 0 ||
          ny > 4 ||
          currentLevel.obstacles.includes(`${nx},${ny}`)
        ) {
          setBotStatus('crashed');
          return;
        }
        state = { ...state, x: nx, y: ny };
      }
      setBotPos({ ...state });
      if (state.x === currentLevel.goal.x && state.y === currentLevel.goal.y) {
        setBotStatus('won');
        return;
      }
    }
    setBotStatus(
      state.x === currentLevel.goal.x && state.y === currentLevel.goal.y ? 'won' : 'idle'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-blue-600 mb-1.5">
              Eğlenerek Öğren · Puan Topla
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mb-2">
              Teknoloji ve Tasarım Oyun Alanı
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl">
              Bilgi yarışması, kavram hafıza oyunu ve algoritma robot bulmacasıyla öğrendiklerini test et.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveGame('quiz')}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeGame === 'quiz' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bilgi Yarışması
              </button>
              <button
                type="button"
                onClick={() => setActiveGame('memory')}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeGame === 'memory' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Kavram Eşleştirme
              </button>
              <button
                type="button"
                onClick={() => setActiveGame('robot')}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeGame === 'robot' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Algoritma Robotu
              </button>
            </div>

            <div className="text-xs text-slate-600 font-medium flex items-center gap-1.5 ml-auto">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Rekorun:</span>
              <span className="font-mono font-bold text-slate-900 tabular-nums">{bestQuizScore} puan</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 min-h-[180px] bg-slate-100">
          <SafeImage
            src={APP_IMAGES.gameArcadeTrophy}
            alt="Teknoloji ve Tasarım Oyunları"
            fallbackTitle="Oyun Alanı"
            className="w-full h-full object-cover lg:h-full"
          />
        </div>
      </div>

      {/* Game 1: Quiz */}
      {activeGame === 'quiz' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 max-w-3xl mx-auto">
          {quizFinished ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
                <Trophy className="w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-2xl text-slate-900">
                Yarışma Tamamlandı!
              </h3>
              <p className="text-slate-600 text-base">
                Toplam Puanın: <strong className="font-mono text-slate-900 tabular-nums">{score}</strong>
              </p>
              <button
                type="button"
                onClick={restartQuiz}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tekrar Oyna</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  Soru {qIndex + 1} / {QUIZ_QUESTIONS.length}
                </span>
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <span className="text-amber-600 flex items-center gap-1 tabular-nums">
                    <Zap className="w-4 h-4" />
                    Seri: {streak}x
                  </span>
                  <span className="text-blue-700 font-mono tabular-nums">
                    Puan: {score}
                  </span>
                </div>
              </div>

              <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug">
                {QUIZ_QUESTIONS[qIndex].q}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUIZ_QUESTIONS[qIndex].options.map((opt, idx) => {
                  const isCorrect = idx === QUIZ_QUESTIONS[qIndex].answer;
                  const isSelected = pickedOpt === idx;

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={pickedOpt !== null}
                      onClick={() => handleAnswerQuiz(idx)}
                      className={`min-h-[54px] px-4 py-3 rounded-xl border text-left text-sm font-medium transition-colors flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${
                        pickedOpt !== null
                          ? isCorrect
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : isSelected
                            ? 'bg-rose-50 border-rose-500 text-rose-900'
                            : 'bg-slate-50 border-slate-200 text-slate-400'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50 hover:border-blue-300'
                      }`}
                    >
                      <span>{opt}</span>
                      {pickedOpt !== null && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {pickedOpt !== null && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {pickedOpt !== null && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <p className="text-sm text-slate-700">{QUIZ_QUESTIONS[qIndex].info}</p>
                  <button
                    type="button"
                    onClick={nextQuizQuestion}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shrink-0 cursor-pointer"
                  >
                    {qIndex + 1 === QUIZ_QUESTIONS.length ? 'Sonucu Gör' : 'Sonraki Soru'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Game 2: Memory Match */}
      {activeGame === 'memory' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-blue-600" />
              <h3 className="font-display font-bold text-lg text-slate-900">
                Kavram & Tanım Eşleştirme
              </h3>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
              <span className="font-mono tabular-nums">Hamle: {moves}</span>
              <span className="font-mono tabular-nums">
                Eşleşen: {matchedIds.length}/{MEMORY_PAIRS.length}
              </span>
              <button
                type="button"
                onClick={resetMemory}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Yenile</span>
              </button>
            </div>
          </div>

          {matchedIds.length === MEMORY_PAIRS.length && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-medium flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Tebrikler! Tüm kavramları {moves} hamlede başarıyla eşleştirdin.</span>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {deck.map((card, idx) => {
              const isFlipped = flippedIndices.includes(idx) || matchedIds.includes(card.pairId);
              const isMatched = matchedIds.includes(card.pairId);

              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => flipCard(idx)}
                  className={`min-h-[96px] p-4 rounded-2xl border text-center flex flex-col items-center justify-center transition-all cursor-pointer ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                      : isFlipped
                      ? 'bg-blue-50 border-blue-500 text-slate-900'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {isFlipped ? (
                    <>
                      <span className="text-[11px] font-mono text-slate-500 mb-1">
                        {card.kind}
                      </span>
                      <span className="font-display font-semibold text-sm leading-snug">
                        {card.text}
                      </span>
                    </>
                  ) : (
                    <span className="font-display font-bold text-lg text-blue-300">?</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Game 3: Robot Algorithm Puzzle */}
      {activeGame === 'robot' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-slate-900">
                Seviye {currentLevel.level}: {currentLevel.title}
              </h3>
              <div className="flex gap-1.5">
                {ROBOT_LEVELS.map((lvl, idx) => (
                  <button
                    key={lvl.level}
                    type="button"
                    onClick={() => {
                      setLevelIdx(idx);
                      setCommands([]);
                      resetBot(idx);
                    }}
                    className={`min-w-[40px] min-h-[40px] rounded-lg text-xs font-mono font-semibold cursor-pointer ${
                      levelIdx === idx
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {lvl.level}
                  </button>
                ))}
              </div>
            </div>

            {/* 5x5 Grid */}
            <div className="grid grid-cols-5 gap-2 max-w-[340px] mx-auto bg-slate-100 p-3 rounded-2xl border border-slate-200">
              {Array.from({ length: 25 }).map((_, i) => {
                const x = i % 5;
                const y = Math.floor(i / 5);
                const isBot = botPos.x === x && botPos.y === y;
                const isGoal = currentLevel.goal.x === x && currentLevel.goal.y === y;
                const isObs = currentLevel.obstacles.includes(`${x},${y}`);

                return (
                  <div
                    key={`${x}-${y}`}
                    className={`aspect-square rounded-xl flex items-center justify-center text-sm font-bold border ${
                      isBot
                        ? 'bg-blue-600 border-blue-700 text-white'
                        : isGoal
                        ? 'bg-amber-100 border-amber-400 text-amber-700'
                        : isObs
                        ? 'bg-slate-700 border-slate-800 text-slate-300'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    {isBot ? (
                      <ArrowUp
                        className="w-6 h-6 transition-transform"
                        style={{ transform: `rotate(${botPos.dir * 90}deg)` }}
                      />
                    ) : isGoal ? (
                      <Zap className="w-5 h-5" />
                    ) : isObs ? (
                      '■'
                    ) : null}
                  </div>
                );
              })}
            </div>

            {botStatus === 'won' && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold text-center">
                Harika algoritma! Robot enerji noktasına ulaştı.
              </div>
            )}
            {botStatus === 'crashed' && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-sm font-semibold text-center">
                Robot engele çarptı veya alandan çıktı. Komutları düzenleyip tekrar dene!
              </div>
            )}
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-sm text-slate-600">
              Komut bloklarına dokunarak robotu sarı enerji noktasına ulaştıracak algoritmayı oluştur:
            </p>

            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setCommands((c) => [...c, 'FORWARD'])}
                className="min-h-[48px] px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowUp className="w-4 h-4 text-blue-600" />
                <span>İleri Git</span>
              </button>
              <button
                type="button"
                onClick={() => setCommands((c) => [...c, 'LEFT'])}
                className="min-h-[48px] px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-amber-600" />
                <span>Sola Dön</span>
              </button>
              <button
                type="button"
                onClick={() => setCommands((c) => [...c, 'RIGHT'])}
                className="min-h-[48px] px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCw className="w-4 h-4 text-emerald-600" />
                <span>Sağa Dön</span>
              </button>
            </div>

            <div className="min-h-[100px] p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-2">
                Algoritma Sırası ({commands.length} komut)
              </p>
              {commands.length === 0 ? (
                <p className="text-xs text-slate-400">Henüz komut eklenmedi.</p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {commands.map((cmd, idx) => (
                    <button
                      key={`${cmd}-${idx}`}
                      type="button"
                      title="Kaldırmak için dokun"
                      onClick={() =>
                        setCommands((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono font-medium text-slate-800 hover:bg-rose-50 hover:border-rose-200 cursor-pointer"
                    >
                      {idx + 1}. {cmd === 'FORWARD' ? 'İleri' : cmd === 'LEFT' ? 'Sol' : 'Sağ'}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={commands.length === 0 || botStatus === 'running'}
                onClick={runBotCommands}
                className="min-h-[48px] flex-1 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
              >
                <Play className="w-4 h-4" />
                <span>Çalıştır</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCommands([]);
                  resetBot();
                }}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Sıfırla</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
