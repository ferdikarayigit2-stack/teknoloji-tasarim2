import { useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, Clock, HelpCircle, Lightbulb, XCircle } from 'lucide-react';
import { CURRICULUM_UNITS, type CurriculumUnit, type UnitCategory } from '../data/curriculum';
import { APP_IMAGES } from '../data/assets';
import { SafeImage } from './SafeImage';
import { UnitDiagram } from './UnitDiagram';

interface CurriculumHubProps {
  completedUnits: string[];
  onCompleteUnit: (unitId: string) => void;
  onNavigateTab: (tab: 'activities' | 'games') => void;
}

const CATEGORIES: Array<'Tümü' | UnitCategory> = ['Tümü', 'Tasarım', 'Mühendislik', 'Dijital', 'Girişim'];

export function CurriculumHub({
  completedUnits,
  onCompleteUnit,
  onNavigateTab,
}: CurriculumHubProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Tümü' | UnitCategory>('Tümü');
  const [activeUnit, setActiveUnit] = useState<CurriculumUnit | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checkedAnswer, setCheckedAnswer] = useState(false);

  const filteredUnits =
    selectedCategory === 'Tümü'
      ? CURRICULUM_UNITS
      : CURRICULUM_UNITS.filter((unit) => unit.category === selectedCategory);

  const openUnit = (unit: CurriculumUnit) => {
    setActiveUnit(unit);
    setSelectedOption(null);
    setCheckedAnswer(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeUnit) {
    const isCorrect = selectedOption === activeUnit.miniCheck.correctIndex;
    const isCompleted = completedUnits.includes(activeUnit.id);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveUnit(null)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 font-medium text-sm transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Tüm Konulara Dön</span>
          </button>

          <div className="text-xs text-slate-500 flex items-center gap-2">
            <span>Ünite {activeUnit.number}</span>
            <span aria-hidden="true">·</span>
            <span>{activeUnit.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{activeUnit.readMinutes} dk okuma</span>
          </div>
        </div>

        <article className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
          {activeUnit.imageKey ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-b border-slate-200">
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <p className="text-xs font-medium text-blue-600 mb-2">
                  Ünite {activeUnit.number} · {activeUnit.gradeInfo}
                </p>
                <h2
                  className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  {activeUnit.title}
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">{activeUnit.summary}</p>
              </div>
              <div className="lg:col-span-5 min-h-[220px] bg-slate-100">
                <SafeImage
                  src={APP_IMAGES[activeUnit.imageKey]}
                  alt={activeUnit.title}
                  fallbackTitle={activeUnit.title}
                  className="w-full h-full object-cover lg:h-full"
                />
              </div>
            </div>
          ) : (
            <div className="p-6 sm:p-8 lg:p-10 border-b border-slate-200">
              <p className="text-xs font-medium text-blue-600 mb-2">
                Ünite {activeUnit.number} · {activeUnit.gradeInfo}
              </p>
              <h2
                className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                {activeUnit.title}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed max-w-3xl">
                {activeUnit.summary}
              </p>
            </div>
          )}

          <div className="p-6 sm:p-8 lg:p-10 space-y-10">
            {/* Interactive Diagram */}
            {!activeUnit.imageKey && <UnitDiagram type={activeUnit.diagramType} />}

            {/* Key Terms */}
            <section>
              <h3 className="font-display font-semibold text-lg text-slate-900 mb-4">
                Temel Kavramlar Sözlüğü
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeUnit.keyTerms.map((item) => (
                  <div
                    key={item.term}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200"
                  >
                    <h4 className="font-display font-semibold text-base text-slate-900 mb-1">
                      {item.term}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.definition}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Lesson Sections */}
            <section className="space-y-8">
              {activeUnit.sections.map((section, idx) => (
                <div key={section.heading} className="pt-6 border-t border-slate-100 first:pt-0 first:border-t-0">
                  <h3 className="font-display font-semibold text-xl text-slate-900 mb-3">
                    0{idx + 1}. {section.heading}
                  </h3>
                  <p className="text-slate-700 text-base leading-relaxed mb-4 max-w-3xl">
                    {section.body}
                  </p>
                  <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-4 mb-4">
                    <div className="flex items-start gap-2.5">
                      <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-slate-900 mb-0.5">Günlük Yaşam Örneği</p>
                        <p className="text-sm text-slate-700 leading-relaxed">{section.example}</p>
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {section.takeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Unit Mini Check */}
            <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-2 text-slate-900 font-display font-semibold text-lg">
                  <HelpCircle className="w-5 h-5 text-blue-600" />
                  <span>Konu Pekiştirme Sorusu</span>
                </div>
                {isCompleted && (
                  <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Ünite Tamamlandı
                  </span>
                )}
              </div>

              <p className="text-slate-800 font-medium text-base mb-4">
                {activeUnit.miniCheck.question}
              </p>

              <div className="space-y-2.5 mb-4">
                {activeUnit.miniCheck.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const showRight = checkedAnswer && idx === activeUnit.miniCheck.correctIndex;
                  const showWrong = checkedAnswer && isSelected && !isCorrect;

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setSelectedOption(idx);
                        setCheckedAnswer(false);
                      }}
                      className={`w-full min-h-[48px] px-4 py-3 rounded-xl text-left text-sm font-medium border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        showRight
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          : showWrong
                          ? 'bg-rose-50 border-rose-500 text-rose-900'
                          : isSelected
                          ? 'bg-blue-50 border-blue-600 text-blue-900'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{opt}</span>
                      {showRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                      {showWrong && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={() => {
                    setCheckedAnswer(true);
                    if (selectedOption === activeUnit.miniCheck.correctIndex) {
                      onCompleteUnit(activeUnit.id);
                    }
                  }}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-semibold text-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Cevabı Kontrol Et
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigateTab('activities')}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-sm font-medium transition-colors cursor-pointer"
                  >
                    Etkinliklere Geç
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('games')}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-sm font-medium transition-colors cursor-pointer"
                  >
                    Oyun Oyna
                  </button>
                </div>
              </div>

              {checkedAnswer && (
                <div
                  className={`mt-4 p-4 rounded-xl text-sm ${
                    isCorrect
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border border-amber-200 text-amber-900'
                  }`}
                >
                  <p className="font-semibold mb-1">
                    {isCorrect ? 'Harika! Doğru yanıt.' : 'Tekrar deneyebilirsin.'}
                  </p>
                  <p>{activeUnit.miniCheck.explanation}</p>
                </div>
              )}
            </section>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Tüm Konular ve Üniteler
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Teknoloji ve Tasarım müfredatının tüm temalarını adım adım inceleyin.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Units Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredUnits.map((unit) => {
          const isCompleted = completedUnits.includes(unit.id);
          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => openUnit(unit)}
              className="group bg-white border border-slate-200 hover:border-blue-400 rounded-2xl overflow-hidden text-left transition-all flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div>
                {unit.imageKey ? (
                  <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                    <SafeImage
                      src={APP_IMAGES[unit.imageKey]}
                      alt={unit.title}
                      fallbackTitle={unit.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="h-28 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-5 flex items-end justify-between text-white">
                    <span className="font-mono text-2xl font-semibold text-blue-300 tabular-nums">
                      {unit.number}
                    </span>
                    <BookOpen className="w-6 h-6 text-slate-300" />
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                    <span>
                      Ünite {unit.number} · {unit.category}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {unit.readMinutes} dk
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors mb-2 leading-snug">
                    {unit.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {unit.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                {isCompleted ? (
                  <span className="text-emerald-700 inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Tamamlandı
                  </span>
                ) : (
                  <span className="text-slate-500">{unit.gradeInfo}</span>
                )}
                <span className="text-blue-600 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  Konuyu Aç
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
