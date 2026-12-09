import { useState } from 'react';
import type { CurriculumUnit } from '../data/curriculum';

interface UnitDiagramProps {
  type: CurriculumUnit['diagramType'];
}

export function UnitDiagram({ type }: UnitDiagramProps) {
  const [activeNode, setActiveNode] = useState(0);

  if (type === 'design-cycle') {
    const steps = [
      { title: '1. Sorun Belirleme', desc: 'Günlük yaşamdaki ihtiyacı ve problemi netleştirme.' },
      { title: '2. Araştırma', desc: 'Mevcut çözümleri, kullanıcı beklentilerini ve malzemeleri inceleme.' },
      { title: '3. Fikir Geliştirme', desc: 'Beyin fırtınası ve hızlı eskizlerle alternatifler üretme.' },
      { title: '4. Teknik Çizim', desc: 'Ölçülü ön, üst ve yan görünüşleri hazırlama.' },
      { title: '5. Prototip Yapımı', desc: 'Ürünün test edilebilir ilk fiziksel veya dijital modelini kurma.' },
      { title: '6. Test ve İyileştirme', desc: 'Modeli deneyip eksikleri düzelterek son haline getirme.' },
    ];
    return (
      <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h4 className="font-display font-semibold text-base text-white">
            İnteraktif 6 Adımlı Tasarım Döngüsü
          </h4>
          <span className="text-xs font-mono text-blue-300 tabular-nums">
            Adım {activeNode + 1}/6
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4">
          {steps.map((step, idx) => (
            <button
              key={step.title}
              type="button"
              onClick={() => setActiveNode(idx)}
              className={`min-h-[44px] px-3 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                activeNode === idx
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {step.title}
            </button>
          ))}
        </div>
        <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4">
          <p className="font-display font-semibold text-sm text-amber-300 mb-1">
            {steps[activeNode].title}
          </p>
          <p className="text-sm text-slate-200 leading-relaxed">{steps[activeNode].desc}</p>
        </div>
      </div>
    );
  }

  if (type === 'ergonomics') {
    const zones = [
      { label: 'Göz Hizası', detail: 'Ekran üst kenarı göz hizasında olmalı, boyun eğilmemelidir.' },
      { label: '90° Dirsek Açısı', detail: 'Klavye ve fare kullanımında ön kol yere paralel olmalıdır.' },
      { label: 'Bel Desteği', detail: 'Sandalye sırtlığı bel boşluğunu kavrayarak omurgayı desteklemelidir.' },
      { label: 'Ayak Teması', detail: 'Ayaklar yere tam basmalı, dizler 90 derece açıda durmalıdır.' },
    ];
    return (
      <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <svg viewBox="0 0 220 180" className="w-48 h-40 shrink-0" aria-label="Ergonomik oturuş diyagramı">
            <rect x="10" y="150" width="200" height="8" rx="4" fill="#334155" />
            {/* Desk */}
            <rect x="120" y="92" width="76" height="8" rx="3" fill="#64748B" />
            <rect x="172" y="100" width="8" height="50" fill="#475569" />
            {/* Monitor */}
            <rect x="148" y="42" width="38" height="28" rx="4" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.5" />
            <rect x="163" y="70" width="8" height="22" fill="#64748B" />
            {/* Chair */}
            <path d="M52 60 L52 114 L94 114" fill="none" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="72" y1="114" x2="72" y2="150" stroke="#94A3B8" strokeWidth="5" />
            {/* Person silhouette */}
            <circle cx="72" cy="44" r="13" fill="#FBBF24" />
            <path d="M72 60 L72 104 L106 104 L110 144" fill="none" stroke="#3B82F6" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M74 72 L106 88 L138 88" fill="none" stroke="#60A5FA" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            {/* Hotspot rings */}
            <circle cx="148" cy="48" r="6" fill={activeNode === 0 ? '#10B981' : '#38BDF8'} className="cursor-pointer" onClick={() => setActiveNode(0)} />
            <circle cx="110" cy="88" r="6" fill={activeNode === 1 ? '#10B981' : '#38BDF8'} className="cursor-pointer" onClick={() => setActiveNode(1)} />
            <circle cx="64" cy="90" r="6" fill={activeNode === 2 ? '#10B981' : '#38BDF8'} className="cursor-pointer" onClick={() => setActiveNode(2)} />
            <circle cx="110" cy="144" r="6" fill={activeNode === 3 ? '#10B981' : '#38BDF8'} className="cursor-pointer" onClick={() => setActiveNode(3)} />
          </svg>
          <div className="flex-1 w-full space-y-2">
            <p className="text-xs font-medium text-blue-300">Noktalara dokunarak inceleyin</p>
            <div className="grid grid-cols-2 gap-2">
              {zones.map((z, idx) => (
                <button
                  key={z.label}
                  type="button"
                  onClick={() => setActiveNode(idx)}
                  className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                    activeNode === idx ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {z.label}
                </button>
              ))}
            </div>
            <p className="text-sm text-slate-200 pt-1">{zones[activeNode].detail}</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'machines') {
    const machines = [
      { name: 'Kaldıraç', formula: 'Kuvvet × Kuvvet Kolu = Yük × Yük Kolu', example: 'Makas, el arabası, tahterevalli' },
      { name: 'Sabit Makara', formula: 'F = P (Kuvvetin yönünü değiştirir)', example: 'Bayrak direği, kuyu çıkrığı' },
      { name: 'Eğik Düzlem', formula: 'F × L = P × h (Yoldan kayıp, kuvvetten kazanç)', example: 'Engelli rampası, vidalar' },
      { name: 'Dişli Çarklar', formula: 'n1 × r1 = n2 × r2 (Hız ve yön aktarımı)', example: 'Bisiklet vitesi, mekanik saatler' },
    ];
    return (
      <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6">
        <h4 className="font-display font-semibold text-base mb-3">Mekanizma Referans Kartı</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
          {machines.map((m, idx) => (
            <button
              key={m.name}
              type="button"
              onClick={() => setActiveNode(idx)}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                activeNode === idx ? 'bg-amber-500 text-slate-950 font-semibold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>
        <div className="bg-slate-800 rounded-xl p-4 space-y-1.5">
          <p className="font-mono text-xs sm:text-sm text-amber-300">{machines[activeNode].formula}</p>
          <p className="text-sm text-slate-200">Örnekler: {machines[activeNode].example}</p>
        </div>
      </div>
    );
  }

  // Innovation / default interactive diagram
  const items = [
    { label: 'Patent', desc: 'Yeni ve sanayiye uygulanabilir teknik buluşu 20 yıla kadar korur.' },
    { label: 'Faydalı Model', desc: 'Küçük ve orta ölçekli yenilikçi buluşları daha hızlı şekilde 10 yıl korur.' },
    { label: 'Marka Tescili', desc: 'Ürün veya firmanın adını, logosunu ve ayırt edici işaretini korur.' },
    { label: 'Tasarım Tescili', desc: 'Ürünün özgün dış görünümünü, biçimini ve çizgilerini korur.' },
  ];
  return (
    <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6">
      <h4 className="font-display font-semibold text-base mb-3">Fikri ve Sınai Mülkiyet Rehberi</h4>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {items.map((item, idx) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setActiveNode(idx)}
            className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              activeNode === idx ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="text-sm text-slate-200 bg-slate-800 rounded-xl p-4 leading-relaxed">
        {items[activeNode].desc}
      </p>
    </div>
  );
}
