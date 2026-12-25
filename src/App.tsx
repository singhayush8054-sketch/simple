import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ChaptersSection, PreviewTab } from './components/ChaptersSection';
import { FaqAndCta } from './components/FaqAndCta';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroPurchase } from './components/HeroPurchase';
import { WorkbookPreview } from './components/WorkbookPreview';
import { PRODUCT_URL } from './data/plannerData';
import {
  BASE_PRICE_JPY,
  CurrencyCode,
  buildGumroadCheckoutUrl,
  convertFromJpy,
  formatCurrency,
  validateFairPrice,
} from './utils/plannerMath';

const WISHLIST_KEY = 'ayush-wedding-planner-wishlist';

export default function App() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [priceInput, setPriceInput] = useState<string>(() =>
    String(convertFromJpy(BASE_PRICE_JPY, 'USD'))
  );
  const [activePreviewTab, setActivePreviewTab] = useState<PreviewTab>('checklist');
  const [wishlisted, setWishlisted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(WISHLIST_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [shareCopied, setShareCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, String(wishlisted));
    } catch {
      // Ignore storage write errors
    }
  }, [wishlisted]);

  const minAmount = convertFromJpy(BASE_PRICE_JPY, currency);
  const validation = validateFairPrice(priceInput, currency);
  const activeCheckoutAmount = validation.valid && validation.amount ? validation.amount : minAmount;
  const checkoutUrl = buildGumroadCheckoutUrl(validation.valid ? validation.amount : null);

  const handleCurrencyChange = (nextCode: CurrencyCode) => {
    setCurrency(nextCode);
    setPriceInput(String(convertFromJpy(BASE_PRICE_JPY, nextCode)));
  };

  const handleJumpToTab = (tab: PreviewTab) => {
    setActivePreviewTab(tab);
    const el = document.getElementById('preview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PRODUCT_URL);
      } else {
        const temp = document.createElement('input');
        temp.value = PRODUCT_URL;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
    } catch {
      // Keep UI feedback smooth even if clipboard permission is blocked
    }
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 2200);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#1C1B18]">
      <Header checkoutUrl={checkoutUrl} />

      <main>
        <HeroPurchase
          currency={currency}
          onCurrencyChange={handleCurrencyChange}
          priceInput={priceInput}
          onPriceInputChange={setPriceInput}
          wishlisted={wishlisted}
          onToggleWishlist={() => setWishlisted((prev) => !prev)}
          onShare={handleShare}
          shareCopied={shareCopied}
        />

        <GallerySection />

        <ChaptersSection onJumpToTab={handleJumpToTab} />

        <WorkbookPreview
          activeTab={activePreviewTab}
          onTabChange={setActivePreviewTab}
          currency={currency}
        />

        <FaqAndCta
          checkoutUrl={checkoutUrl}
          priceAmount={activeCheckoutAmount}
          currency={currency}
        />
      </main>

      <Footer currency={currency} onCurrencyChange={handleCurrencyChange} />

      {/* Slim sticky mobile purchase bar (<= 15% of 844px mobile viewport height) */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-[#E2DDD3] bg-[#F8F7F4]/95 px-4 py-2.5 backdrop-blur-sm md:hidden">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-[#1C1B18]">
            Wedding Planner
          </p>
          <p className="font-mono text-xs tabular-nums text-[#5C574F]">
            {formatCurrency(activeCheckoutAmount, currency)}+ · PDF
          </p>
        </div>
        <a
          href={checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm bg-[#2F483B] px-4 py-2 text-xs font-medium text-white"
        >
          <span>Buy on Gumroad</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
