import { ArrowRight, Trash2 } from 'lucide-react';
import { ELEMENT_META, UI_COPY } from '../data/sajuContent';
import type { Language, RecentDogRecord } from '../types/saju';

interface RecentDogsTabProps {
  lang: Language;
  records: RecentDogRecord[];
  onSelect: (record: RecentDogRecord) => void;
  onRemove: (id: string) => void;
  onGoToForm: () => void;
}

export function RecentDogsTab({
  lang,
  records,
  onSelect,
  onRemove,
  onGoToForm,
}: RecentDogsTabProps) {
  return (
    <section className="mx-auto max-w-4xl px-4 pt-6 pb-24 sm:px-6 md:py-10 lg:px-8">
      <div className="mb-6">
        <h1 className="font-editorial text-2xl font-semibold text-[#3A2F2A] sm:text-3xl">
          {UI_COPY.recentTitle[lang]}
        </h1>
        <p className="mt-2 text-sm text-[#70625A]">{UI_COPY.recentSub[lang]}</p>
      </div>

      {records.length === 0 ? (
        <div className="rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA] px-6 py-14 text-center">
          <p className="font-editorial text-xl font-semibold text-[#3A2F2A]">
            {UI_COPY.recentEmptyTitle[lang]}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#70625A]">
            {UI_COPY.recentEmptyDesc[lang]}
          </p>
          <button
            type="button"
            onClick={onGoToForm}
            className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#D97757] px-6 py-2.5 text-sm font-semibold text-[#FDFCFA] transition-colors hover:bg-[#C26040] whitespace-nowrap cursor-pointer"
          >
            <span>{UI_COPY.recentGoForm[lang]}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <ul
          data-testid="recent-dogs-list"
          className="divide-y divide-[#3A2F2A]/10 overflow-hidden rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA]"
        >
          {records.map((record) => {
            const elMeta = ELEMENT_META[record.dominantElement];
            return (
              <li
                key={record.id}
                className="flex flex-col gap-3 p-5 transition-colors hover:bg-[#F7F6F2]/70 sm:flex-row sm:items-center sm:justify-between sm:px-7"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#70625A]">
                    <span className="font-semibold text-[#D97757]">
                      {lang === 'ko' ? `${elMeta.ko}(${elMeta.hanja})` : elMeta.en}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{record.breedDisplay[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{record.profile.date}</span>
                  </div>
                  <p className="font-editorial mt-1 text-lg font-semibold text-[#3A2F2A]">
                    {record.profile.name}
                  </p>
                  <p className="mt-0.5 truncate text-sm text-[#70625A]">
                    {record.oneLineTitle[lang]}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelect(record)}
                    aria-label={`${record.profile.name} ${UI_COPY.recentOpen[lang]}`}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2] px-4 py-2 text-xs font-semibold text-[#3A2F2A] transition-colors hover:border-[#D97757]/50 hover:text-[#D97757] whitespace-nowrap cursor-pointer"
                  >
                    <span>{UI_COPY.recentOpen[lang]}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemove(record.id)}
                    aria-label={`${record.profile.name} ${UI_COPY.recentDelete[lang]}`}
                    className="flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl text-[#70625A] transition-colors hover:bg-[#EFECE4] hover:text-[#9F3F20] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
