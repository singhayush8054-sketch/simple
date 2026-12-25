import { CREATOR_URL, PRODUCT_URL } from '../data/plannerData';
import { CURRENCIES, CurrencyCode } from '../utils/plannerMath';

interface FooterProps {
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
}

export function Footer({ currency, onCurrencyChange }: FooterProps) {
  return (
    <footer className="border-t border-[#E2DDD3] bg-[#F1EFE9]/50 pb-24 pt-12 md:pb-12">
      <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 px-6 md:flex-row md:items-center md:px-10">
        <div>
          <a
            href="#overview"
            className="font-display text-2xl font-semibold text-[#1C1B18]"
          >
            Wedding Planner
          </a>
          <p className="mt-1.5 text-xs text-[#6E685F]">
            Created by{' '}
            <a
              href={CREATOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#1C1B18]"
            >
              Ayush Singh
            </a>{' '}
            · Available on{' '}
            <a
              href={PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#1C1B18]"
            >
              Gumroad
            </a>
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-sm text-[#5C574F]"
        >
          <a href="#overview" className="hover:text-[#1C1B18]">
            Overview
          </a>
          <a href="#gallery" className="hover:text-[#1C1B18]">
            Gallery
          </a>
          <a href="#inside" className="hover:text-[#1C1B18]">
            Inside
          </a>
          <a href="#preview" className="hover:text-[#1C1B18]">
            Preview
          </a>
        </nav>

        <div>
          <label htmlFor="footer-currency" className="sr-only">
            Currency
          </label>
          <select
            id="footer-currency"
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
            className="min-h-[40px] rounded-sm border border-[#E2DDD3] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1B18]"
          >
            {Object.values(CURRENCIES).map((item) => (
              <option key={item.code} value={item.code}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </footer>
  );
}
