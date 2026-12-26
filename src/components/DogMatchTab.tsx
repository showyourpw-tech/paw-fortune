import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { ELEMENT_META, UI_COPY } from '../data/sajuContent';
import type { DogMatchResult, Language } from '../types/saju';
import { calculateDogMatch } from '../utils/sajuEngine';

const MATCH_IMG_SRC = '/src/assets/images/match_two_pups_1798288243279.jpg';

interface DogMatchTabProps {
  lang: Language;
}

export function DogMatchTab({ lang }: DogMatchTabProps) {
  const [dogAName, setDogAName] = useState('');
  const [dogADate, setDogADate] = useState('');
  const [dogBName, setDogBName] = useState('');
  const [dogBDate, setDogBDate] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<DogMatchResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!dogAName.trim() || !dogADate || !dogBName.trim() || !dogBDate) {
      setErrorMsg(UI_COPY.errMatchRequired[lang]);
      return;
    }
    setErrorMsg('');
    setResult(
      calculateDogMatch({
        dogAName: dogAName.trim(),
        dogADate,
        dogBName: dogBName.trim(),
        dogBDate,
      })
    );
  };

  const handleCopyMatch = async () => {
    if (!result) return;
    const summary =
      lang === 'ko'
        ? `[멍사주 멍멍이 궁합] ${result.dogAName} × ${result.dogBName} 케미 점수 ${result.score}점!\n"${result.title.ko}"\n${result.summary.ko}\n추천 놀이: ${result.playRecommendations[0].ko}`
        : `[Paw & Fortune Pup Match] ${result.dogAName} × ${result.dogBName}: ${result.score}/100!\n"${result.title.en}"\n${result.summary.en}\nRecommended Play: ${result.playRecommendations[0].en}`;
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = summary;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 pt-6 pb-24 sm:px-6 md:py-10 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Intro + Botanical Two-Pup Illustration */}
        <div className="lg:col-span-5">
          <h1 className="font-editorial text-2xl font-semibold text-[#3A2F2A] sm:text-3xl [text-wrap:balance]">
            {UI_COPY.matchHeroTitle[lang]}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#70625A]">
            {UI_COPY.matchHeroSub[lang]}
          </p>

          <figure className="mt-6 overflow-hidden rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA]">
            {!imgFailed ? (
              <img
                src={MATCH_IMG_SRC}
                alt={
                  lang === 'ko'
                    ? '정원 길에서 코를 맞대고 반갑게 인사하는 웰시코기와 비숑 프리제 보태니컬 일러스트'
                    : 'Botanical watercolor illustration of a Welsh Corgi and Bichon Frise gently touching noses on a garden path'
                }
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="aspect-[16/9] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[16/9] items-center justify-center bg-[#EFECE4] p-6 text-center">
                <span className="font-editorial text-xl text-[#3A2F2A]">
                  {UI_COPY.matchHeroTitle[lang]}
                </span>
              </div>
            )}
          </figure>
        </div>

        {/* Two-Dog Input Form + Result */}
        <div className="space-y-6 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Dog A */}
              <div className="space-y-4">
                <p className="text-sm font-semibold text-[#D97757]">
                  01. {UI_COPY.dogALabel[lang]}
                </p>
                <div>
                  <label
                    htmlFor="match-dog-a-name"
                    className="block text-xs font-medium text-[#70625A]"
                  >
                    {UI_COPY.dogNameLabel[lang]}
                  </label>
                  <input
                    id="match-dog-a-name"
                    type="text"
                    maxLength={20}
                    value={dogAName}
                    onChange={(e) => {
                      setDogAName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={lang === 'ko' ? '예: 보리' : 'e.g. Bori'}
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2]/70 px-3.5 py-2 text-sm text-[#3A2F2A] focus:border-[#D97757] focus:bg-[#FDFCFA] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="match-dog-a-date"
                    className="block text-xs font-medium text-[#70625A]"
                  >
                    {UI_COPY.birthDateLabel[lang]}
                  </label>
                  <input
                    id="match-dog-a-date"
                    type="date"
                    value={dogADate}
                    onChange={(e) => {
                      setDogADate(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2]/70 px-3.5 py-2 text-sm text-[#3A2F2A] tabular-nums focus:border-[#D97757] focus:bg-[#FDFCFA] focus:outline-none"
                  />
                </div>
              </div>

              {/* Dog B */}
              <div className="space-y-4 border-t border-[#3A2F2A]/8 pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                <p className="text-sm font-semibold text-[#6D8468]">
                  02. {UI_COPY.dogBLabel[lang]}
                </p>
                <div>
                  <label
                    htmlFor="match-dog-b-name"
                    className="block text-xs font-medium text-[#70625A]"
                  >
                    {UI_COPY.dogNameLabel[lang]}
                  </label>
                  <input
                    id="match-dog-b-name"
                    type="text"
                    maxLength={20}
                    value={dogBName}
                    onChange={(e) => {
                      setDogBName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={lang === 'ko' ? '예: 두부' : 'e.g. Mochi'}
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2]/70 px-3.5 py-2 text-sm text-[#3A2F2A] focus:border-[#D97757] focus:bg-[#FDFCFA] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="match-dog-b-date"
                    className="block text-xs font-medium text-[#70625A]"
                  >
                    {UI_COPY.birthDateLabel[lang]}
                  </label>
                  <input
                    id="match-dog-b-date"
                    type="date"
                    value={dogBDate}
                    onChange={(e) => {
                      setDogBDate(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2]/70 px-3.5 py-2 text-sm text-[#3A2F2A] tabular-nums focus:border-[#D97757] focus:bg-[#FDFCFA] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="mt-5 rounded-xl border border-[#D97757]/40 bg-[#F9EDE8] px-4 py-3 text-sm font-medium text-[#9F3F20]"
              >
                {errorMsg}
              </p>
            )}

            <div className="mt-6">
              <button
                type="submit"
                className="flex min-h-[50px] w-full items-center justify-center rounded-2xl bg-[#D97757] px-6 py-3 text-sm font-semibold text-[#FDFCFA] transition-colors hover:bg-[#C26040] cursor-pointer"
              >
                {UI_COPY.matchSubmit[lang]}
              </button>
            </div>
          </form>

          {/* Match Result Card */}
          {result && (
            <section
              data-testid="dog-match-result"
              className="rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#3A2F2A]/8 pb-5">
                <div>
                  <p className="text-xs font-medium text-[#70625A]">
                    <span>{result.dogAName}</span>
                    <span className="mx-1.5">
                      ({lang === 'ko'
                        ? ELEMENT_META[result.dogAElement].ko
                        : ELEMENT_META[result.dogAElement].en})
                    </span>
                    <span aria-hidden="true">×</span>
                    <span className="ml-1.5">{result.dogBName}</span>
                    <span className="ml-1.5">
                      ({lang === 'ko'
                        ? ELEMENT_META[result.dogBElement].ko
                        : ELEMENT_META[result.dogBElement].en})
                    </span>
                  </p>
                  <h2 className="font-editorial mt-1.5 text-xl font-semibold text-[#3A2F2A] sm:text-2xl [text-wrap:balance]">
                    {result.title[lang]}
                  </h2>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-editorial text-4xl font-bold text-[#D97757] tabular-nums">
                    {result.score}
                  </span>
                  <span className="ml-1 text-sm font-medium text-[#70625A]">
                    {lang === 'ko' ? '점' : '/ 100'}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-[#3A2F2A]">
                {result.summary[lang]}
              </p>

              <div className="mt-6 border-t border-[#3A2F2A]/8 pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-[#70625A]">
                  {UI_COPY.matchPlaysHeading[lang]}
                </h3>
                <ol className="mt-3 space-y-2.5">
                  {result.playRecommendations.map((play, idx) => (
                    <li key={idx} className="flex items-baseline gap-3 text-[15px] text-[#3A2F2A]">
                      <span className="font-editorial text-sm font-semibold text-[#6D8468] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{play[lang]}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#3A2F2A]/8 pt-5">
                <p className="text-xs text-[#70625A]">{UI_COPY.disclaimer[lang]}</p>
                <button
                  type="button"
                  onClick={handleCopyMatch}
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2] px-4 py-2 text-xs font-semibold text-[#3A2F2A] transition-colors hover:border-[#D97757]/50 hover:text-[#D97757] whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#6D8468]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copied ? UI_COPY.copiedToast[lang] : UI_COPY.matchCopyBtn[lang]}
                  </span>
                </button>
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}
