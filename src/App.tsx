import { useEffect, useState } from 'react';
import { BookOpen, Compass, Gamepad2, LogOut, QrCode, Wrench } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { CurriculumHub } from './components/CurriculumHub';
import { ActivitiesHub } from './components/ActivitiesHub';
import { GamesHub } from './components/GamesHub';
import { QrShareSection } from './components/QrShareSection';
import { CURRICULUM_UNITS } from './data/curriculum';
import { APP_IMAGES } from './data/assets';
import { SafeImage } from './components/SafeImage';

type ActiveTab = 'topics' | 'activities' | 'games' | 'qr';

const STORAGE_USER_KEY = 'teknotasarim_user_v1';
const STORAGE_UNITS_KEY = 'teknotasarim_completed_units_v1';
const STORAGE_SCORE_KEY = 'teknotasarim_best_score_v1';

export default function App() {
  const [username, setUsername] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_USER_KEY);
    } catch {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('topics');

  const [completedUnits, setCompletedUnits] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_UNITS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [bestQuizScore, setBestQuizScore] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SCORE_KEY);
      return raw ? Number(raw) || 0 : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_UNITS_KEY, JSON.stringify(completedUnits));
    } catch {
      // ignore storage errors
    }
  }, [completedUnits]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SCORE_KEY, String(bestQuizScore));
    } catch {
      // ignore storage errors
    }
  }, [bestQuizScore]);

  const handleLogin = (name: string) => {
    setUsername(name);
    try {
      localStorage.setItem(STORAGE_USER_KEY, name);
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setUsername(null);
    try {
      localStorage.removeItem(STORAGE_USER_KEY);
    } catch {
      // ignore
    }
  };

  const handleCompleteUnit = (unitId: string) => {
    setCompletedUnits((prev) => (prev.includes(unitId) ? prev : [...prev, unitId]));
  };

  const switchTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!username) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col pb-20 lg:pb-0">
      {/* Desktop Top Bar — Strictly 3 Zones */}
      <header className="hidden lg:block sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => switchTab('topics')}
            className="font-display font-bold text-lg tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            TeknoTasarım Atölyesi
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav className="flex items-center gap-7 text-sm font-medium">
            <button
              type="button"
              onClick={() => switchTab('topics')}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'topics'
                  ? 'border-blue-600 text-blue-600 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Konular
            </button>
            <button
              type="button"
              onClick={() => switchTab('activities')}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'activities'
                  ? 'border-blue-600 text-blue-600 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Etkinlikler
            </button>
            <button
              type="button"
              onClick={() => switchTab('games')}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'games'
                  ? 'border-blue-600 text-blue-600 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Oyunlar
            </button>
            <button
              type="button"
              onClick={() => switchTab('qr')}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'qr'
                  ? 'border-blue-600 text-blue-600 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              QR Paylaş
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Çıkış Yap</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Top App Bar (56px) */}
      <header className="lg:hidden sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => switchTab('topics')}
          className="font-display font-bold text-base tracking-tight text-slate-900 truncate cursor-pointer"
        >
          TeknoTasarım Atölyesi
        </button>
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Çıkış Yap"
          className="min-h-[44px] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 rounded-xl inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Çıkış</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Hero Overview Banner on Topics tab */}
        {activeTab === 'topics' && (
          <section className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <p className="text-xs font-medium text-blue-600 mb-2">
                    Hoş geldin, {username} · Teknoloji ve Tasarım Portalı
                  </p>
                  <h1
                    className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] text-slate-900 tracking-tight leading-[1.15] mb-3"
                    style={{ textWrap: 'balance' }}
                  >
                    Tasarım Düşüncesinden Robotik Dünyasına Her Şey Burada
                  </h1>
                  <p className="text-slate-600 text-base leading-relaxed max-w-2xl">
                    Müfredattaki tüm üniteleri kolayca çalış, eskiz tahtasında çizim yap, fizik ve enerji simülasyonlarını dene, oyunlarla puan topla.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => switchTab('activities')}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Wrench className="w-4 h-4" />
                    <span>Etkinlikleri Aç</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('games')}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Gamepad2 className="w-4 h-4 text-amber-600" />
                    <span>Oyun Oyna</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('qr')}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <QrCode className="w-4 h-4 text-blue-600" />
                    <span>QR Kod Oluştur</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 min-h-[220px] bg-slate-100">
                <SafeImage
                  src={APP_IMAGES.heroMakerStudio}
                  alt="Teknoloji ve Tasarım Stüdyosu"
                  fallbackTitle="TeknoTasarım Atölyesi"
                  className="w-full h-full object-cover lg:h-full"
                />
              </div>
            </div>

            {/* 4-column Progress Strip below Hero */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-slate-200 bg-slate-50/70 divide-y lg:divide-y-0 divide-x divide-slate-200">
              <div className="p-4 sm:p-5">
                <p className="text-xs text-slate-500 mb-1">Tamamlanan Ünite</p>
                <p className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                  {completedUnits.length} / {CURRICULUM_UNITS.length}
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-xs text-slate-500 mb-1">Bilgi Yarışması Rekoru</p>
                <p className="font-mono text-xl font-bold text-blue-600 tabular-nums">
                  {bestQuizScore} puan
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-xs text-slate-500 mb-1">İnteraktif Atölye</p>
                <p className="font-display text-lg font-bold text-slate-900">
                  3 Etkinlik · 3 Oyun
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-xs text-slate-500 mb-1">Aktif Kullanıcı</p>
                <p className="font-display text-lg font-bold text-slate-900 truncate">
                  {username}
                </p>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'topics' && (
          <CurriculumHub
            completedUnits={completedUnits}
            onCompleteUnit={handleCompleteUnit}
            onNavigateTab={(tab) => switchTab(tab)}
          />
        )}

        {activeTab === 'activities' && <ActivitiesHub />}

        {activeTab === 'games' && (
          <GamesHub
            bestQuizScore={bestQuizScore}
            onUpdateQuizScore={(score) => setBestQuizScore(score)}
          />
        )}

        {activeTab === 'qr' && <QrShareSection />}
      </main>

      {/* Clean Footer */}
      <footer className="hidden lg:block border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-blue-600" />
            <span>TeknoTasarım Atölyesi — Teknoloji ve Tasarım Eğitim Platformu</span>
          </div>
          <span>GitHub Pages ve Mobil Tarayıcılarla Tam Uyumlu</span>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Tab Bar (64px) */}
      <nav
        aria-label="Mobil alt menü"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-4 h-16">
          <button
            type="button"
            onClick={() => switchTab('topics')}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium cursor-pointer ${
              activeTab === 'topics' ? 'text-blue-600 font-semibold' : 'text-slate-500'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span>Konular</span>
          </button>
          <button
            type="button"
            onClick={() => switchTab('activities')}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium cursor-pointer ${
              activeTab === 'activities' ? 'text-blue-600 font-semibold' : 'text-slate-500'
            }`}
          >
            <Wrench className="w-5 h-5" />
            <span>Etkinlikler</span>
          </button>
          <button
            type="button"
            onClick={() => switchTab('games')}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium cursor-pointer ${
              activeTab === 'games' ? 'text-blue-600 font-semibold' : 'text-slate-500'
            }`}
          >
            <Gamepad2 className="w-5 h-5" />
            <span>Oyunlar</span>
          </button>
          <button
            type="button"
            onClick={() => switchTab('qr')}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium cursor-pointer ${
              activeTab === 'qr' ? 'text-blue-600 font-semibold' : 'text-slate-500'
            }`}
          >
            <QrCode className="w-5 h-5" />
            <span>QR Kod</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
