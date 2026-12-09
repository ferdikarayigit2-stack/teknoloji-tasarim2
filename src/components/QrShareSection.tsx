import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, ExternalLink, Github, QrCode, Smartphone } from 'lucide-react';

export function QrShareSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [targetUrl, setTargetUrl] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return 'https://kullaniciadi.github.io/tekno-tasarim/';
  });
  const [copied, setCopied] = useState(false);
  const [qrError, setQrError] = useState('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cleanUrl = targetUrl.trim() || 'https://github.com';
    QRCode.toCanvas(
      canvas,
      cleanUrl,
      {
        width: 240,
        margin: 2,
        color: {
          dark: '#0F172A',
          light: '#FFFFFF',
        },
      },
      (err) => {
        if (err) {
          setQrError('QR kod oluşturulurken geçerli bir bağlantı girin.');
        } else {
          setQrError('');
        }
      }
    );
  }, [targetUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadQr = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'teknotasarim-qr-kod.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
          QR Kod ile Paylaş ve Telefondan Aç
        </h2>
        <p className="text-slate-600 text-sm mt-1">
          Dışarıdan erişmek isteyen öğrenciler veya arkadaşların telefon kamerasıyla bu QR kodu okutarak doğrudan giriş yapabilir.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Live QR Generator */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 flex flex-col items-center text-center space-y-5">
          <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <canvas ref={canvasRef} className="block mx-auto" aria-label="Erişim QR Kodu" />
          </div>

          {qrError && (
            <p className="text-xs text-rose-600 font-medium">{qrError}</p>
          )}

          <div className="w-full space-y-2 text-left">
            <label htmlFor="qr-url-input" className="block text-xs font-semibold text-slate-700">
              QR Koda Dönüştürülecek Bağlantı (URL)
            </label>
            <input
              id="qr-url-input"
              type="url"
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="https://kullaniciadi.github.io/depo-adi/"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
          </div>

          <div className="w-full grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Kopyalandı' : 'Linki Kopyala'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadQr}
              className="min-h-[46px] px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>QR İndir (PNG)</span>
            </button>
          </div>

          <div className="w-full pt-3 border-t border-slate-100 text-xs text-slate-600 flex items-center justify-center gap-2">
            <Smartphone className="w-4 h-4 text-blue-600 shrink-0" />
            <span>
              Dışarıdan bağlananlar için giriş şifresi: <strong className="font-mono text-slate-900">1</strong>
            </span>
          </div>
        </div>

        {/* Right: Classroom & GitHub Pages Instructions */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <QrCode className="w-5 h-5 text-blue-600" />
              <h3 className="font-display font-bold text-lg text-slate-900">
                Dışarıdan Telefonla Erişim Nasıl Çalışır?
              </h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Bu uygulama mobil tarayıcılar için özel dokunmatik butonlar ve alt menüyle tasarlanmıştır. Sınıf tahtasına yansıttığınızda veya çıktısını aldığınızda öğrenciler kamerayı QR koda tutarak kendi kullanıcı adlarını ve <strong className="text-slate-900">1</strong> şifresini girip hemen derslere ve oyunlara katılabilir.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    setTargetUrl(window.location.href);
                  }
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Mevcut Sayfa Adresini Kullan</span>
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Github className="w-5 h-5 text-slate-900" />
              <h3 className="font-display font-bold text-lg text-slate-900">
                GitHub Pages ile Ücretsiz Yayınlama Adımları
              </h3>
            </div>
            <ol className="space-y-3 text-sm text-slate-700">
              <li className="flex gap-3">
                <span className="font-mono font-bold text-blue-600 tabular-nums">01.</span>
                <span>
                  Projeyi <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">npm run build</code> komutuyla derlediğinizde oluşan <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">dist</code> klasöründeki <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">index.html</code> ve <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">assets</code> dosyalarını GitHub deponuza yükleyin.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-blue-600 tabular-nums">02.</span>
                <span>
                  GitHub deponuzda <strong>Settings &rarr; Pages</strong> bölümüne girip kaynak dalı (ör. <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">main</code>) seçin ve kaydedin.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-blue-600 tabular-nums">03.</span>
                <span>
                  Size verilen <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">github.io</code> bağlantısını sol taraftaki URL kutusuna yapıştırıp QR kodunu indirin.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
