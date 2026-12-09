import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Download, Eraser, Grid, Pencil, RotateCcw, Scale, ShieldCheck, Sun, Trash2, Wind, XCircle } from 'lucide-react';

type ActivityMode = 'sketch' | 'lab' | 'patent';

const PATENT_SCENARIOS = [
  {
    id: 1,
    title: 'Güneş enerjisiyle kendi suyunu damıtan yeni filtre mekanizması',
    answer: 'Patent',
    reason: 'Teknik bir sorunu çözen, yeni ve sanayiye uygulanabilir bir buluş olduğu için Patent ile korunur.',
  },
  {
    id: 2,
    title: 'Öğrenci kulübünün kurduğu "EkoMaker" ismi ve özgün logosu',
    answer: 'Marka Tescili',
    reason: 'Bir işletme veya ürünün adını ve ayırt edici logosunu Marka Tescili korur.',
  },
  {
    id: 3,
    title: 'Ergonomik ve geometrik desenli yeni okul sırası dış görünümü',
    answer: 'Tasarım Tescili',
    reason: 'Ürünün teknik işlevinden bağımsız dış görünümünü ve estetik biçimini Tasarım Tescili korur.',
  },
  {
    id: 4,
    title: 'Mevcut şemsiyeye pratik katlanabilir el feneri yuvası ekleyen küçük yenilik',
    answer: 'Faydalı Model',
    reason: 'Küçük ve orta ölçekli pratik ürün geliştirmeleri daha hızlı şekilde Faydalı Model ile korunabilir.',
  },
];

