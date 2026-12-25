import { ArrowDownRight } from 'lucide-react';
import { CHAPTERS } from '../data/plannerData';
import { ResilientImage } from './ResilientImage';

export type PreviewTab = 'checklist' | 'budget' | 'guests' | 'vendors' | 'timeline';

interface ChaptersSectionProps {
  onJumpToTab: (tab: PreviewTab) => void;
}

export function ChaptersSection({ onJumpToTab }: ChaptersSectionProps) {
  return (
    <section id="inside" className="scroll-mt-16 mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#5C574F]">What&apos;s Inside</p>
        <h2 className="font-display text-balance mt-2 text-[clamp(2rem,3vw,2.85rem)] font-semibold leading-[1.12] tracking-tight text-[#1C1B18]">
          Six quiet tools that keep every wedding detail in one place
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#5C574F]">
          No scattered spreadsheets or rigid templates. Every module mirrors how
          couples actually plan—from first venue tours to the morning schedule.
        </p>
      </div>

      <div className="mt-12 divide-y divide-[#E2DDD3] border-y border-[#E2DDD3]">
        {CHAPTERS.map((chapter, idx) => (
          <article
            key={chapter.number}
            className="grid grid-cols-1 items-center gap-8 py-9 md:grid-cols-12 md:gap-10 md:py-11"
          >
            <div
              className={`md:col-span-5 ${
                idx % 2 === 1 ? 'md:order-2' : 'md:order-1'
              }`}
            >
              <div className="overflow-hidden rounded-sm border border-[#E2DDD3] bg-[#F1EFE9]">
                <ResilientImage
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fallbackTitle={chapter.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>

            <div
              className={`md:col-span-7 ${
                idx % 2 === 1 ? 'md:order-1' : 'md:order-2'
              }`}
            >
              <h3 className="font-display text-2xl font-semibold text-[#1C1B18] sm:text-3xl">
                {chapter.number}. {chapter.title}
              </h3>
              <p className="mt-3 max-w-xl text-base font-medium leading-relaxed text-[#1C1B18]/90">
                {chapter.summary}
              </p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5C574F]">
                {chapter.detail}
              </p>
              <button
                type="button"
                onClick={() => onJumpToTab(chapter.previewTab)}
                className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#2F483B] underline decoration-[#2F483B]/40 underline-offset-4 transition-colors hover:text-[#24382E] hover:decoration-[#24382E]"
              >
                <span>Open in live preview</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
