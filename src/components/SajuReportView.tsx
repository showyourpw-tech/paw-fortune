import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  Eye,
  Link2,
  RotateCcw,
  Send,
  Share2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ELEMENT_META, UI_COPY } from '../data/sajuContent';
import type { Language, SajuReport } from '../types/saju';
import {
  type GeneratedCardAsset,
  generateFortuneCardAsset,
  triggerAnchorDownload,
} from '../utils/cardCanvas';
import {
  encodeProfileToQuery,
  formatReportTextSummary,
  formatResultLinkShareText,
  formatSiteRecommendShareText,
} from '../utils/sajuEngine';
import {
  canSupportWebShareFiles,
  canUseNativeFileShare,
  isInAppBrowser,
} from '../utils/shareCard';

interface SajuReportViewProps {
  report: SajuReport;
  lang: Language;
  photoDataUrl: string | null;
  onEdit: () => void;
  onResetAll: () => void;
}

export function SajuReportView({
  report,
  lang,
  photoDataUrl,
  onEdit,
  onResetAll,
}: SajuReportViewProps) {
  const [feedback, setFeedback] = useState<
    'link' | 'summary' | 'recommend' | 'png' | 'shared' | null
  >(null);
  const [modalMode, setModalMode] = useState<'closed' | 'preview' | 'in-app-fallback'>('closed');
  const [cardAsset, setCardAsset] = useState<GeneratedCardAsset | null>(null);
  const [savingPng, setSavingPng] = useState(false);
  const [sharingPng, setSharingPng] = useState(false);
  const [supportsFileShare, setSupportsFileShare] = useState(false);

  const domMeta = ELEMENT_META[report.dominantElement];
  const balMeta = ELEMENT_META[report.balancingElement];

  useEffect(() => {
    setSupportsFileShare(canSupportWebShareFiles(typeof navigator !== 'undefined' ? navigator : undefined));
  }, []);

  // Reset cached generated PNG whenever report, language, or uploaded photo changes
  useEffect(() => {
    setCardAsset(null);
  }, [report, lang, photoDataUrl]);

  // Ensure card asset is generated when modal opens
  useEffect(() => {
    if (modalMode === 'closed' || cardAsset) return;
    let active = true;
    generateFortuneCardAsset(report, lang, photoDataUrl)
      .then((asset) => {
        if (active) setCardAsset(asset);
      })
      .catch(() => {
        // Ignore transient canvas failure
      });
    return () => {
      active = false;
    };
  }, [modalMode, cardAsset, report, lang, photoDataUrl]);

  const showTempFeedback = (type: 'link' | 'summary' | 'recommend' | 'png' | 'shared') => {
    setFeedback(type);
    window.setTimeout(() => {
      setFeedback((curr) => (curr === type ? null : curr));
    }, 2400);
  };

  const ensureCardAsset = async (): Promise<GeneratedCardAsset> => {
    if (cardAsset) return cardAsset;
    const generated = await generateFortuneCardAsset(report, lang, photoDataUrl);
    setCardAsset(generated);
    return generated;
  };

  const handleSavePng = async () => {
    setSavingPng(true);
    try {
      const asset = await ensureCardAsset();
      const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
      if (isInAppBrowser(ua)) {
        setModalMode('in-app-fallback');
        return;
      }
      try {
        triggerAnchorDownload(asset.dataUrl, asset.filename);
        showTempFeedback('png');
      } catch {
        setModalMode('in-app-fallback');
      }
    } finally {
      setSavingPng(false);
    }
  };

  const handleDirectDownloadFromModal = async () => {
    setSavingPng(true);
    try {
      const asset = await ensureCardAsset();
      triggerAnchorDownload(asset.dataUrl, asset.filename);
      showTempFeedback('png');
    } finally {
      setSavingPng(false);
    }
  };

  const handleNativeShare = async () => {
    setSharingPng(true);
    try {
      const asset = await ensureCardAsset();
      const nav = typeof navigator !== 'undefined' ? navigator : undefined;
      if (asset.file && canUseNativeFileShare(nav, asset.file) && nav?.share) {
        try {
          await nav.share({
            files: [asset.file],
            title:
              lang === 'ko'
                ? `${report.profile.name} 사주 카드 · 멍사주`
                : `${report.profile.name}'s Fortune Card · Paw & Fortune`,
            text: report.oneLineTitle[lang],
          });
          showTempFeedback('shared');
          return;
        } catch (err) {
          if (err instanceof Error && err.name === 'AbortError') {
            return;
          }
          // Fall through to long-press image modal if native share fails
        }
      }
      setModalMode('in-app-fallback');
    } finally {
      setSharingPng(false);
    }
  };

  const copyTextToClipboard = async (text: string) => {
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
  };

  const handleCopyResultLink = async () => {
    const query = encodeProfileToQuery(report.profile, lang);
    const shareUrl = `${window.location.origin}${window.location.pathname}?${query}`;
    const shareText = formatResultLinkShareText(report, shareUrl, lang);
    await copyTextToClipboard(shareText);
    showTempFeedback('link');
  };

  const handleCopySummary = async () => {
    const text = formatReportTextSummary(report, lang);
    await copyTextToClipboard(text);
    showTempFeedback('summary');
  };

  const handleRecommendSite = async () => {
    const text = formatSiteRecommendShareText(lang);
    await copyTextToClipboard(text);
    showTempFeedback('recommend');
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
    <article className="mx-auto max-w-5xl px-4 pt-6 pb-12 sm:px-6 md:py-10 lg:px-8">
      {/* Top Back & Reset Action Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#70625A] transition-colors hover:text-[#3A2F2A] whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{UI_COPY.reportBackToEdit[lang]}</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-[#70625A] tabular-nums sm:inline">
            {report.todayFortune.dateKey}
          </span>
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#3A2F2A]/12 bg-[#FDFCFA] px-3.5 py-2 text-xs font-medium text-[#70625A] transition-colors hover:border-[#D97757]/50 hover:text-[#3A2F2A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{UI_COPY.resetAllBtn[lang]}</span>
          </button>
        </div>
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

        {/* Separated Share Zones: 1) My Result Card & Link  2) Recommend Clean Blank Site */}
        <div className="mt-7 space-y-5 border-t border-[#3A2F2A]/8 pt-6">
          {/* Zone 1: My Result Card & Result Link Share */}
          <div>
            <p className="text-xs font-semibold text-[#70625A]">
              {UI_COPY.shareMyResultLabel[lang]}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleSavePng}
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

              {supportsFileShare && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  disabled={sharingPng}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D97757]/40 bg-[#F9EDE8] px-4 py-2.5 text-sm font-semibold text-[#9F3F20] transition-colors hover:border-[#D97757] hover:bg-[#F4E0D7] disabled:opacity-60 whitespace-nowrap cursor-pointer"
                >
                  {feedback === 'shared' ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {feedback === 'shared'
                      ? UI_COPY.sharedToast[lang]
                      : UI_COPY.shareCardNative[lang]}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setModalMode('preview')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2] px-4 py-2.5 text-sm font-medium text-[#3A2F2A] transition-colors hover:border-[#D97757]/50 hover:text-[#D97757] whitespace-nowrap cursor-pointer"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.previewCard[lang]}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyResultLink}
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
          </div>

          {/* Zone 2: Recommend Clean Blank Site (https://paw.showyourpw.com) */}
          <div className="flex flex-col gap-3 border-t border-[#3A2F2A]/8 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-[#6D8468]">
                {UI_COPY.recommendSiteLabel[lang]}
              </p>
              <p className="mt-0.5 text-xs text-[#70625A]">
                {UI_COPY.recommendSiteHint[lang]}
              </p>
            </div>

            <button
              type="button"
              onClick={handleRecommendSite}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#6D8468]/35 bg-[#EEF2EC]/70 px-4 py-2 text-sm font-medium text-[#3A2F2A] transition-colors hover:border-[#6D8468] hover:bg-[#EEF2EC] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {feedback === 'recommend' ? (
                <Check className="h-4 w-4 text-[#6D8468]" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4 text-[#6D8468]" aria-hidden="true" />
              )}
              <span>
                {feedback === 'recommend'
                  ? UI_COPY.recommendedToast[lang]
                  : UI_COPY.recommendSiteBtn[lang]}
              </span>
            </button>
          </div>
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

      {/* Card Preview & Mobile In-App Fallback Modal */}
      {modalMode !== 'closed' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            modalMode === 'in-app-fallback'
              ? UI_COPY.inAppSaveTitle[lang]
              : UI_COPY.previewCard[lang]
          }
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A2F2A]/60 p-4 backdrop-blur-xs"
          onClick={() => setModalMode('closed')}
        >
          <div
            className="flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-[#3A2F2A]/15 bg-[#F7F6F2] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <h3 className="font-editorial text-lg font-semibold text-[#3A2F2A]">
                {modalMode === 'in-app-fallback'
                  ? UI_COPY.inAppSaveTitle[lang]
                  : UI_COPY.previewCard[lang]}
              </h3>
              <button
                type="button"
                onClick={() => setModalMode('closed')}
                aria-label={lang === 'ko' ? '미리보기 닫기' : 'Close preview'}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-[#70625A] transition-colors hover:bg-[#EFECE4] hover:text-[#3A2F2A] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p
              data-testid="long-press-hint"
              className="mb-3 rounded-xl bg-[#F9EDE8] px-3.5 py-2.5 text-center text-xs font-medium text-[#8C452C]"
            >
              {UI_COPY.longPressSaveHint[lang]}
            </p>

            <div className="flex flex-1 items-center justify-center overflow-auto py-1">
              {cardAsset ? (
                <img
                  src={cardAsset.dataUrl}
                  data-testid="fortune-card-image"
                  alt={
                    lang === 'ko'
                      ? `${report.profile.name} 오행 사주 카드 이미지`
                      : `${report.profile.name}'s Five Elements fortune card image`
                  }
                  className="max-h-[58dvh] w-auto rounded-2xl border border-[#3A2F2A]/10 shadow-sm"
                />
              ) : (
                <div className="flex h-64 w-44 items-center justify-center rounded-2xl border border-[#3A2F2A]/10 bg-[#FDFCFA] text-xs text-[#70625A]">
                  {lang === 'ko' ? '카드 생성 중...' : 'Generating card...'}
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {supportsFileShare && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  disabled={sharingPng || !cardAsset}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-[#D97757] px-5 py-3 text-sm font-semibold text-[#FDFCFA] transition-colors hover:bg-[#C26040] disabled:opacity-60 cursor-pointer"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  <span>{UI_COPY.shareCardNative[lang]}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleDirectDownloadFromModal}
                disabled={savingPng || !cardAsset}
                className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer ${
                  supportsFileShare
                    ? 'border border-[#3A2F2A]/15 bg-[#FDFCFA] text-[#3A2F2A] hover:border-[#D97757]/50 hover:text-[#D97757]'
                    : 'bg-[#D97757] text-[#FDFCFA] hover:bg-[#C26040]'
                }`}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.downloadPngFile[lang]}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