export function ActivitiesHub() {
  const [mode, setMode] = useState<ActivityMode>('sketch');

  // --- Activity 1: Sketch Pad State ---
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [penColor, setPenColor] = useState('#2563EB');
  const [penSize, setPenSize] = useState(4);
  const [isEraser, setIsEraser] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [designTitle, setDesignTitle] = useState('Akıllı Okul Çantası Eskizi');
  const [checkedSteps, setCheckedSteps] = useState<number[]>([0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (!canvas.dataset.initialized) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      canvas.dataset.initialized = 'true';
    }
  }, [mode]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPointerPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = isEraser ? '#FFFFFF' : penColor;
    ctx.lineWidth = isEraser ? penSize * 3 : penSize;
    setIsDrawing(true);
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPointerPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const downloadSketch = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `${designTitle.toLowerCase().replace(/\s+/g, '-') || 'tasarim'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // --- Activity 2: Lever & Clean Energy Lab State ---
  const [loadMass, setLoadMass] = useState(40); // kg
  const [loadDist, setLoadDist] = useState(2); // m
  const [effortDist, setEffortDist] = useState(4); // m
  const requiredForce = Number(((loadMass * 10 * loadDist) / effortDist).toFixed(1));
  const mechanicalAdvantage = Number((effortDist / loadDist).toFixed(2));

  const [windSpeed, setWindSpeed] = useState(12); // m/s
  const [sunHours, setSunHours] = useState(7); // hours/day
  const dailyWindKwh = Number(((windSpeed * windSpeed * 0.18)).toFixed(1));
  const dailySolarKwh = Number((sunHours * 2.4).toFixed(1));
  const totalCleanKwh = Number((dailyWindKwh + dailySolarKwh).toFixed(1));

  // --- Activity 3: Patent Workshop State ---
  const [patentAnswers, setPatentAnswers] = useState<Record<number, string>>({});

  const DESIGN_STEPS = [
    'Sorunu ve kullanıcı ihtiyacını belirledim',
    'Ölçü ve ergonomi koşullarını kontrol ettim',
    'Çevre dostu ve dayanıklı malzeme seçtim',
    'Eskiz çizimini tamamladım',
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            İnteraktif Etkinlikler ve Atölye
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Çizim yapın, fizik ve enerji simülasyonlarını deneyin, patent eşleştirmelerini çözün.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto">
          <button
            type="button"
            onClick={() => setMode('sketch')}
            className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'sketch' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Eskiz Tahtası
          </button>
          <button
            type="button"
            onClick={() => setMode('lab')}
            className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'lab' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kuvvet ve Enerji Lab
          </button>
          <button
            type="button"
            onClick={() => setMode('patent')}
            className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'patent' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Patent Atölyesi
          </button>
        </div>
      </div>

      {/* Mode 1: Sketch Pad */}
      {mode === 'sketch' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {['#2563EB', '#0F172A', '#DC2626', '#059669', '#D97706'].map((color) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Kalem rengi ${color}`}
                    onClick={() => {
                      setPenColor(color);
                      setIsEraser(false);
                    }}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-transform cursor-pointer ${
                      !isEraser && penColor === color
                        ? 'border-slate-900 scale-105 bg-slate-100'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setIsEraser((prev) => !prev)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                    isEraser
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <Eraser className="w-4 h-4" />
                  <span>Silgi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowGrid((prev) => !prev)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                    showGrid
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                  <span>Izgara</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={clearCanvas}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Temizle</span>
                </button>
                <button
                  type="button"
                  onClick={downloadSketch}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>PNG İndir</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-600">
              <label htmlFor="pen-size" className="font-medium flex items-center gap-1.5 whitespace-nowrap">
                <Pencil className="w-3.5 h-3.5" />
                Kalem Kalınlığı: <span className="font-mono tabular-nums">{penSize}px</span>
              </label>
              <input
                id="pen-size"
                type="range"
                min={2}
                max={14}
                value={penSize}
                onChange={(e) => setPenSize(Number(e.target.value))}
                className="w-40 accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="relative rounded-2xl border border-slate-300 overflow-hidden bg-white touch-none">
              <canvas
                ref={canvasRef}
                width={800}
                height={480}
                onPointerDown={startDraw}
                onPointerMove={draw}
                onPointerUp={endDraw}
                onPointerCancel={endDraw}
                className="w-full h-[300px] sm:h-[400px] block cursor-crosshair touch-none"
              />
              {showGrid && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 studio-grid-bg opacity-80"
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
            <div>
              <label htmlFor="design-title" className="block text-sm font-semibold text-slate-900 mb-2">
                Proje Başlığı
              </label>
              <input
                id="design-title"
                type="text"
                value={designTitle}
                onChange={(e) => setDesignTitle(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
              />
            </div>

            <div>
              <h3 className="font-display font-semibold text-base text-slate-900 mb-3">
                Tasarım Kontrol Listesi
              </h3>
              <div className="space-y-2.5">
                {DESIGN_STEPS.map((step, idx) => {
                  const checked = checkedSteps.includes(idx);
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() =>
                        setCheckedSteps((prev) =>
                          prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
                        )
                      }
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-xs font-medium flex items-center gap-3 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                          checked ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-300'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <span>{step}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Interactive Physics & Energy Lab */}
      {mode === 'lab' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lever Simulation */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-blue-600" />
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Kaldıraç Denge Simülatörü
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLoadMass(40);
                  setLoadDist(2);
                  setEffortDist(4);
                }}
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Sıfırla</span>
              </button>
            </div>

            {/* Live SVG Lever Stage */}
            <div className="bg-slate-900 rounded-2xl p-4">
              <svg viewBox="0 0 360 160" className="w-full h-40" aria-label="Kaldıraç simülasyonu">
                <line x1="20" y1="138" x2="340" y2="138" stroke="#334155" strokeWidth="4" />
                {/* Fulcrum triangle positioned dynamically */}
                {(() => {
                  const total = loadDist + effortDist;
                  const fulcrumX = 60 + (loadDist / total) * 240;
                  return (
                    <>
                      <polygon
                        points={`${fulcrumX},104 ${fulcrumX - 18},138 ${fulcrumX + 18},138`}
                        fill="#F59E0B"
                      />
                      <line x1="50" y1="100" x2="310" y2="100" stroke="#E2E8F0" strokeWidth="8" strokeLinecap="round" />
                      {/* Load box */}
                      <rect x="42" y="64" width="38" height="32" rx="6" fill="#3B82F6" />
                      <text x="61" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">
                        {loadMass}kg
                      </text>
                      {/* Effort arrow */}
                      <line x1="300" y1="48" x2="300" y2="92" stroke="#10B981" strokeWidth="5" strokeLinecap="round" />
                      <polygon points="300,98 292,84 308,84" fill="#10B981" />
                      <text x="300" y="38" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="bold">
                        {requiredForce} N
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <span>Yük Kütlesi</span>
                  <span className="font-mono tabular-nums text-slate-900">{loadMass} kg</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={loadMass}
                  onChange={(e) => setLoadMass(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <span>Yük Kolu (Destek-Yük Mesafesi)</span>
                  <span className="font-mono tabular-nums text-slate-900">{loadDist} m</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={0.5}
                  value={loadDist}
                  onChange={(e) => setLoadDist(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <span>Kuvvet Kolu (Destek-Kuvvet Mesafesi)</span>
                  <span className="font-mono tabular-nums text-slate-900">{effortDist} m</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={0.5}
                  value={effortDist}
                  onChange={(e) => setEffortDist(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div className="bg-slate-50 rounded-xl p-3.5">
                <p className="text-xs text-slate-500">Gereken Kuvvet</p>
                <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums">
                  {requiredForce} N
                </p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3.5">
                <p className="text-xs text-slate-500">Kuvvet Kazancı</p>
                <p className="font-mono text-xl font-semibold text-emerald-700 tabular-nums">
                  {mechanicalAdvantage}x
                </p>
              </div>
            </div>
          </div>

          {/* Clean Energy Output Simulator */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Sun className="w-5 h-5 text-amber-500" />
              <h3 className="font-display font-bold text-lg text-slate-900">
                Yenilenebilir Enerji Üretim Hesaplayıcı
              </h3>
            </div>

            <div className="bg-slate-900 rounded-2xl p-5 text-white grid grid-cols-2 gap-4">
              <div className="bg-slate-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-sky-300 text-xs font-medium mb-1">
                  <Wind className="w-4 h-4" />
                  <span>Rüzgar Türbini</span>
                </div>
                <p className="font-mono text-2xl font-semibold tabular-nums">{dailyWindKwh} kWh</p>
                <p className="text-xs text-slate-400 mt-1">Günlük üretim</p>
              </div>
              <div className="bg-slate-800 rounded-xl p-4">
                <div className="flex items-center gap-2 text-amber-300 text-xs font-medium mb-1">
                  <Sun className="w-4 h-4" />
                  <span>Güneş Paneli</span>
                </div>
                <p className="font-mono text-2xl font-semibold tabular-nums">{dailySolarKwh} kWh</p>
                <p className="text-xs text-slate-400 mt-1">Günlük üretim</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <span>Ortalama Rüzgar Hızı</span>
                  <span className="font-mono tabular-nums text-slate-900">{windSpeed} m/s</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={22}
                  value={windSpeed}
                  onChange={(e) => setWindSpeed(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <span>Günlük Güneşlenme Süresi</span>
                  <span className="font-mono tabular-nums text-slate-900">{sunHours} saat</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={sunHours}
                  onChange={(e) => setSunHours(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
              <p className="text-xs font-medium text-emerald-800 mb-1">Toplam Temiz Enerji Çıktısı</p>
              <p className="font-mono text-2xl font-bold text-emerald-900 tabular-nums">
                {totalCleanKwh} kWh / gün
              </p>
              <p className="text-xs text-emerald-800 mt-1">
                Bu enerji yaklaşık {Math.max(1, Math.round(totalCleanKwh / 8))} evin günlük temel elektrik ihtiyacını karşılayabilir.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Patent Workshop */}
      {mode === 'patent' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <h3 className="font-display font-bold text-lg text-slate-900">
              Hangi Fikri Mülkiyet Belgesi Gerekli?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PATENT_SCENARIOS.map((item) => {
              const picked = patentAnswers[item.id];
              const isCorrect = picked === item.answer;

              return (
                <div key={item.id} className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                  <p className="font-semibold text-slate-900 text-sm sm:text-base leading-snug">
                    {item.id}. {item.title}
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {['Patent', 'Faydalı Model', 'Marka Tescili', 'Tasarım Tescili'].map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          setPatentAnswers((prev) => ({ ...prev, [item.id]: option }))
                        }
                        className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          picked === option
                            ? option === item.answer
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-rose-600 text-white border-rose-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  {picked && (
                    <div
                      className={`p-3 rounded-xl text-xs flex items-start gap-2 ${
                        isCorrect
                          ? 'bg-emerald-100/70 text-emerald-900'
                          : 'bg-rose-100/70 text-rose-900'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                      )}
                      <span>{item.reason}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
