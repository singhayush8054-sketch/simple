import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE_PRICE_JPY,
  buildGumroadCheckoutUrl,
  calculateBudgetSummary,
  calculateChecklistProgress,
  calculateGuestBreakdown,
  convertFromJpy,
  formatCurrency,
  parseTimeToMinutes,
  sortTimelineEvents,
  validateFairPrice,
} from './plannerMath';

test('convertFromJpy and formatCurrency format expected symbols and rounding', () => {
  const usd = convertFromJpy(BASE_PRICE_JPY, 'USD');
  assert.equal(usd, 12);
  assert.equal(formatCurrency(usd, 'USD'), '$12');
  assert.equal(formatCurrency(-450, 'USD'), '-$450');
  assert.equal(formatCurrency(1743, 'JPY'), '¥1,743');
});

test('validateFairPrice rejects empty, non-numeric, and below-minimum amounts', () => {
  assert.equal(validateFairPrice('', 'USD').valid, false);
  assert.equal(validateFairPrice('abc', 'USD').valid, false);
  assert.equal(validateFairPrice('5', 'USD').valid, false);
  const ok = validateFairPrice('29', 'USD');
  assert.equal(ok.valid, true);
  assert.equal(ok.amount, 29);
  assert.equal(ok.error, null);
});

test('buildGumroadCheckoutUrl preserves base checkout and appends price when provided', () => {
  assert.equal(
    buildGumroadCheckoutUrl(),
    'https://gumroad.com/checkout?product=ygkorh&quantity=1'
  );
  assert.equal(
    buildGumroadCheckoutUrl(29),
    'https://gumroad.com/checkout?product=ygkorh&quantity=1&price=29'
  );
});

test('calculateBudgetSummary handles normal and over-budget totals', () => {
  const summary = calculateBudgetSummary(
    [
      { id: '1', category: 'Venue', item: 'Garden Estate', estimated: 12000, spent: 12500 },
      { id: '2', category: 'Floral', item: 'Roses & Eucalyptus', estimated: 3000, spent: 1500 },
    ],
    20000
  );
  assert.equal(summary.totalEstimated, 15000);
  assert.equal(summary.totalSpent, 14000);
  assert.equal(summary.remaining, 6000);
  assert.equal(summary.unallocated, 5000);
  assert.equal(summary.percentSpent, 70);
  assert.equal(summary.isOverBudget, false);

  const over = calculateBudgetSummary(
    [{ id: '1', category: 'Venue', item: 'Estate', estimated: 10000, spent: 12000 }],
    10000
  );
  assert.equal(over.isOverBudget, true);
  assert.equal(over.remaining, -2000);
  assert.equal(over.percentSpent, 100);

  const zero = calculateBudgetSummary([], 0);
  assert.equal(zero.percentSpent, 0);
});

test('sortTimelineEvents orders chronologically including single-digit hours', () => {
  assert.equal(parseTimeToMinutes('8:05'), 485);
  assert.equal(parseTimeToMinutes('16:30'), 990);
  const sorted = sortTimelineEvents([
    { id: 'a', time: '16:30', title: 'Ceremony', location: 'Garden', owner: 'Officiant' },
    { id: 'b', time: '8:15', title: 'Hair & Makeup', location: 'Suite', owner: 'Stylist' },
    { id: 'c', time: '11:00', title: 'First Look', location: 'Courtyard', owner: 'Photo' },
    { id: 'd', time: 'bad', title: 'Unscheduled', location: 'TBD', owner: 'Couple' },
  ]);
  assert.deepEqual(
    sorted.map((e) => e.id),
    ['b', 'c', 'a', 'd']
  );
});

test('calculateGuestBreakdown counts headcount by RSVP status and side', () => {
  const result = calculateGuestBreakdown([
    { id: '1', name: 'A', side: 'partner1', rsvp: 'confirmed', partySize: 2 },
    { id: '2', name: 'B', side: 'partner2', rsvp: 'pending', partySize: 3 },
    { id: '3', name: 'C', side: 'both', rsvp: 'declined', partySize: 1 },
  ]);
  assert.equal(result.totalHeadcount, 6);
  assert.equal(result.confirmedHeadcount, 2);
  assert.equal(result.pendingHeadcount, 3);
  assert.equal(result.declinedHeadcount, 1);
  assert.deepEqual(result.bySide, { partner1: 2, partner2: 3, both: 1 });
});

test('calculateChecklistProgress handles empty and partial task lists', () => {
  assert.deepEqual(calculateChecklistProgress([]), { completed: 0, total: 0, percent: 0 });
  assert.deepEqual(
    calculateChecklistProgress([
      { id: '1', title: 'Book venue', timeframe: '12+ Months', category: 'Venue', completed: true },
      { id: '2', title: 'Draft guest list', timeframe: '12+ Months', category: 'Guests', completed: false },
      { id: '3', title: 'Set budget', timeframe: '12+ Months', category: 'Budget', completed: true },
    ]),
    { completed: 2, total: 3, percent: 67 }
  );
});
