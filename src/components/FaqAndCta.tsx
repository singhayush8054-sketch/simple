import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { CREATOR_URL, FAQ_ITEMS } from '../data/plannerData';
import { CurrencyCode, formatCurrency } from '../utils/plannerMath';
import { ResilientImage } from './ResilientImage';

interface FaqAndCtaProps {
  checkoutUrl: string;
  priceAmount: number;
  currency: CurrencyCode;
}

export function FaqAndCta({ checkoutUrl, priceAmount, currency }: FaqAndCtaProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* FAQ Accordion */}
      <section className="mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#5C574F]">Common Questions</p>
            <h2 className="font-display text-balance mt-2 text-[clamp(2rem,3vw,2.6rem)] font-semibold leading-[1.12] tracking-tight text-[#1C1B18]">
              Everything to know before getting started
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C574F]">
              Created by{' '}
              <a
                href={CREATOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1C1B18] underline underline-offset-4 hover:text-[#2F483B]"
              >
                Ayush Singh
              </a>{' '}
              and delivered directly through Gumroad checkout.
            </p>
          </div>

          <div className="divide-y divide-[#E2DDD3] border-y border-[#E2DDD3] lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-base font-medium text-[#1C1B18]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5C574F] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-[#5C574F]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Conversion Banner */}
      <section className="mx-auto max-w-[1240px] px-6 pb-20 md:px-10 md:pb-24">
        <div className="relative overflow-hidden rounded-sm border border-[#E2DDD3] bg-[#1C1B18]">
          <ResilientImage
            src="/src/assets/images/gallery_reception_toast_1798174567997.jpg"
            alt="Candlelit crystal champagne coupes arranged on linen table at twilight wedding reception"
            fallbackTitle="Begin planning with calm clarity"
            loading="lazy"
            className="h-[360px] w-full object-cover opacity-55 md:h-[400px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C1B18]/90 via-[#1C1B18]/65 to-[#1C1B18]/30" />
          <div className="absolute inset-0 flex items-center p-8 sm:p-12 md:p-16">
            <div className="max-w-xl text-white">
              <p className="text-xs font-medium text-white/80">
                1 file · PDF · 71.4 KB · Instant browser access
              </p>
              <h2 className="font-display text-balance mt-3 text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.08] text-white">
                Plan your entire wedding in one calm workspace
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Start with 30+ guided tasks, estimated vs. actual budgeting, guest
                lists by side, vendor tracking, and a self-sorting day-of timeline.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-white px-6 py-3 text-sm font-medium text-[#1C1B18] transition-colors hover:bg-[#F1EFE9]"
                >
                  <span>Buy on Gumroad — {formatCurrency(priceAmount, currency)}+</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="#overview"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/90 underline underline-offset-4 hover:text-white"
                >
                  Adjust fair price
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
