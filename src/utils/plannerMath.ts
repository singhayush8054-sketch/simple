export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR' | 'JPY';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rateFromJpy: number;
  decimals: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', label: '$ (US Dollars)', rateFromJpy: 1 / 145.25, decimals: 0 },
  EUR: { code: 'EUR', symbol: '€', label: '€ (Euro)', rateFromJpy: 1 / 158.45, decimals: 0 },
  GBP: { code: 'GBP', symbol: '£', label: '£ (British Pounds)', rateFromJpy: 1 / 183.47, decimals: 0 },
  INR: { code: 'INR', symbol: '₹', label: '₹ (Rupees)', rateFromJpy: 1 / 1.743, decimals: 0 },
  JPY: { code: 'JPY', symbol: '¥', label: '¥ (Yen)', rateFromJpy: 1, decimals: 0 },
};

export const BASE_PRICE_JPY = 1743;
export const SUGGESTED_PRICE_JPY = 4357;

export type GuestSide = 'partner1' | 'partner2' | 'both';
export type GuestRsvp = 'confirmed' | 'pending' | 'declined';
export type VendorStatus = 'researching' | 'contacted' | 'booked' | 'deposit_paid' | 'paid_in_full';

export interface ChecklistTask {
  id: string;
  title: string;
  timeframe: '12+ Months' | '9–11 Months' | '6–8 Months' | '3–5 Months' | '1–2 Months' | 'Final Week';
  category: string;
  completed: boolean;
}

export interface BudgetItem {
  id: string;
  category: string;
  item: string;
  estimated: number;
  spent: number;
}

export interface GuestEntry {
  id: string;
  name: string;
  side: GuestSide;
  rsvp: GuestRsvp;
  partySize: number;
  dietary?: string;
}

export interface VendorEntry {
  id: string;
  name: string;
  role: string;
  contact: string;
  email: string;
  status: VendorStatus;
  quote: number;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  location: string;
  owner: string;
}

export interface BudgetSummary {
  totalBudget: number;
  totalEstimated: number;
  totalSpent: number;
  remaining: number;
  unallocated: number;
  percentSpent: number;
  isOverBudget: boolean;
}

export interface GuestBreakdown {
  totalHeadcount: number;
  confirmedHeadcount: number;
  pendingHeadcount: number;
  declinedHeadcount: number;
  bySide: Record<GuestSide, number>;
}

export function convertFromJpy(jpyAmount: number, currency: CurrencyCode): number {
  const cfg = CURRENCIES[currency];
  return Math.round(jpyAmount * cfg.rateFromJpy);
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const rounded = Math.round(amount);
  const absFormatted = Math.abs(rounded).toLocaleString('en-US', {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  });
  return rounded < 0 ? `-${cfg.symbol}${absFormatted}` : `${cfg.symbol}${absFormatted}`;
}

export function validateFairPrice(raw: string, currency: CurrencyCode): {
  valid: boolean;
  amount: number | null;
  error: string | null;
} {
  const minAmount = convertFromJpy(BASE_PRICE_JPY, currency);
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      amount: null,
      error: `Enter an amount of at least ${formatCurrency(minAmount, currency)}.`,
    };
  }
  const normalized = trimmed.replace(/,/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    return {
      valid: false,
      amount: null,
      error: 'Enter a valid numeric amount.',
    };
  }
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed) || parsed < minAmount) {
    return {
      valid: false,
      amount: null,
      error: `Minimum price is ${formatCurrency(minAmount, currency)}.`,
    };
  }
  return { valid: true, amount: Math.round(parsed), error: null };
}

export function buildGumroadCheckoutUrl(priceAmount?: number | null): string {
  const base = 'https://gumroad.com/checkout?product=ygkorh&quantity=1';
  if (typeof priceAmount === 'number' && Number.isFinite(priceAmount) && priceAmount > 0) {
    return `${base}&price=${encodeURIComponent(String(Math.round(priceAmount)))}`;
  }
  return base;
}

export function calculateBudgetSummary(items: BudgetItem[], totalBudget: number): BudgetSummary {
  const safeTotal = Math.max(0, Number.isFinite(totalBudget) ? totalBudget : 0);
  const totalEstimated = items.reduce((sum, item) => sum + Math.max(0, item.estimated || 0), 0);
  const totalSpent = items.reduce((sum, item) => sum + Math.max(0, item.spent || 0), 0);
  const remaining = safeTotal - totalSpent;
  const unallocated = safeTotal - totalEstimated;
  const percentSpent = safeTotal > 0 ? Math.min(100, Math.round((totalSpent / safeTotal) * 100)) : 0;
  return {
    totalBudget: safeTotal,
    totalEstimated,
    totalSpent,
    remaining,
    unallocated,
    percentSpent,
    isOverBudget: totalSpent > safeTotal,
  };
}

export function parseTimeToMinutes(timeStr: string): number {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return Number.MAX_SAFE_INTEGER;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return Number.MAX_SAFE_INTEGER;
  return hours * 60 + minutes;
}

export function sortTimelineEvents(events: TimelineEvent[]): TimelineEvent[] {
  return [...events]
    .map((event, index) => ({ event, index, mins: parseTimeToMinutes(event.time) }))
    .sort((a, b) => (a.mins !== b.mins ? a.mins - b.mins : a.index - b.index))
    .map((entry) => entry.event);
}

export function calculateGuestBreakdown(guests: GuestEntry[]): GuestBreakdown {
  let totalHeadcount = 0;
  let confirmedHeadcount = 0;
  let pendingHeadcount = 0;
  let declinedHeadcount = 0;
  const bySide: Record<GuestSide, number> = { partner1: 0, partner2: 0, both: 0 };

  for (const guest of guests) {
    const size = Math.max(1, Math.round(guest.partySize || 1));
    totalHeadcount += size;
    bySide[guest.side] += size;
    if (guest.rsvp === 'confirmed') confirmedHeadcount += size;
    else if (guest.rsvp === 'pending') pendingHeadcount += size;
    else declinedHeadcount += size;
  }

  return {
    totalHeadcount,
    confirmedHeadcount,
    pendingHeadcount,
    declinedHeadcount,
    bySide,
  };
}

export function calculateChecklistProgress(tasks: ChecklistTask[]): {
  completed: number;
  total: number;
  percent: number;
} {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percent };
}
