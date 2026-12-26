import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  Eye,
  Link2,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ELEMENT_META, UI_COPY } from '../data/sajuContent';
import type { Language, SajuReport } from '../types/saju';
import {
  downloadFortuneCardPng,
  renderFortuneCardToCanvas,
} from '../utils/cardCanvas';
import {
  encodeProfileToQuery,
  formatReportTextSummary,
} from '../utils/sajuEngine';

interface SajuReportViewProps {
  report: SajuReport;
  lang: Language;
  photoDataUrl: string | null;
  onEdit: () => void;
}

export function SajuReportView({
  report,
  lang,
  photoDataUrl,
  onEdit,
}: SajuReportViewProps) {
  const [feedback, setFeedback] = useState<'link' | 'summary' | 'png' | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [savingPng, setSavingPng] = useState(false);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);

  const domMeta = ELEMENT_META[report.dominantElement];
  const balMeta = ELEMENT_META[report.balancingElement];

  useEffect(() => {
    if (!previewOpen || !previewCanvasRef.current) return;
    renderFortuneCardToCanvas(previewCanvasRef.current, report, lang, photoDataUrl).catch(
      () => {
        // Canvas rendering fallback handled internally
      }
    );
  }, [previewOpen, report, lang, photoDataUrl]);

  const showTempFeedback = (type: 'link' | 'summary' | 'png') => {
    setFeedback(type);
    window.setTimeout(() => {
      setFeedback((curr) => (curr === type ? null : curr));
    }, 2400);
  };

  const handleDownloadPng = async () => {
    setSavingPng(true);
    try {
      await downloadFortuneCardPng(report, lang, photoDataUrl);
      showTempFeedback('png');
    } finally {
      setSavingPng(false);
    }
  };

  const handleCopyLink = async () => {
    const query = encodeProfileToQuery(report.profile, lang);
    const shareUrl = `${window.location.origin}${window.location.pathname}?${query}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = shareUrl;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    showTempFeedback('link');
  };

  const handleCopySummary = async () => {
    const text = formatReportTextSummary(report, lang);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    showTempFeedback('summary');
  };

  const genderText =
    lang === 'ko'
      ? report.profile.gender === 'male'
        ? '남아'
        : '여아'
      : report.profile.gender === 'male'
        ? 'Boy'
        : 'Girl';
  const neuteredText = report.profile.neutered
    ? lang === 'ko'
      ? '중성화 완료'
      : 'Neutered'
    : null;
  const dateLabel = report.profile.isAdoptionDate
    ? lang === 'ko'
      ? `가족이 된 날 ${report.profile.date}`
      : `Gotcha Day ${report.profile.date}`
    : report.profile.date;

  const pillarsLine =
    lang === 'ko'
      ? `${report.pillars.year.labelKo}년 · ${report.pillars.month.labelKo}월 · ${report.pillars.day.labelKo}일${
          report.pillars.hour ? ` · ${report.pillars.hour.labelKo}시` : ''
        }`
      : `${report.pillars.year.labelEn} · ${report.pillars.month.labelEn} · ${report.pillars.day.labelEn}${
          report.pillars.hour ? ` · ${report.pillars.hour.labelEn}` : ''
        }`;

  return (
    <article className="mx-auto max-w-5xl px-4 pt-6 pb-24 sm:px-6 md:py-10 lg:px-8">
      {/* Top Back Action */}
      <div className="mb-5 flex items-center justify-between">
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#70625A] transition-colors hover:text-[#3A2F2A] whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{UI_COPY.reportBackToEdit[lang]}</span>
        </button>

        <span className="text-xs text-[#70625A] tabular-nums">
          {report.todayFortune.dateKey}
        </span>
      </div>

      {/* Main Editorial Header Card */}
      <section className="rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA] p-6 sm:p-9">
        <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left sm:gap-8">
          {/* Circular Portrait or Botanical Element Crest */}
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#D97757] bg-[#F7F6F2] sm:h-28 sm:w-28">
            {photoDataUrl ? (
              <img
                src={photoDataUrl}
                alt={`${report.profile.name} portrait`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center">
                <span className="font-editorial text-3xl font-semibold text-[#3A2F2A]">
                  {domMeta.hanja}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[#70625A]">
                  {lang === 'ko' ? `${domMeta.ko} 기운` : domMeta.en}
                </span>
              </div>
            )}
          </div>

          <div className="mt-5 min-w-0 flex-1 sm:mt-0">
            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium text-[#70625A] sm:justify-start">
              <span>{report.breedDisplay[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{genderText}</span>
              {neuteredText && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{neuteredText}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{dateLabel}</span>
            </div>

            <h1 className="font-editorial mt-2 text-2xl font-semibold leading-snug text-[#3A2F2A] sm:text-3xl [text-wrap:balance]">
              <span className="text-[#D97757]">{report.profile.name}</span>
              <span className="mx-2 text-[#3A2F2A]/25" aria-hidden="true">
                |
              </span>
              <span>{report.oneLineTitle[lang]}</span>
            </h1>

            <p className="mt-2.5 text-xs text-[#70625A]">{pillarsLine}</p>
          </div>
        </div>

        {/* Share & Save Action Strip */}
        <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#3A2F2A]/8 pt-6">
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={savingPng}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D97757] px-5 py-2.5 text-sm font-semibold text-[#FDFCFA] transition-colors hover:bg-[#C26040] disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            {feedback === 'png' ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Download className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {feedback === 'png' ? UI_COPY.savedToast[lang] : UI_COPY.saveCardPng[lang]}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2] px-4 py-2.5 text-sm font-medium text-[#3A2F2A] transition-colors hover:border-[#D97757]/50 hover:text-[#D97757] whitespace-nowrap cursor-pointer"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>{UI_COPY.previewCard[lang]}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#3A2F2A]/15 bg-[#FDFCFA] px-4 py-2.5 text-sm font-medium text-[#3A2F2A] transition-colors hover:border-[#3A2F2A]/35 whitespace-nowrap cursor-pointer"
          >
            {feedback === 'link' ? (
              <Check className="h-4 w-4 text-[#6D8468]" aria-hidden="true" />
            ) : (
              <Link2 className="h-4 w-4 text-[#70625A]" aria-hidden="true" />
            )}
            <span>
              {feedback === 'link' ? UI_COPY.copiedToast[lang] : UI_COPY.copyLink[lang]}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#3A2F2A]/15 bg-[#FDFCFA] px-4 py-2.5 text-sm font-medium text-[#3A2F2A] transition-colors hover:border-[#3A2F2A]/35 whitespace-nowrap cursor-pointer"
          >
            {feedback === 'summary' ? (
              <Check className="h-4 w-4 text-[#6D8468]" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-[#70625A]" aria-hidden="true" />
            )}
            <span>
              {feedback === 'summary'
                ? UI_COPY.copiedToast[lang]
                : UI_COPY.copySummary[lang]}
            </span>
          </button>
        </div>
      </section>

      {/* Main 2-Column Editorial Content Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column (7 cols): Five Elements + Personality + Owner Match */}
        <div className="space-y-6 lg:col-span-7">
          {/* Five Elements Mini Bar Graph */}
          <section className="rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA] p-6 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-editorial text-xl font-semibold text-[#3A2F2A]">
                {UI_COPY.sectionElements[lang]}
              </h2>
              <p className="text-xs text-[#70625A]">
                {UI_COPY.dominantLabel[lang]}{' '}
                <strong className="font-semibold text-[#3A2F2A]">
                  {lang === 'ko' ? `${domMeta.ko}(${domMeta.hanja})` : domMeta.en}
                </strong>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                {UI_COPY.balancingLabel[lang]}{' '}
                <strong className="font-semibold text-[#3A2F2A]">
                  {lang === 'ko' ? `${balMeta.ko}(${balMeta.hanja})` : balMeta.en}
                </strong>
              </p>
            </div>

            <div className="mt-5 space-y-3.5" data-testid="five-elements-bars">
              {report.elements.map((item) => {
                const meta = ELEMENT_META[item.element];
                const isDominant = item.element === report.dominantElement;
                return (
                  <div key={item.element} className="grid grid-cols-[84px_1fr_44px] items-center gap-3">
                    <div className="text-sm font-medium text-[#3A2F2A] whitespace-nowrap">
                      <span>{lang === 'ko' ? meta.ko : meta.en}</span>
                      <span className="ml-1 text-xs text-[#70625A]">{meta.hanja}</span>
                    </div>

                    <div
                      className="h-3 w-full overflow-hidden rounded-full bg-[#EFECE4]"
                      role="progressbar"
                      aria-label={lang === 'ko' ? `${meta.ko} 기운 비중` : `${meta.en} element share`}
                      aria-valuenow={item.percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.max(item.percent, 4)}%`,
                          backgroundColor: meta.barColor,
                        }}
                      />
                    </div>

                    <span
                      className={`text-right text-sm tabular-nums ${
                        isDominant ? 'font-bold text-[#D97757]' : 'font-medium text-[#3A2F2A]'
                      }`}
                    >
                      {item.percent}%
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="mt-5 border-t border-[#3A2F2A]/8 pt-4 text-sm leading-relaxed text-[#70625A]">
              {report.charmSummary[lang]}
            </p>
          </section>

          {/* Personality & Charm Points */}
          <section className="rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA] p-6 sm:p-7">
            <h2 className="font-editorial text-xl font-semibold text-[#3A2F2A]">
              {UI_COPY.sectionPersonality[lang]}
            </h2>

            <ol className="mt-4 divide-y divide-[#3A2F2A]/8">
              {report.personalityPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-4 py-3.5 first:pt-1 last:pb-0"
                >
                  <span className="font-editorial text-base font-semibold text-[#D97757] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <p className="text-[15px] leading-relaxed text-[#3A2F2A]">
                    {point[lang]}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Right Column (5 cols): Today's Walk & Treat Fortune + Lucky Color & Walk Time + Owner Match */}
        <div className="space-y-6 lg:col-span-5">
          {/* Today's Walk & Treat Fortune */}
          <section className="rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA] p-6 sm:p-7">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-editorial text-xl font-semibold text-[#3A2F2A]">
                {UI_COPY.sectionToday[lang]}
              </h2>
              <span className="text-sm font-semibold text-[#D97757] tabular-nums">
                {report.todayFortune.dailyScore}
                {lang === 'ko' ? '점' : '/100'}
              </span>
            </div>

            <div className="mt-5 divide-y divide-[#3A2F2A]/8">
              <div className="pb-4">
                <p className="text-xs font-semibold text-[#6D8468]">
                  {UI_COPY.walkLuckLabel[lang]}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#3A2F2A]">
                  {report.todayFortune.walkLuck[lang]}
                </p>
              </div>

              <div className="pt-4">
                <p className="text-xs font-semibold text-[#D97757]">
                  {UI_COPY.treatLuckLabel[lang]}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#3A2F2A]">
                  {report.todayFortune.treatLuck[lang]}
                </p>
              </div>
            </div>
          </section>

          {/* Lucky Color & Lucky Walk Time */}
          <section className="rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA] p-6 sm:p-7">
            <div className="divide-y divide-[#3A2F2A]/8">
              <div className="pb-5">
                <p className="text-xs font-medium text-[#70625A]">
                  {UI_COPY.luckyColorLabel[lang]}
                </p>
                <div className="mt-2.5 flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="h-9 w-9 shrink-0 rounded-full border border-[#3A2F2A]/15"
                    style={{ backgroundColor: report.luckyColor.hex }}
                  />
                  <div>
                    <p className="font-editorial text-lg font-semibold text-[#3A2F2A]">
                      {report.luckyColor.name[lang]}
                    </p>
                    <p className="text-xs text-[#70625A] tabular-nums">
                      {report.luckyColor.hex}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5">
                <p className="text-xs font-medium text-[#70625A]">
                  {UI_COPY.luckyWalkTimeLabel[lang]}
                </p>
                <p className="font-editorial mt-2 text-lg font-semibold text-[#3A2F2A]">
                  {report.luckyWalkTime[lang]}
                </p>
              </div>
            </div>
          </section>

          {/* Guardian x Dog Compatibility (Rendered when guardian birthday entered) */}
          {report.ownerMatch && (
            <section className="rounded-3xl border border-[#D97757]/25 bg-[#F9EDE8]/65 p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#9F4B2F]">
                    {report.ownerMatch.relationLabel[lang]}
                  </p>
                  <h2 className="font-editorial mt-1 text-xl font-semibold text-[#3A2F2A]">
                    {UI_COPY.sectionOwnerMatch[lang]}
                  </h2>
                </div>
                <div className="text-right">
                  <span className="font-editorial text-3xl font-bold text-[#D97757] tabular-nums">
                    {report.ownerMatch.score}
                  </span>
                  <span className="ml-1 text-sm font-medium text-[#70625A]">
                    {lang === 'ko' ? '점' : '/ 100'}
                  </span>
                </div>
              </div>

              <p className="mt-3.5 text-[15px] leading-relaxed text-[#3A2F2A]">
                {report.ownerMatch.oneLiner[lang]}
              </p>
            </section>
          )}
        </div>
      </div>

      {/* Bottom 3-Line Element-Tailored Play / Treat / Walk Tips Card */}
      <section className="mt-6 rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA] p-6 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-editorial text-xl font-semibold text-[#3A2F2A]">
            {UI_COPY.sectionTips[lang]}
          </h2>
          <span className="text-xs font-medium text-[#70625A]">
            {lang === 'ko'
              ? `${domMeta.ko}(${domMeta.hanja}) 기운 맞춤 가이드`
              : `${domMeta.en} Element Guide`}
          </span>
        </div>

        <dl className="mt-4 divide-y divide-[#3A2F2A]/8">
          <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[84px_1fr] sm:items-baseline sm:gap-4">
            <dt className="text-sm font-semibold text-[#D97757]">
              {UI_COPY.tipPlay[lang]}
            </dt>
            <dd className="text-[15px] leading-relaxed text-[#3A2F2A]">
              {report.tips.play[lang]}
            </dd>
          </div>

          <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[84px_1fr] sm:items-baseline sm:gap-4">
            <dt className="text-sm font-semibold text-[#6D8468]">
              {UI_COPY.tipTreat[lang]}
            </dt>
            <dd className="text-[15px] leading-relaxed text-[#3A2F2A]">
              {report.tips.treat[lang]}
            </dd>
          </div>

          <div className="grid grid-cols-1 gap-1 py-3 pb-1 sm:grid-cols-[84px_1fr] sm:items-baseline sm:gap-4">
            <dt className="text-sm font-semibold text-[#5B7C8D]">
              {UI_COPY.tipWalk[lang]}
            </dt>
            <dd className="text-[15px] leading-relaxed text-[#3A2F2A]">
              {report.tips.walk[lang]}
            </dd>
          </div>
        </dl>
      </section>

      {/* Required Entertainment Disclaimer */}
      <footer className="mt-8 text-center">
        <p className="text-xs leading-relaxed text-[#70625A]">
          {UI_COPY.disclaimer[lang]}
        </p>
      </footer>

      {/* Card Preview Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={UI_COPY.previewCard[lang]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A2F2A]/60 p-4 backdrop-blur-xs"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-[#3A2F2A]/15 bg-[#F7F6F2] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <h3 className="font-editorial text-lg font-semibold text-[#3A2F2A]">
                {UI_COPY.previewCard[lang]}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label={lang === 'ko' ? '미리보기 닫기' : 'Close preview'}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-[#70625A] transition-colors hover:bg-[#EFECE4] hover:text-[#3A2F2A] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto py-2">
              <canvas
                ref={previewCanvasRef}
                data-testid="fortune-card-canvas"
                className="max-h-[64dvh] w-auto rounded-2xl border border-[#3A2F2A]/10 shadow-sm"
              />
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={savingPng}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#D97757] px-5 py-3 text-sm font-semibold text-[#FDFCFA] transition-colors hover:bg-[#C26040] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.saveCardPng[lang]}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
