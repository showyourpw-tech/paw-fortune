import { ArrowUpRight } from 'lucide-react';
import { UI_COPY } from '../data/sajuContent';
import type { Language } from '../types/saju';

interface AppFooterProps {
  lang: Language;
}

export function AppFooter({ lang }: AppFooterProps) {
  return (
    <footer className="border-t border-[#3A2F2A]/10 bg-[#F7F6F2] px-4 pt-7 pb-24 sm:px-6 md:py-9 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="text-xs leading-relaxed text-[#70625A]">
          {UI_COPY.disclaimer[lang]}
        </p>

        <a
          href="https://www.showyourpw.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#3A2F2A] underline decoration-[#3A2F2A]/25 underline-offset-4 transition-colors hover:text-[#D97757] hover:decoration-[#D97757] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757]"
        >
          <span>{UI_COPY.hubLinkLabel[lang]}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
