import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Trash2,
} from 'lucide-react';
import {
  SEED_BUDGET,
  SEED_CHECKLIST,
  SEED_GUESTS,
  SEED_TIMELINE,
  SEED_VENDORS,
} from '../data/plannerData';
import {
  BudgetItem,
  ChecklistTask,
  CurrencyCode,
  GuestEntry,
  GuestRsvp,
  GuestSide,
  TimelineEvent,
  VendorEntry,
  VendorStatus,
  calculateBudgetSummary,
  calculateChecklistProgress,
  calculateGuestBreakdown,
  formatCurrency,
  sortTimelineEvents,
} from '../utils/plannerMath';
import { PreviewTab } from './ChaptersSection';

interface WorkbookPreviewProps {
  activeTab: PreviewTab;
  onTabChange: (tab: PreviewTab) => void;
  currency: CurrencyCode;
}

const STORAGE_KEY = 'ayush-wedding-planner-preview-v1';

interface StoredState {
  tasks: ChecklistTask[];
  totalBudget: number;
  budgetItems: BudgetItem[];
  guests: GuestEntry[];
  vendors: VendorEntry[];
  timeline: TimelineEvent[];
  previewDark: boolean;
}

function loadStoredState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredState>;
      if (
        Array.isArray(parsed.tasks) &&
        Array.isArray(parsed.budgetItems) &&
        Array.isArray(parsed.guests) &&
        Array.isArray(parsed.vendors) &&
        Array.isArray(parsed.timeline)
      ) {
        return {
          tasks: parsed.tasks,
          totalBudget: typeof parsed.totalBudget === 'number' ? parsed.totalBudget : 28000,
          budgetItems: parsed.budgetItems,
          guests: parsed.guests,
          vendors: parsed.vendors,
          timeline: parsed.timeline,
          previewDark: Boolean(parsed.previewDark),
        };
      }
    }
  } catch {
    // Fall back to default seed data if storage is unavailable
  }
  return {
    tasks: SEED_CHECKLIST,
    totalBudget: 28000,
    budgetItems: SEED_BUDGET,
    guests: SEED_GUESTS,
    vendors: SEED_VENDORS,
    timeline: SEED_TIMELINE,
    previewDark: false,
  };
}

const VENDOR_STATUS_LABELS: Record<VendorStatus, string> = {
  researching: 'Researching',
  contacted: 'Contacted',
  booked: 'Booked',
  deposit_paid: 'Deposit Paid',
  paid_in_full: 'Paid in Full',
};

const SIDE_LABELS: Record<GuestSide, string> = {
  partner1: 'Partner One',
  partner2: 'Partner Two',
  both: 'Both Sides',
};

const RSVP_LABELS: Record<GuestRsvp, string> = {
  confirmed: 'Confirmed',
  pending: 'Pending',
  declined: 'Declined',
};

const TIMEFRAMES: ChecklistTask['timeframe'][] = [
  '12+ Months',
  '9–11 Months',
  '6–8 Months',
  '3–5 Months',
  '1–2 Months',
  'Final Week',
];

const TABS: { id: PreviewTab; label: string }[] = [
  { id: 'checklist', label: 'Checklist' },
  { id: 'budget', label: 'Budget' },
  { id: 'guests', label: 'Guests' },
  { id: 'vendors', label: 'Vendors' },
  { id: 'timeline', label: 'Timeline' },
];

