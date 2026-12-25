import { useState } from 'react';
import { ArrowUpRight, Check, Heart, Share2 } from 'lucide-react';
import {
  CREATOR_URL,
  HERO_IMAGES,
  LICENSE_LOOKUP_URL,
} from '../data/plannerData';
import {
  BASE_PRICE_JPY,
  CURRENCIES,
  CurrencyCode,
  SUGGESTED_PRICE_JPY,
  buildGumroadCheckoutUrl,
  convertFromJpy,
  formatCurrency,
  validateFairPrice,
} from '../utils/plannerMath';
import { ResilientImage } from './ResilientImage';

interface HeroPurchaseProps {
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  priceInput: string;
  onPriceInputChange: (val: string) => void;
  wishlisted: boolean;
  onToggleWishlist: () => void;
  onShare: () => void;
  shareCopied: boolean;
}

const HIGHLIGHTS = [
  { value: '30+ Tasks', label: 'Month-by-month roadmap with custom entries' },
  { value: '5 Modules', label: 'Checklist, budget, guests, vendors & timeline' },
  { value: 'Auto-Save', label: 'Runs in browser with zero sign-up required' },
  { value: 'Light & Dark', label: 'Responsive across phone, tablet & desktop' },
];

export function HeroPurchase({
  currency,
  onCurrencyChange,
  priceInput,
  onPriceInputChange,
  wishlisted,
  onToggleWishlist,
  onShare,
  shareCopied,
}: HeroPurchaseProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [touched, setTouched] = useState(false);

  const minAmount = convertFromJpy(BASE_PRICE_JPY, currency);
  const midAmount = Math.round(minAmount * 1.6);
  const suggestedAmount = convertFromJpy(SUGGESTED_PRICE_JPY, currency);
  const priceValidation = validateFairPrice(priceInput, currency);
  const checkoutUrl = buildGumroadCheckoutUrl(
    priceValidation.valid ? priceValidation.amount : null
  );
  const activePhoto = HERO_IMAGES[activeImageIdx] ?? HERO_IMAGES[0];
  const cfg = CURRENCIES[currency];

  const presetAmounts = [
    { label: 'Minimum', amount: minAmount },
    { label: 'Popular', amount: midAmount },
    { label: 'Suggested', amount: suggestedAmount },
  ];

  const handleCurrencySelect = (nextCode: CurrencyCode) => {
    onCurrencyChange(nextCode);
    const nextMin = convertFromJpy(BASE_PRICE_JPY, nextCode);
    onPriceInputChange(String(nextMin));
    setTouched(false);
  };

  const handlePresetClick = (amount: number) => {
    onPriceInputChange(String(amount));
    setTouched(false);
  };

  return (
    <section
      id="overview"
      className="scroll-mt-16 mx-auto max-w-[1240px] px-6 pb-14 pt-6 md:px-10 md:pb-18 md:pt-8"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Photography Gallery */}
        <div className="flex flex-col gap-3 lg:col-span-7">
          <div className="flex flex-1 flex-col overflow-hidden rounded-sm border border-[#E2DDD3] bg-white">
            <div className="relative flex-1 overflow-hidden bg-[#F1EFE9]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.title}
                className="aspect-[16/10] w-full object-cover transition-opacity duration-200 lg:h-full"
              />
            </div>
            <div className="flex flex-col justify-between gap-1 border-t border-[#E2DDD3] bg-white px-5 py-3.5 sm:flex-row sm:items-baseline sm:gap-6">
              <div className="min-w-0">
                <p className="font-display text-xl font-semibold leading-tight text-[#1C1B18]">
                  {activePhoto.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#5C574F]">
                  {activePhoto.caption}
                </p>
              </div>
              <p className="shrink-0 whitespace-nowrap text-xs font-medium text-[#6E685F]">
                {activePhoto.chapter}
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Product preview photographs"
            className="grid grid-cols-4 gap-3"
          >
            {HERO_IMAGES.map((photo, idx) => {
              const isSelected = idx === activeImageIdx;
              return (
                <button
                  key={photo.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View photo ${idx + 1}: ${photo.title}`}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`group relative overflow-hidden rounded-sm border transition-colors ${
                    isSelected
                      ? 'border-[#2F483B] ring-1 ring-[#2F483B]'
                      : 'border-[#E2DDD3] hover:border-[#A88D5C]'
                  }`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.title}
                    className={`aspect-[16/10] w-full object-cover transition-opacity duration-150 ${
                      isSelected ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="flex flex-col justify-between rounded-sm border border-[#E2DDD3] bg-white p-6 sm:p-7 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#5C574F]">
              <span>Digital Workbook</span>
              <span aria-hidden="true">·</span>
              <a
                href={CREATOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#E2DDD3] underline-offset-4 transition-colors hover:text-[#1C1B18] hover:decoration-[#1C1B18]"
              >
                By Ayush Singh
              </a>
            </div>

            <h1 className="font-display text-balance mt-3 text-[clamp(1.95rem,2.7vw,2.65rem)] font-semibold leading-[1.08] tracking-tight text-[#1C1B18]">
              Wedding Planner: Checklist, Budget, Guests &amp; Day&#8209;Of Timeline
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#5C574F]">
              A complete, interactive wedding planning workbook that runs in your
              browser. Track every month, expense, guest side, vendor status, and
              wedding-day cue in one calm space.
            </p>

            {/* Price & Currency */}
            <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-[#E2DDD3] pt-4">
              <div>
                <p className="text-xs text-[#6E685F]">Starting price</p>
                <p className="font-mono mt-0.5 text-2xl font-medium tabular-nums text-[#1C1B18]">
                  {formatCurrency(minAmount, currency)}+
                </p>
              </div>
              <div>
                <label htmlFor="hero-currency-select" className="sr-only">
                  Display currency
                </label>
                <select
                  id="hero-currency-select"
                  value={currency}
                  onChange={(e) => handleCurrencySelect(e.target.value as CurrencyCode)}
                  className="min-h-[38px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3 py-1.5 text-xs font-medium text-[#1C1B18] transition-colors hover:border-[#5C574F]"
                >
                  {Object.values(CURRENCIES).map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Fair Price Selector */}
            <div className="mt-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="fair-price-input"
                  className="text-sm font-medium text-[#1C1B18]"
                >
                  Name a fair price
                </label>
                <span className="text-xs tabular-nums text-[#6E685F]">
                  Suggested {formatCurrency(suggestedAmount, currency)}+
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {presetAmounts.map((preset) => {
                  const active = priceInput.trim() === String(preset.amount);
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handlePresetClick(preset.amount)}
                      className={`min-h-[42px] rounded-sm border px-2 py-2 text-center transition-colors duration-150 ${
                        active
                          ? 'border-[#2F483B] bg-[#2F483B] text-white'
                          : 'border-[#E2DDD3] bg-[#F8F7F4] text-[#1C1B18] hover:border-[#2F483B]'
                      }`}
                    >
                      <span className="font-mono block text-sm font-medium tabular-nums">
                        {formatCurrency(preset.amount, currency)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] focus-within:border-[#2F483B]">
                <span className="font-mono pl-3.5 text-sm text-[#5C574F]">
                  {cfg.symbol}
                </span>
                <input
                  id="fair-price-input"
                  type="text"
                  inputMode="numeric"
                  value={priceInput}
                  onChange={(e) => {
                    onPriceInputChange(e.target.value);
                    setTouched(true);
                  }}
                  onBlur={() => setTouched(true)}
                  placeholder={`${suggestedAmount}+`}
                  aria-invalid={touched && !priceValidation.valid}
                  aria-describedby="fair-price-help"
                  className="font-mono min-h-[44px] w-full bg-transparent px-2.5 py-2 text-sm tabular-nums text-[#1C1B18] placeholder:text-[#6E685F] focus:outline-none"
                />
              </div>

              <p
                id="fair-price-help"
                className={`mt-1.5 text-xs ${
                  touched && !priceValidation.valid ? 'font-medium text-[#9B2C2C]' : 'text-[#6E685F]'
                }`}
              >
                {touched && !priceValidation.valid
                  ? priceValidation.error
                  : 'Includes: 1 file · PDF · 71.4 KB · No refunds allowed'}
              </p>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-6 space-y-3">
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (!priceValidation.valid) {
                  e.preventDefault();
                  setTouched(true);
                }
              }}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#2F483B] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#24382E]"
            >
              <span>
                Buy on Gumroad
                {priceValidation.valid && priceValidation.amount
                  ? ` — ${formatCurrency(priceValidation.amount, currency)}`
                  : ''}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onToggleWishlist}
                aria-pressed={wishlisted}
                className={`flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-sm border px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                  wishlisted
                    ? 'border-[#2F483B] bg-[#F1EFE9] text-[#2F483B]'
                    : 'border-[#E2DDD3] bg-white text-[#1C1B18] hover:border-[#5C574F]'
                }`}
              >
                <Heart
                  className={`h-4 w-4 shrink-0 ${wishlisted ? 'fill-[#2F483B]' : ''}`}
                  aria-hidden="true"
                />
                <span>{wishlisted ? 'Saved' : 'Save for later'}</span>
              </button>

              <button
                type="button"
                onClick={onShare}
                className="flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#E2DDD3] bg-white px-4 py-2 text-sm font-medium text-[#1C1B18] transition-colors duration-150 hover:border-[#5C574F]"
              >
                {shareCopied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-[#2F483B]" aria-hidden="true" />
                    <span>Link copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-[#6E685F]">
              <a
                href="#preview"
                className="font-medium text-[#2F483B] underline underline-offset-4 hover:text-[#24382E]"
              >
                Try interactive preview below
              </a>
              <a
                href={LICENSE_LOOKUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C1B18] hover:underline underline-offset-4"
              >
                Already bought this? Get link
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column summary strip */}
      <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#E2DDD3] bg-[#E2DDD3] sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((item) => (
          <div key={item.value} className="bg-white px-6 py-5">
            <p className="font-display text-2xl font-semibold text-[#1C1B18]">
              {item.value}
            </p>
            <p className="mt-1 text-sm leading-snug text-[#5C574F]">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
