import { useState } from 'react';
import { Lock, User, ArrowRight, Eye, EyeOff, AlertCircle, Sparkles } from 'lucide-react';
import { APP_IMAGES } from '../data/assets';
import { SafeImage } from './SafeImage';

interface LoginScreenProps {
  onLogin: (username: string) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = username.trim();
    if (!cleanName) {
      setError('Lütfen bir kullanıcı adı girin.');
      return;
    }
    if (password.trim() !== '1') {
      setError('Hatalı şifre! Giriş şifresi 1 olmalıdır.');
      return;
    }
    setError('');
    onLogin(cleanName);
  };

  return (
    <div className="min-h-screen bg-slate-50 studio-grid-bg flex flex-col justify-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full mx-auto bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Form */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-slate-900 mb-8">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-display font-bold text-lg">
                TT
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                TeknoTasarım Atölyesi
              </span>
            </div>

            <h1
              className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              Keşfet, Tasarla ve Oyna
            </h1>
            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Teknoloji ve Tasarım dersinin tüm konuları, etkileşimli tasarım laboratuvarları, eğitici oyunlar ve QR kod paylaşım araçları tek yerde.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="username" className="block text-sm font-semibold text-slate-800 mb-2">
                  Kullanıcı Adı
                </label>
                <div className="relative">
                  <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Adınızı veya takma adınızı yazın"
                    className="w-full min-h-[48px] pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="password" className="block text-sm font-semibold text-slate-800">
                    Şifre
                  </label>
                  <span className="text-xs text-slate-500 font-mono">Giriş şifresi: 1</span>
                </div>
                <div className="relative">
                  <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Şifre (1)"
                    className="w-full min-h-[48px] pl-11 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-500 hover:text-slate-800 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full min-h-[50px] px-6 py-3 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>Atölyeye Giriş Yap</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>8 Kapsamlı Ünite · 3 Etkinlik · 3 Oyun</span>
            <span className="flex items-center gap-1 text-slate-600 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Mobil ve Masaüstü Uyumlu
            </span>
          </div>
        </div>

        {/* Right: Visual */}
        <div className="lg:col-span-6 relative bg-slate-900 min-h-[240px] lg:min-h-full">
          <SafeImage
            src={APP_IMAGES.heroMakerStudio}
            alt="Teknoloji ve Tasarım Maker Atölyesi"
            fallbackTitle="TeknoTasarım Atölyesi"
            className="w-full h-full object-cover lg:h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
            <p className="text-xs font-medium text-blue-200 mb-1.5">
              İnteraktif Eğitim Portalı · QR Paylaşım Hazır
            </p>
            <h2 className="font-display font-bold text-xl sm:text-2xl leading-snug" style={{ textWrap: 'balance' }}>
              Tasarım sürecinden yapay zekaya her konu parmaklarının ucunda
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