export function WorkbookPreview({
  activeTab,
  onTabChange,
  currency,
}: WorkbookPreviewProps) {
  const [state, setState] = useState<StoredState>(() => loadStoredState());

  // Checklist filters & form
  const [timeframeFilter, setTimeframeFilter] = useState<'All' | ChecklistTask['timeframe']>('All');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskTimeframe, setNewTaskTimeframe] = useState<ChecklistTask['timeframe']>('3–5 Months');
  const [taskError, setTaskError] = useState('');

  // Budget form
  const [newBudgetName, setNewBudgetName] = useState('');
  const [newBudgetCategory, setNewBudgetCategory] = useState('Decor');
  const [newBudgetEstimated, setNewBudgetEstimated] = useState('');
  const [budgetError, setBudgetError] = useState('');

  // Guests filter & form
  const [sideFilter, setSideFilter] = useState<'all' | GuestSide>('all');
  const [newGuestName, setNewGuestName] = useState('');
  const [newGuestSide, setNewGuestSide] = useState<GuestSide>('both');
  const [newGuestParty, setNewGuestParty] = useState('2');
  const [guestError, setGuestError] = useState('');

  // Vendors filter & form
  const [vendorStatusFilter, setVendorStatusFilter] = useState<'all' | VendorStatus>('all');
  const [newVendorName, setNewVendorName] = useState('');
  const [newVendorRole, setNewVendorRole] = useState('');
  const [newVendorQuote, setNewVendorQuote] = useState('');
  const [vendorError, setVendorError] = useState('');

  // Timeline form
  const [newEventTime, setNewEventTime] = useState('17:30');
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventLocation, setNewEventLocation] = useState('');
  const [timelineError, setTimelineError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors in restricted modes
    }
  }, [state]);

  const checklistProgress = useMemo(() => calculateChecklistProgress(state.tasks), [state.tasks]);
  const budgetSummary = useMemo(
    () => calculateBudgetSummary(state.budgetItems, state.totalBudget),
    [state.budgetItems, state.totalBudget]
  );
  const guestBreakdown = useMemo(() => calculateGuestBreakdown(state.guests), [state.guests]);
  const sortedTimeline = useMemo(() => sortTimelineEvents(state.timeline), [state.timeline]);

  const filteredTasks =
    timeframeFilter === 'All'
      ? state.tasks
      : state.tasks.filter((t) => t.timeframe === timeframeFilter);

  const filteredGuests =
    sideFilter === 'all'
      ? state.guests
      : state.guests.filter((g) => g.side === sideFilter);

  const filteredVendors =
    vendorStatusFilter === 'all'
      ? state.vendors
      : state.vendors.filter((v) => v.status === vendorStatusFilter);

  const handleReset = () => {
    setState({
      tasks: SEED_CHECKLIST,
      totalBudget: 28000,
      budgetItems: SEED_BUDGET,
      guests: SEED_GUESTS,
      vendors: SEED_VENDORS,
      timeline: SEED_TIMELINE,
      previewDark: state.previewDark,
    });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTaskTitle.trim();
    if (!title) {
      setTaskError('Enter a task description to add it to your checklist.');
      return;
    }
    setTaskError('');
    setState((prev) => ({
      ...prev,
      tasks: [
        {
          id: `custom-${Date.now()}`,
          title,
          timeframe: newTaskTimeframe,
          category: 'Custom',
          completed: false,
        },
        ...prev.tasks,
      ],
    }));
    setNewTaskTitle('');
  };

  const handleAddBudgetItem = (e: React.FormEvent) => {
    e.preventDefault();
    const item = newBudgetName.trim();
    const estimated = Number(newBudgetEstimated);
    if (!item || !Number.isFinite(estimated) || estimated <= 0) {
      setBudgetError('Enter an item name and a positive estimate.');
      return;
    }
    setBudgetError('');
    setState((prev) => ({
      ...prev,
      budgetItems: [
        ...prev.budgetItems,
        {
          id: `b-${Date.now()}`,
          category: newBudgetCategory.trim() || 'Misc',
          item,
          estimated: Math.round(estimated),
          spent: 0,
        },
      ],
    }));
    setNewBudgetName('');
    setNewBudgetEstimated('');
  };

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newGuestName.trim();
    const partySize = Math.max(1, Math.min(20, Math.round(Number(newGuestParty) || 1)));
    if (!name) {
      setGuestError('Enter a guest or household name.');
      return;
    }
    setGuestError('');
    setState((prev) => ({
      ...prev,
      guests: [
        {
          id: `g-${Date.now()}`,
          name,
          side: newGuestSide,
          rsvp: 'pending',
          partySize,
        },
        ...prev.guests,
      ],
    }));
    setNewGuestName('');
    setNewGuestParty('2');
  };

  const handleAddVendor = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newVendorName.trim();
    const role = newVendorRole.trim();
    if (!name || !role) {
      setVendorError('Enter both a vendor name and service role.');
      return;
    }
    setVendorError('');
    setState((prev) => ({
      ...prev,
      vendors: [
        {
          id: `v-${Date.now()}`,
          name,
          role,
          contact: 'New Inquiry',
          email: '',
          status: 'researching',
          quote: Math.max(0, Math.round(Number(newVendorQuote) || 0)),
        },
        ...prev.vendors,
      ],
    }));
    setNewVendorName('');
    setNewVendorRole('');
    setNewVendorQuote('');
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newEventTitle.trim();
    if (!/^\d{1,2}:\d{2}$/.test(newEventTime.trim()) || !title) {
      setTimelineError('Enter a valid time (HH:MM) and event title.');
      return;
    }
    setTimelineError('');
    setState((prev) => ({
      ...prev,
      timeline: [
        ...prev.timeline,
        {
          id: `ev-${Date.now()}`,
          time: newEventTime.trim(),
          title,
          location: newEventLocation.trim() || 'Main Venue',
          owner: 'Couple',
        },
      ],
    }));
    setNewEventTitle('');
    setNewEventLocation('');
  };

  return (
    <section
      id="preview"
      className="scroll-mt-16 border-t border-[#E2DDD3] bg-[#F1EFE9]/60 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#5C574F]">
              Interactive Workbook Preview
            </p>
            <h2 className="font-display text-balance mt-2 text-[clamp(2rem,3vw,2.85rem)] font-semibold leading-[1.12] tracking-tight text-[#1C1B18]">
              Try every feature before you buy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C574F]">
              Check off tasks, edit actual spending, organize guests, update
              vendor status, or add a timeline cue to watch it sort itself.
              Changes save automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-sm border border-[#E2DDD3] bg-white px-4 py-2 text-xs font-medium text-[#5C574F] transition-colors hover:border-[#5C574F] hover:text-[#1C1B18] md:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Reset sample data</span>
          </button>
        </div>

        {/* Scoped Workbook Shell supporting Light & Dark mode */}
        <div className={state.previewDark ? 'dark mt-8' : 'mt-8'}>
          <div className="overflow-hidden rounded-sm border border-[#E2DDD3] bg-white text-[#1C1B18] transition-colors duration-200 dark:border-[#343632] dark:bg-[#191A18] dark:text-[#F1EFEA]">
            {/* Workbook Toolbar */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD3] bg-[#F8F7F4] px-5 py-4 sm:flex-row sm:items-center md:px-7 dark:border-[#343632] dark:bg-[#141513]">
              <div
                role="tablist"
                aria-label="Workbook modules"
                className="flex flex-wrap items-center gap-1"
              >
                {TABS.map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => onTabChange(tab.id)}
                      className={`min-h-[40px] whitespace-nowrap rounded-sm px-4 py-2 text-sm font-medium transition-colors ${
                        selected
                          ? 'bg-[#2F483B] text-white'
                          : 'text-[#5C574F] hover:bg-[#EAE6DC] hover:text-[#1C1B18] dark:text-[#B9B5AC] dark:hover:bg-[#262824] dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  setState((prev) => ({ ...prev, previewDark: !prev.previewDark }))
                }
                aria-label={
                  state.previewDark
                    ? 'Switch preview to light mode'
                    : 'Switch preview to dark mode'
                }
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-sm border border-[#E2DDD3] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1B18] transition-colors hover:border-[#5C574F] sm:self-auto dark:border-[#343632] dark:bg-[#232521] dark:text-[#F1EFEA] dark:hover:border-[#6E7268]"
              >
                {state.previewDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Light mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Dark mode</span>
                  </>
                )}
              </button>
            </div>

            {/* Active Tab Panel */}
            <div className="p-5 md:p-8">
              {/* CHECKLIST TAB */}
              {activeTab === 'checklist' && (
                <div>
                  <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD3] pb-5 md:flex-row md:items-end dark:border-[#343632]">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#1C1B18] dark:text-[#F1EFEA]">
                        Month-by-Month Checklist
                      </h3>
                      <p className="mt-1 text-sm tabular-nums text-[#5C574F] dark:text-[#B9B5AC]">
                        {checklistProgress.completed} of {checklistProgress.total} tasks completed ({checklistProgress.percent}%)
                      </p>
                    </div>
                    <div className="w-full max-w-xs">
                      <div className="h-2 w-full overflow-hidden rounded-sm bg-[#EAE6DC] dark:bg-[#2C2E2A]">
                        <div
                          className="h-full bg-[#2F483B] transition-all duration-300 dark:bg-[#6E9B81]"
                          style={{ width: `${checklistProgress.percent}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Add Task Form */}
                  <form onSubmit={handleAddTask} className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-12">
                    <div className="md:col-span-6">
                      <label htmlFor="new-task-title" className="sr-only">
                        New checklist task
                      </label>
                      <input
                        id="new-task-title"
                        type="text"
                        value={newTaskTitle}
                        onChange={(e) => {
                          setNewTaskTitle(e.target.value);
                          if (taskError) setTaskError('');
                        }}
                        placeholder="Add your own task (e.g., Book late-night espresso cart)"
                        className="min-h-[44px] w-full rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3.5 py-2 text-sm text-[#1C1B18] placeholder:text-[#6E685F] dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA] dark:placeholder:text-[#8E8A80]"
                      />
                    </div>
                    <div className="md:col-span-3">
                      <label htmlFor="new-task-timeframe" className="sr-only">
                        Task timeframe
                      </label>
                      <select
                        id="new-task-timeframe"
                        value={newTaskTimeframe}
                        onChange={(e) =>
                          setNewTaskTimeframe(e.target.value as ChecklistTask['timeframe'])
                        }
                        className="min-h-[44px] w-full rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3 py-2 text-sm text-[#1C1B18] dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                      >
                        {TIMEFRAMES.map((tf) => (
                          <option key={tf} value={tf}>
                            {tf}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-3">
                      <button
                        type="submit"
                        className="flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#2F483B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#24382E]"
                      >
                        <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Add task</span>
                      </button>
                    </div>
                  </form>
                  {taskError && (
                    <p role="alert" className="mt-2 text-xs font-medium text-[#9B2C2C] dark:text-[#F28B82]">
                      {taskError}
                    </p>
                  )}

                  {/* Timeframe Filter */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {(['All', ...TIMEFRAMES] as const).map((tf) => (
                      <button
                        key={tf}
                        type="button"
                        onClick={() => setTimeframeFilter(tf)}
                        className={`min-h-[36px] whitespace-nowrap rounded-sm border px-3 py-1 text-xs font-medium transition-colors ${
                          timeframeFilter === tf
                            ? 'border-[#2F483B] bg-[#2F483B] text-white'
                            : 'border-[#E2DDD3] bg-transparent text-[#5C574F] hover:border-[#5C574F] hover:text-[#1C1B18] dark:border-[#343632] dark:text-[#B9B5AC] dark:hover:text-white'
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>

                  {/* Task List */}
                  <ul className="mt-5 divide-y divide-[#E2DDD3] border-t border-[#E2DDD3] dark:divide-[#343632] dark:border-[#343632]">
                    {filteredTasks.slice(0, 12).map((task) => (
                      <li
                        key={task.id}
                        className="flex items-center justify-between gap-4 py-3"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              tasks: prev.tasks.map((item) =>
                                item.id === task.id
                                  ? { ...item, completed: !item.completed }
                                  : item
                              ),
                            }))
                          }
                          aria-pressed={task.completed}
                          className="flex min-w-0 flex-1 items-center gap-3.5 text-left"
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                              task.completed
                                ? 'border-[#2F483B] bg-[#2F483B] text-white'
                                : 'border-[#B9B2A5] bg-transparent dark:border-[#52564E]'
                            }`}
                          >
                            {task.completed && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-medium ${
                                task.completed
                                  ? 'text-[#6E685F] line-through dark:text-[#8E8A80]'
                                  : 'text-[#1C1B18] dark:text-[#F1EFEA]'
                              }`}
                            >
                              {task.title}
                            </p>
                            <p className="mt-0.5 text-xs text-[#6E685F] dark:text-[#8E8A80]">
                              {task.timeframe} · {task.category}
                            </p>
                          </div>
                        </button>

                        <button
                          type="button"
                          aria-label={`Remove task '${task.title}'`}
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              tasks: prev.tasks.filter((item) => item.id !== task.id),
                            }))
                          }
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-[#6E685F] transition-colors hover:bg-[#F1EFE9] hover:text-[#9B2C2C] dark:text-[#8E8A80] dark:hover:bg-[#262824] dark:hover:text-[#F28B82]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  {filteredTasks.length > 12 && (
                    <p className="mt-3 text-xs text-[#6E685F] dark:text-[#8E8A80]">
                      Showing first 12 of {filteredTasks.length} matching tasks in preview. Filter by timeframe above to inspect all 30 built-in items.
                    </p>
                  )}
                </div>
              )}

              {/* BUDGET TAB */}
              {activeTab === 'budget' && (
                <div>
                  <div className="grid grid-cols-1 gap-4 border-b border-[#E2DDD3] pb-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#343632]">
                    <div>
                      <label htmlFor="total-budget-input" className="block text-xs text-[#6E685F] dark:text-[#8E8A80]">
                        Total target budget ({currency})
                      </label>
                      <input
                        id="total-budget-input"
                        type="number"
                        min={0}
                        value={state.totalBudget}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            totalBudget: Math.max(0, Number(e.target.value) || 0),
                          }))
                        }
                        className="font-mono mt-1 min-h-[42px] w-full rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3 py-1.5 text-lg font-medium tabular-nums text-[#1C1B18] dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-[#6E685F] dark:text-[#8E8A80]">Estimated total</p>
                      <p className="font-mono mt-2 text-2xl font-medium tabular-nums text-[#1C1B18] dark:text-[#F1EFEA]">
                        {formatCurrency(budgetSummary.totalEstimated, currency)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6E685F] dark:text-[#8E8A80]">Actual spent</p>
                      <p className="font-mono mt-2 text-2xl font-medium tabular-nums text-[#1C1B18] dark:text-[#F1EFEA]">
                        {formatCurrency(budgetSummary.totalSpent, currency)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6E685F] dark:text-[#8E8A80]">
                        {budgetSummary.isOverBudget ? 'Over budget' : 'Remaining budget'}
                      </p>
                      <p
                        className={`font-mono mt-2 flex items-center gap-1.5 text-2xl font-medium tabular-nums ${
                          budgetSummary.isOverBudget
                            ? 'text-[#9B2C2C] dark:text-[#F28B82]'
                            : 'text-[#2F483B] dark:text-[#7FB293]'
                        }`}
                      >
                        {budgetSummary.isOverBudget && (
                          <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{formatCurrency(budgetSummary.remaining, currency)}</span>
                      </p>
                    </div>
                  </div>

                  {/* Overall Progress Bar */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs text-[#5C574F] dark:text-[#B9B5AC]">
                      <span>
                        Budget utilization ({budgetSummary.isOverBudget ? 'Exceeds target' : 'On track'})
                      </span>
                      <span className="font-mono tabular-nums">{budgetSummary.percentSpent}% spent</span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-sm bg-[#EAE6DC] dark:bg-[#2C2E2A]">
                      <div
                        className={`h-full transition-all duration-300 ${
                          budgetSummary.isOverBudget
                            ? 'bg-[#9B2C2C] dark:bg-[#E06C65]'
                            : 'bg-[#2F483B] dark:bg-[#6E9B81]'
                        }`}
                        style={{ width: `${budgetSummary.percentSpent}%` }}
                      />
                    </div>
                  </div>

                  {/* Table */}
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#E2DDD3] text-xs font-medium text-[#6E685F] dark:border-[#343632] dark:text-[#8E8A80]">
                          <th className="pb-3 pr-4">Line Item</th>
                          <th className="pb-3 pr-4">Category</th>
                          <th className="pb-3 pr-4 text-right">Estimated</th>
                          <th className="pb-3 pr-4 text-right">Actual Spent</th>
                          <th className="pb-3 w-36">Progress</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2DDD3] dark:divide-[#343632]">
                        {state.budgetItems.map((row) => {
                          const pct =
                            row.estimated > 0
                              ? Math.min(100, Math.round((row.spent / row.estimated) * 100))
                              : 0;
                          const over = row.spent > row.estimated;
                          return (
                            <tr key={row.id}>
                              <td className="py-3 pr-4 font-medium text-[#1C1B18] dark:text-[#F1EFEA]">
                                {row.item}
                              </td>
                              <td className="py-3 pr-4 text-[#5C574F] dark:text-[#B9B5AC]">
                                {row.category}
                              </td>
                              <td className="font-mono py-3 pr-4 text-right tabular-nums text-[#5C574F] dark:text-[#B9B5AC]">
                                {formatCurrency(row.estimated, currency)}
                              </td>
                              <td className="py-3 pr-4 text-right">
                                <label htmlFor={`spent-${row.id}`} className="sr-only">
                                  Actual spent for {row.item}
                                </label>
                                <input
                                  id={`spent-${row.id}`}
                                  type="number"
                                  min={0}
                                  value={row.spent}
                                  onChange={(e) => {
                                    const nextVal = Math.max(0, Number(e.target.value) || 0);
                                    setState((prev) => ({
                                      ...prev,
                                      budgetItems: prev.budgetItems.map((b) =>
                                        b.id === row.id ? { ...b, spent: nextVal } : b
                                      ),
                                    }));
                                  }}
                                  className="font-mono w-28 rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-2.5 py-1 text-right text-sm tabular-nums text-[#1C1B18] dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                                />
                              </td>
                              <td className="py-3">
                                <div className="flex items-center gap-2">
                                  <div className="h-2 flex-1 overflow-hidden rounded-sm bg-[#EAE6DC] dark:bg-[#2C2E2A]">
                                    <div
                                      className={`h-full ${
                                        over ? 'bg-[#9B2C2C]' : 'bg-[#2F483B] dark:bg-[#6E9B81]'
                                      }`}
                                      style={{ width: `${pct}%` }}
                                    />
                                  </div>
                                  <span className="font-mono w-9 text-right text-xs tabular-nums text-[#6E685F] dark:text-[#8E8A80]">
                                    {pct}%
                                  </span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Add Budget Item */}
                  <form
                    onSubmit={handleAddBudgetItem}
                    className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E2DDD3] pt-5 md:grid-cols-12 dark:border-[#343632]"
                  >
                    <input
                      type="text"
                      value={newBudgetName}
                      onChange={(e) => {
                        setNewBudgetName(e.target.value);
                        if (budgetError) setBudgetError('');
                      }}
                      placeholder="New expense item"
                      aria-label="New expense item"
                      className="min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3.5 py-2 text-sm text-[#1C1B18] placeholder:text-[#6E685F] md:col-span-5 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    />
                    <input
                      type="text"
                      value={newBudgetCategory}
                      onChange={(e) => setNewBudgetCategory(e.target.value)}
                      placeholder="Category"
                      aria-label="Expense category"
                      className="min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3.5 py-2 text-sm text-[#1C1B18] md:col-span-2 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    />
                    <input
                      type="number"
                      min={1}
                      value={newBudgetEstimated}
                      onChange={(e) => setNewBudgetEstimated(e.target.value)}
                      placeholder="Estimate"
                      aria-label="Estimated amount"
                      className="font-mono min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3.5 py-2 text-sm tabular-nums text-[#1C1B18] md:col-span-2 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    />
                    <button
                      type="submit"
                      className="flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#2F483B] px-4 py-2 text-sm font-medium text-white hover:bg-[#24382E] md:col-span-3"
                    >
                      <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Add expense</span>
                    </button>
                  </form>
                  {budgetError && (
                    <p role="alert" className="mt-2 text-xs font-medium text-[#9B2C2C] dark:text-[#F28B82]">
                      {budgetError}
                    </p>
                  )}
                </div>
              )}

              {/* GUESTS TAB */}
              {activeTab === 'guests' && (
                <div>
                  <div className="grid grid-cols-2 gap-4 border-b border-[#E2DDD3] pb-5 lg:grid-cols-4 dark:border-[#343632]">
                    <div>
                      <p className="text-xs text-[#6E685F] dark:text-[#8E8A80]">Total invited</p>
                      <p className="font-mono mt-1 text-2xl font-medium tabular-nums">
                        {guestBreakdown.totalHeadcount}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6E685F] dark:text-[#8E8A80]">Confirmed</p>
                      <p className="font-mono mt-1 text-2xl font-medium tabular-nums text-[#2F483B] dark:text-[#7FB293]">
                        {guestBreakdown.confirmedHeadcount}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6E685F] dark:text-[#8E8A80]">Pending RSVP</p>
                      <p className="font-mono mt-1 text-2xl font-medium tabular-nums">
                        {guestBreakdown.pendingHeadcount}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6E685F] dark:text-[#8E8A80]">Declined</p>
                      <p className="font-mono mt-1 text-2xl font-medium tabular-nums text-[#6E685F] dark:text-[#8E8A80]">
                        {guestBreakdown.declinedHeadcount}
                      </p>
                    </div>
                  </div>

                  {/* Add Guest Form */}
                  <form onSubmit={handleAddGuest} className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-12">
                    <input
                      type="text"
                      value={newGuestName}
                      onChange={(e) => {
                        setNewGuestName(e.target.value);
                        if (guestError) setGuestError('');
                      }}
                      placeholder="Guest or household name"
                      aria-label="Guest or household name"
                      className="min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3.5 py-2 text-sm text-[#1C1B18] placeholder:text-[#6E685F] md:col-span-5 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    />
                    <select
                      aria-label="Guest side"
                      value={newGuestSide}
                      onChange={(e) => setNewGuestSide(e.target.value as GuestSide)}
                      className="min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3 py-2 text-sm text-[#1C1B18] md:col-span-3 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    >
                      <option value="partner1">Partner One ({guestBreakdown.bySide.partner1})</option>
                      <option value="partner2">Partner Two ({guestBreakdown.bySide.partner2})</option>
                      <option value="both">Both Sides ({guestBreakdown.bySide.both})</option>
                    </select>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={newGuestParty}
                      onChange={(e) => setNewGuestParty(e.target.value)}
                      aria-label="Party size"
                      className="font-mono min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3 py-2 text-sm tabular-nums text-[#1C1B18] md:col-span-1 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    />
                    <button
                      type="submit"
                      className="flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#2F483B] px-4 py-2 text-sm font-medium text-white hover:bg-[#24382E] md:col-span-3"
                    >
                      <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Add guest</span>
                    </button>
                  </form>
                  {guestError && (
                    <p role="alert" className="mt-2 text-xs font-medium text-[#9B2C2C] dark:text-[#F28B82]">
                      {guestError}
                    </p>
                  )}

                  {/* Filter Buttons */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {(['all', 'partner1', 'partner2', 'both'] as const).map((side) => (
                      <button
                        key={side}
                        type="button"
                        onClick={() => setSideFilter(side)}
                        className={`min-h-[36px] whitespace-nowrap rounded-sm border px-3 py-1 text-xs font-medium transition-colors ${
                          sideFilter === side
                            ? 'border-[#2F483B] bg-[#2F483B] text-white'
                            : 'border-[#E2DDD3] text-[#5C574F] hover:border-[#5C574F] dark:border-[#343632] dark:text-[#B9B5AC]'
                        }`}
                      >
                        {side === 'all' ? 'All Sides' : SIDE_LABELS[side]}
                      </button>
                    ))}
                  </div>

                  <ul className="mt-5 divide-y divide-[#E2DDD3] border-t border-[#E2DDD3] dark:divide-[#343632] dark:border-[#343632]">
                    {filteredGuests.map((guest) => (
                      <li
                        key={guest.id}
                        className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#1C1B18] dark:text-[#F1EFEA]">
                            {guest.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[#6E685F] dark:text-[#8E8A80]">
                            {SIDE_LABELS[guest.side]} · {guest.partySize}{' '}
                            {guest.partySize === 1 ? 'seat' : 'seats'}
                            {guest.dietary ? ` · ${guest.dietary}` : ''}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <label htmlFor={`rsvp-${guest.id}`} className="sr-only">
                            RSVP status for {guest.name}
                          </label>
                          <select
                            id={`rsvp-${guest.id}`}
                            value={guest.rsvp}
                            onChange={(e) => {
                              const nextRsvp = e.target.value as GuestRsvp;
                              setState((prev) => ({
                                ...prev,
                                guests: prev.guests.map((g) =>
                                  g.id === guest.id ? { ...g, rsvp: nextRsvp } : g
                                ),
                              }));
                            }}
                            className="min-h-[38px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-2.5 py-1 text-xs font-medium text-[#1C1B18] dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                          >
                            {Object.entries(RSVP_LABELS).map(([val, label]) => (
                              <option key={val} value={val}>
                                {label}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            aria-label={`Remove guest '${guest.name}'`}
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                guests: prev.guests.filter((g) => g.id !== guest.id),
                              }))
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-sm text-[#6E685F] hover:bg-[#F1EFE9] hover:text-[#9B2C2C] dark:text-[#8E8A80] dark:hover:bg-[#262824]"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* VENDORS TAB */}
              {activeTab === 'vendors' && (
                <div>
                  <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD3] pb-5 md:flex-row md:items-end dark:border-[#343632]">
                    <div>
                      <h3 className="font-display text-2xl font-semibold">
                        Vendor Directory &amp; Booking Status
                      </h3>
                      <p className="mt-1 text-sm text-[#5C574F] dark:text-[#B9B5AC]">
                        Track every contact from initial researching through deposit and final payment.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(['all', 'researching', 'contacted', 'booked', 'deposit_paid', 'paid_in_full'] as const).map(
                        (st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setVendorStatusFilter(st)}
                            className={`min-h-[34px] whitespace-nowrap rounded-sm border px-2.5 py-1 text-xs font-medium ${
                              vendorStatusFilter === st
                                ? 'border-[#2F483B] bg-[#2F483B] text-white'
                                : 'border-[#E2DDD3] text-[#5C574F] hover:border-[#5C574F] dark:border-[#343632] dark:text-[#B9B5AC]'
                            }`}
                          >
                            {st === 'all' ? 'All' : VENDOR_STATUS_LABELS[st]}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {filteredVendors.map((vendor) => (
                      <div
                        key={vendor.id}
                        className="flex flex-col justify-between gap-4 rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] p-5 dark:border-[#343632] dark:bg-[#222420]"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-xs text-[#6E685F] dark:text-[#8E8A80]">
                                {vendor.role}
                              </p>
                              <h4 className="font-display mt-0.5 text-xl font-semibold text-[#1C1B18] dark:text-[#F1EFEA]">
                                {vendor.name}
                              </h4>
                            </div>
                            <span className="font-mono text-sm font-medium tabular-nums text-[#1C1B18] dark:text-[#F1EFEA]">
                              {formatCurrency(vendor.quote, currency)}
                            </span>
                          </div>
                          <p className="mt-2 text-xs text-[#5C574F] dark:text-[#B9B5AC]">
                            {vendor.contact}
                            {vendor.email ? ` · ${vendor.email}` : ''}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-3 border-t border-[#E2DDD3] pt-3 dark:border-[#343632]">
                          <label htmlFor={`vendor-status-${vendor.id}`} className="text-xs text-[#6E685F] dark:text-[#8E8A80]">
                            Status
                          </label>
                          <select
                            id={`vendor-status-${vendor.id}`}
                            value={vendor.status}
                            onChange={(e) => {
                              const next = e.target.value as VendorStatus;
                              setState((prev) => ({
                                ...prev,
                                vendors: prev.vendors.map((v) =>
                                  v.id === vendor.id ? { ...v, status: next } : v
                                ),
                              }));
                            }}
                            className="min-h-[38px] rounded-sm border border-[#E2DDD3] bg-white px-2.5 py-1 text-xs font-medium text-[#1C1B18] dark:border-[#343632] dark:bg-[#191A18] dark:text-[#F1EFEA]"
                          >
                            {Object.entries(VENDOR_STATUS_LABELS).map(([val, label]) => (
                              <option key={val} value={val}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={handleAddVendor}
                    className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E2DDD3] pt-5 md:grid-cols-12 dark:border-[#343632]"
                  >
                    <input
                      type="text"
                      value={newVendorName}
                      onChange={(e) => {
                        setNewVendorName(e.target.value);
                        if (vendorError) setVendorError('');
                      }}
                      placeholder="Vendor name"
                      aria-label="Vendor name"
                      className="min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3.5 py-2 text-sm text-[#1C1B18] md:col-span-4 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    />
                    <input
                      type="text"
                      value={newVendorRole}
                      onChange={(e) => setNewVendorRole(e.target.value)}
                      placeholder="Service (e.g., Bakery)"
                      aria-label="Vendor service role"
                      className="min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3.5 py-2 text-sm text-[#1C1B18] md:col-span-3 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    />
                    <input
                      type="number"
                      min={0}
                      value={newVendorQuote}
                      onChange={(e) => setNewVendorQuote(e.target.value)}
                      placeholder="Quote"
                      aria-label="Vendor quote"
                      className="font-mono min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3.5 py-2 text-sm tabular-nums text-[#1C1B18] md:col-span-2 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    />
                    <button
                      type="submit"
                      className="flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#2F483B] px-4 py-2 text-sm font-medium text-white hover:bg-[#24382E] md:col-span-3"
                    >
                      <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Add vendor</span>
                    </button>
                  </form>
                  {vendorError && (
                    <p role="alert" className="mt-2 text-xs font-medium text-[#9B2C2C] dark:text-[#F28B82]">
                      {vendorError}
                    </p>
                  )}
                </div>
              )}

              {/* TIMELINE TAB */}
              {activeTab === 'timeline' && (
                <div>
                  <div className="border-b border-[#E2DDD3] pb-5 dark:border-[#343632]">
                    <h3 className="font-display text-2xl font-semibold">
                      Self-Sorting Day-Of Timeline
                    </h3>
                    <p className="mt-1 text-sm text-[#5C574F] dark:text-[#B9B5AC]">
                      Add any cue using 24-hour time (for example, 08:30 or 17:15) and watch it drop directly into chronological order.
                    </p>
                  </div>

                  <form onSubmit={handleAddEvent} className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-12">
                    <input
                      type="text"
                      value={newEventTime}
                      onChange={(e) => {
                        setNewEventTime(e.target.value);
                        if (timelineError) setTimelineError('');
                      }}
                      placeholder="17:30"
                      aria-label="Event time (24-hour HH:MM)"
                      className="font-mono min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3.5 py-2 text-sm tabular-nums text-[#1C1B18] md:col-span-2 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    />
                    <input
                      type="text"
                      value={newEventTitle}
                      onChange={(e) => {
                        setNewEventTitle(e.target.value);
                        if (timelineError) setTimelineError('');
                      }}
                      placeholder="Moment (e.g., Sunset portraits)"
                      aria-label="Timeline event title"
                      className="min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3.5 py-2 text-sm text-[#1C1B18] md:col-span-4 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    />
                    <input
                      type="text"
                      value={newEventLocation}
                      onChange={(e) => setNewEventLocation(e.target.value)}
                      placeholder="Location"
                      aria-label="Timeline event location"
                      className="min-h-[44px] rounded-sm border border-[#E2DDD3] bg-[#F8F7F4] px-3.5 py-2 text-sm text-[#1C1B18] md:col-span-3 dark:border-[#343632] dark:bg-[#222420] dark:text-[#F1EFEA]"
                    />
                    <button
                      type="submit"
                      className="flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#2F483B] px-4 py-2 text-sm font-medium text-white hover:bg-[#24382E] md:col-span-3"
                    >
                      <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Add cue</span>
                    </button>
                  </form>
                  {timelineError && (
                    <p role="alert" className="mt-2 text-xs font-medium text-[#9B2C2C] dark:text-[#F28B82]">
                      {timelineError}
                    </p>
                  )}

                  <ol className="mt-6 divide-y divide-[#E2DDD3] border-t border-[#E2DDD3] dark:divide-[#343632] dark:border-[#343632]">
                    {sortedTimeline.map((event) => (
                      <li
                        key={event.id}
                        className="flex items-center justify-between gap-4 py-3.5"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono w-14 shrink-0 text-sm font-medium tabular-nums text-[#2F483B] dark:text-[#7FB293]">
                            {event.time}
                          </span>
                          <div>
                            <p className="text-sm font-medium text-[#1C1B18] dark:text-[#F1EFEA]">
                              {event.title}
                            </p>
                            <p className="mt-0.5 text-xs text-[#6E685F] dark:text-[#8E8A80]">
                              {event.location} · {event.owner}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          aria-label={`Remove timeline cue '${event.title}'`}
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              timeline: prev.timeline.filter((ev) => ev.id !== event.id),
                            }))
                          }
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-[#6E685F] hover:bg-[#F1EFE9] hover:text-[#9B2C2C] dark:text-[#8E8A80] dark:hover:bg-[#262824]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
