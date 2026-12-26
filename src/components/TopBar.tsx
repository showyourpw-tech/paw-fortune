import { HeartHandshake, History, Sparkles } from 'lucide-react';
import { UI_COPY } from '../data/sajuContent';
import type { Language } from '../types/saju';

export type ActiveTab = 'saju' | 'match' | 'recent';

interface TopBarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  lang: Language;
  onToggleLang: () => void;
  recentCount: number;
}

export function TopBar({
  activeTab,
  onTabChange,
  lang,
  onToggleLang,
  recentCount,
}: TopBarProps) {
  const navItems: { id: ActiveTab; label: string; count?: number }[] = [
    { id: 'saju', label: UI_COPY.navSaju[lang] },
    { id: 'match', label: UI_COPY.navMatch[lang] },
    { id: 'recent', label: UI_COPY.navRecent[lang], count: recentCount > 0 ? recentCount : undefined },
  ];

  return (
    <>
      {/* Clean 3-zone top bar: Brand wordmark — Nav links — Single language CTA */}
      <header className="sticky top-0 z-30 h-14 border-b border-[#3A2F2A]/10 bg-[#F7F6F2]/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onTabChange('saju')}
            className="font-editorial text-lg font-semibold tracking-tight text-[#3A2F2A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97757]"
          >
            {UI_COPY.brandTitle[lang]}
          </button>

          <nav
            aria-label={lang === 'ko' ? '주요 메뉴' : 'Primary Navigation'}
            className="hidden md:flex items-center gap-7"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97757] ${
                    isActive
                      ? 'text-[#D97757]'
                      : 'text-[#70625A] hover:text-[#3A2F2A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count !== undefined && (
                    <span className="ml-1.5 text-xs tabular-nums text-[#70625A]">
                      {item.count}
                    </span>
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#D97757]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'ko' ? 'Switch to English' : '한국어로 전환'}
              className="min-h-[40px] min-w-[64px] rounded-xl border border-[#3A2F2A]/15 bg-[#FDFCFA] px-3.5 py-2 text-xs font-semibold tracking-wide text-[#3A2F2A] transition-colors hover:border-[#D97757]/50 hover:text-[#D97757] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757]"
            >
              {lang === 'ko' ? 'EN' : 'KO'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom thumb-zone tab bar (height 56px + 56px header = 112px <= 13.3% of 844px mobile viewport) */}
      <nav
        aria-label={lang === 'ko' ? '모바일 하단 메뉴' : 'Mobile Navigation'}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#3A2F2A]/10 bg-[#FDFCFA]/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-14 grid-cols-3 items-center px-2">
          <button
            type="button"
            onClick={() => onTabChange('saju')}
            aria-current={activeTab === 'saju' ? 'page' : undefined}
            className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium whitespace-nowrap cursor-pointer ${
              activeTab === 'saju' ? 'text-[#D97757]' : 'text-[#70625A]'
            }`}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{UI_COPY.navSaju[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange('match')}
            aria-current={activeTab === 'match' ? 'page' : undefined}
            className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium whitespace-nowrap cursor-pointer ${
              activeTab === 'match' ? 'text-[#D97757]' : 'text-[#70625A]'
            }`}
          >
            <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            <span>{UI_COPY.navMatch[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange('recent')}
            aria-current={activeTab === 'recent' ? 'page' : undefined}
            className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium whitespace-nowrap cursor-pointer ${
              activeTab === 'recent' ? 'text-[#D97757]' : 'text-[#70625A]'
            }`}
          >
            <History className="h-4 w-4" aria-hidden="true" />
            <span>
              {UI_COPY.navRecent[lang]}
              {recentCount > 0 ? ` (${recentCount})` : ''}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
