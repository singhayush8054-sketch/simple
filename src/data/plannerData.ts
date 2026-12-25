import {
  BudgetItem,
  ChecklistTask,
  GuestEntry,
  TimelineEvent,
  VendorEntry,
} from '../utils/plannerMath';

export const PRODUCT_URL = 'https://ayushsingh37.gumroad.com/l/ygkorh';
export const CREATOR_URL = 'https://ayushsingh37.gumroad.com';
export const LICENSE_LOOKUP_URL = 'https://gumroad.com/license-key-lookup';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  chapter: string;
  title: string;
  caption: string;
  aspect: '16/9' | '4/3';
}

export const HERO_IMAGES: GalleryPhoto[] = [
  {
    id: 'journal',
    src: '/src/assets/images/hero_wedding_journal_1798174566276.jpg',
    alt: 'Open cream linen wedding planner journal with gold wedding bands, brass fountain pen, blush garden roses, and eucalyptus stems on ivory linen',
    chapter: 'Overview',
    title: 'The Complete Workbook',
    caption: 'Every checklist item, budget line, guest note, and vendor contact kept calm in a single browser workbook.',
    aspect: '16/9',
  },
  {
    id: 'tablet',
    src: '/src/assets/images/preview_flatlay_tablet_1798174565734.jpg',
    alt: 'Modern tablet on a pale oak desk showing a clean wedding budget layout next to a linen notebook, cappuccino, brass ruler, and eucalyptus sprig',
    chapter: 'Browser Access',
    title: 'Runs on Any Device',
    caption: 'Open effortlessly on phone, tablet, or desktop with automatic browser saving and light or dark mode.',
    aspect: '16/9',
  },
  {
    id: 'table',
    src: '/src/assets/images/gallery_floral_table_1798174566515.jpg',
    alt: 'Long wooden wedding banquet table dressed in ivory linen, blush roses, eucalyptus garland, beeswax taper candles, and crystal champagne coupes',
    chapter: 'Budget & Vendors',
    title: 'Reception & Florals',
    caption: 'Balance estimated vs. actual spending across venue, catering, florals, and styling with clear progress bars.',
    aspect: '4/3',
  },
  {
    id: 'stationery',
    src: '/src/assets/images/gallery_stationery_suite_1798174567954.jpg',
    alt: 'Handmade deckle-edge cotton wedding invitation suite with sage green wax seal, silk taupe ribbon, vintage brass scissors, and dried rosebud',
    chapter: 'Guests & RSVPs',
    title: 'Invitations & Guest Sides',
    caption: 'Organize invitees by partner one, partner two, or shared friends while tracking RSVP totals and dietary notes.',
    aspect: '4/3',
  },
];

export const LOOKBOOK_GALLERY: GalleryPhoto[] = [
  ...HERO_IMAGES,
  {
    id: 'ceremony',
    src: '/src/assets/images/gallery_ceremony_arch_1798174567430.jpg',
    alt: 'Outdoor estate garden wedding ceremony aisle lined with light oak bentwood chairs leading to an asymmetric floral arch of ivory roses and eucalyptus',
    chapter: 'Checklist',
    title: 'From 12+ Months to Vows',
    caption: 'A guided month-by-month roadmap with about 30 built-in tasks—plus room for your own milestones.',
    aspect: '4/3',
  },
  {
    id: 'toast',
    src: '/src/assets/images/gallery_reception_toast_1798174567997.jpg',
    alt: 'Vintage crystal champagne coupes illuminated by glowing beeswax candles and warm evening string lights surrounded by olive leaves and white ranunculus',
    chapter: 'Day-Of Timeline',
    title: 'Self-Sorting Celebration Schedule',
    caption: 'Add getting-ready cues, ceremony arrival, dinner service, and sunset toasts—every item orders itself by time.',
    aspect: '4/3',
  },
];

export interface ChapterItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
  previewTab: 'checklist' | 'budget' | 'guests' | 'vendors' | 'timeline';
  image: string;
  imageAlt: string;
}

export const CHAPTERS: ChapterItem[] = [
  {
    number: '01',
    title: 'Month-by-Month Checklist',
    summary: 'About 30 curated planning tasks organized from 12+ months out right up to wedding week.',
    detail: 'Check milestones off as you book venues, send invitations, and finalize fittings—and add unlimited custom tasks specific to your ceremony.',
    previewTab: 'checklist',
    image: '/src/assets/images/gallery_ceremony_arch_1798174567430.jpg',
    imageAlt: 'Garden ceremony aisle with bentwood chairs and white floral arch',
  },
  {
    number: '02',
    title: 'Budget Tracker with Progress Bars',
    summary: 'Compare estimated quotes against actual payments and see remaining funds at a glance.',
    detail: 'Visual progress bars highlight spending per category and warn clearly if total commitments exceed your target budget.',
    previewTab: 'budget',
    image: '/src/assets/images/gallery_floral_table_1798174566515.jpg',
    imageAlt: 'Candlelit wedding banquet table with blush roses and eucalyptus runner',
  },
  {
    number: '03',
    title: 'Guest List Sorted by Side',
    summary: 'Group invitees under Partner One, Partner Two, or Both so household counts stay balanced.',
    detail: 'Track party sizes, RSVP confirmations, pending follow-ups, and meal or dietary notes without losing track of a single seat.',
    previewTab: 'guests',
    image: '/src/assets/images/gallery_stationery_suite_1798174567954.jpg',
    imageAlt: 'Deckle-edge cotton invitation suite with sage wax seal and silk ribbon',
  },
  {
    number: '04',
    title: 'Vendor Contacts & Status Pipeline',
    summary: 'Keep every photographer, florist, caterer, and musician in one clean directory.',
    detail: 'Move each vendor smoothly from Researching to Contacted, Booked, Deposit Paid, and Paid in Full with phone and email close at hand.',
    previewTab: 'vendors',
    image: '/src/assets/images/preview_flatlay_tablet_1798174565734.jpg',
    imageAlt: 'Sunlit oak desk with tablet showing wedding planning tables beside linen notebook',
  },
  {
    number: '05',
    title: 'Self-Sorting Day-Of Timeline',
    summary: 'Enter any cue—morning makeup, first look, vows, or sparkler exit—and it snaps into order.',
    detail: 'Assign a location and point person to every moment so coordinators, family, and vendors can follow one calm schedule.',
    previewTab: 'timeline',
    image: '/src/assets/images/gallery_reception_toast_1798174567997.jpg',
    imageAlt: 'Crystal champagne coupes beside candles and olive leaves at twilight',
  },
  {
    number: '06',
    title: 'Zero-Install Browser Auto-Save',
    summary: 'Nothing to install, no subscriptions, and no accounts required to begin planning.',
    detail: 'Every edit saves automatically right inside your browser on phone, tablet, or desktop, with both light and dark reading modes.',
    previewTab: 'checklist',
    image: '/src/assets/images/hero_wedding_journal_1798174566276.jpg',
    imageAlt: 'Cream linen wedding planner journal with gold bands and brass pen',
  },
];

export const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What do I receive after purchasing on Gumroad?',
    answer: 'You receive instant access to 1 PDF file (71.4 KB) with clear setup instructions and direct access to the interactive browser-based wedding planning workbook.',
  },
  {
    question: 'Do I need to install software or create an account?',
    answer: 'No. The workbook runs directly in your web browser with nothing to install or sign up for. Your changes save automatically in your browser.',
  },
  {
    question: 'Does it work on my phone and tablet during venue visits?',
    answer: 'Yes. The layout adapts smoothly across phone, tablet, and desktop screens, and includes both light and dark modes for comfortable reading anywhere.',
  },
  {
    question: 'Can I add my own tasks beyond the built-in checklist?',
    answer: 'Yes. In addition to the ~30 built-in tasks spanning 12+ months out to the wedding day, you can add custom tasks, budget line items, guests, vendors, and timeline entries anytime.',
  },
  {
    question: 'How does the "Name a fair price" option work?',
    answer: 'On Gumroad, the base minimum price starts at ¥1,743 (around $12 USD), with an optional higher amount if you would like to support the creator further.',
  },
  {
    question: 'What is the refund policy?',
    answer: 'Because this is an instant digital download, Gumroad lists the product as no refunds allowed. You can test the interactive preview right above before buying.',
  },
];

export const SEED_CHECKLIST: ChecklistTask[] = [
  { id: 't1', title: 'Set your wedding vision, season, and priorities', timeframe: '12+ Months', category: 'Planning', completed: true },
  { id: 't2', title: 'Establish total budget and spending split', timeframe: '12+ Months', category: 'Budget', completed: true },
  { id: 't3', title: 'Draft initial guest list across both sides', timeframe: '12+ Months', category: 'Guests', completed: true },
  { id: 't4', title: 'Shortlist and tour ceremony & reception venues', timeframe: '12+ Months', category: 'Venue', completed: true },
  { id: 't5', title: 'Reserve wedding date and sign venue contract', timeframe: '12+ Months', category: 'Venue', completed: true },
  { id: 't6', title: 'Choose wedding party and share key dates', timeframe: '9–11 Months', category: 'People', completed: true },
  { id: 't7', title: 'Book wedding photographer and videographer', timeframe: '9–11 Months', category: 'Vendors', completed: true },
  { id: 't8', title: 'Reserve caterer and schedule menu tasting', timeframe: '9–11 Months', category: 'Dining', completed: false },
  { id: 't9', title: 'Begin wedding attire fittings and tailoring research', timeframe: '9–11 Months', category: 'Attire', completed: false },
  { id: 't10', title: 'Book florist and gather seasonal stem references', timeframe: '9–11 Months', category: 'Floral', completed: false },
  { id: 't11', title: 'Select ceremony officiant and draft outline', timeframe: '6–8 Months', category: 'Ceremony', completed: false },
  { id: 't12', title: 'Book live band or DJ for ceremony and reception', timeframe: '6–8 Months', category: 'Music', completed: false },
  { id: 't13', title: 'Reserve hotel room blocks for traveling guests', timeframe: '6–8 Months', category: 'Guests', completed: false },
  { id: 't14', title: 'Design and mail save-the-date cards', timeframe: '6–8 Months', category: 'Stationery', completed: true },
  { id: 't15', title: 'Schedule hair and makeup trial session', timeframe: '6–8 Months', category: 'Beauty', completed: false },
  { id: 't16', title: 'Finalize invitation suite and RSVP reply date', timeframe: '3–5 Months', category: 'Stationery', completed: false },
  { id: 't17', title: 'Order wedding cake or dessert display', timeframe: '3–5 Months', category: 'Dining', completed: false },
  { id: 't18', title: 'Purchase wedding bands and schedule engraving', timeframe: '3–5 Months', category: 'Attire', completed: false },
  { id: 't19', title: 'Plan guest shuttle and couple transportation', timeframe: '3–5 Months', category: 'Logistics', completed: false },
  { id: 't20', title: 'Mail formal wedding invitations', timeframe: '3–5 Months', category: 'Stationery', completed: false },
  { id: 't21', title: 'Research and apply for marriage license', timeframe: '1–2 Months', category: 'Legal', completed: false },
  { id: 't22', title: 'Complete final attire fitting with shoes', timeframe: '1–2 Months', category: 'Attire', completed: false },
  { id: 't23', title: 'Confirm final guest headcount and dietary notes', timeframe: '1–2 Months', category: 'Guests', completed: false },
  { id: 't24', title: 'Build seating chart and print place cards', timeframe: '1–2 Months', category: 'Stationery', completed: false },
  { id: 't25', title: 'Share day-of timeline with all booked vendors', timeframe: '1–2 Months', category: 'Logistics', completed: false },
  { id: 't26', title: 'Write personal vows in keepsake booklets', timeframe: 'Final Week', category: 'Ceremony', completed: false },
  { id: 't27', title: 'Prepare final balance envelopes and vendor tips', timeframe: 'Final Week', category: 'Budget', completed: false },
  { id: 't28', title: 'Confirm arrival times and weather backup plan', timeframe: 'Final Week', category: 'Logistics', completed: false },
  { id: 't29', title: 'Host ceremony rehearsal and welcome dinner', timeframe: 'Final Week', category: 'Ceremony', completed: false },
  { id: 't30', title: 'Pack emergency kit, rings, and overnight bag', timeframe: 'Final Week', category: 'Logistics', completed: false },
];

export const SEED_BUDGET: BudgetItem[] = [
  { id: 'b1', category: 'Venue', item: 'Garden Estate & Courtyard Rental', estimated: 8500, spent: 4250 },
  { id: 'b2', category: 'Dining', item: 'Seasonal Three-Course Dinner & Bar', estimated: 6800, spent: 2000 },
  { id: 'b3', category: 'Photo & Video', item: 'Full-Day Editorial Photography', estimated: 3600, spent: 1800 },
  { id: 'b4', category: 'Floral', item: 'Ceremony Arch, Bouquet & Runners', estimated: 2800, spent: 700 },
  { id: 'b5', category: 'Attire', item: 'Outfits, Shoes & Tailoring', estimated: 2400, spent: 1950 },
  { id: 'b6', category: 'Music', item: 'String Trio & Reception DJ', estimated: 1900, spent: 500 },
  { id: 'b7', category: 'Stationery', item: 'Cotton Invitations, Menus & Wax Seals', estimated: 950, spent: 820 },
  { id: 'b8', category: 'Cake', item: 'Tiered Vanilla & Fig Cake', estimated: 650, spent: 0 },
];

export const SEED_GUESTS: GuestEntry[] = [
  { id: 'g1', name: 'Hannah & David Patel', side: 'partner1', rsvp: 'confirmed', partySize: 2, dietary: 'Vegetarian (1)' },
  { id: 'g2', name: 'Claire Beaumont', side: 'partner2', rsvp: 'confirmed', partySize: 1, dietary: 'Gluten-free' },
  { id: 'g3', name: 'Rohan & Priya Verma', side: 'both', rsvp: 'confirmed', partySize: 2 },
  { id: 'g4', name: 'Thomas & Nora Lindholm', side: 'partner2', rsvp: 'pending', partySize: 2 },
  { id: 'g5', name: 'Meera Nair Family', side: 'partner1', rsvp: 'confirmed', partySize: 4, dietary: 'Nut allergy (1)' },
  { id: 'g6', name: 'Daniel Cho & Partner', side: 'both', rsvp: 'pending', partySize: 2 },
  { id: 'g7', name: 'Eleanor Wright', side: 'partner2', rsvp: 'declined', partySize: 1 },
  { id: 'g8', name: 'Kabir & Ananya Rao', side: 'partner1', rsvp: 'confirmed', partySize: 2 },
];

export const SEED_VENDORS: VendorEntry[] = [
  { id: 'v1', name: 'Cypress Lawn Estate', role: 'Venue', contact: 'Elena Brooks', email: 'events@cypressestate.example', status: 'deposit_paid', quote: 8500 },
  { id: 'v2', name: 'Meadow & Stem Studio', role: 'Florist', contact: 'Sofia Alvarez', email: 'hello@meadowstem.example', status: 'booked', quote: 2800 },
  { id: 'v3', name: 'Frame & Film Co.', role: 'Photography', contact: 'Marcus Reed', email: 'marcus@framefilm.example', status: 'deposit_paid', quote: 3600 },
  { id: 'v4', name: 'Atelier Cotton Press', role: 'Stationery', contact: 'Maya Lin', email: 'studio@cottonpress.example', status: 'paid_in_full', quote: 820 },
  { id: 'v5', name: 'Orchard Table Catering', role: 'Catering', contact: 'Julian Hart', email: 'tasting@orchardtable.example', status: 'contacted', quote: 6800 },
  { id: 'v6', name: 'Linden String Trio', role: 'Live Music', contact: 'Nadia Novak', email: 'bookings@lindentrio.example', status: 'researching', quote: 1900 },
];

export const SEED_TIMELINE: TimelineEvent[] = [
  { id: 'e1', time: '09:30', title: 'Hair, Makeup & Morning Coffee', location: 'Garden Suite', owner: 'Lead Stylist' },
  { id: 'e2', time: '12:00', title: 'Floral Arch & Table Setup Begins', location: 'Lawn & Conservatory', owner: 'Florist Team' },
  { id: 'e3', time: '14:15', title: 'First Look & Couple Portraits', location: 'Cypress Courtyard', owner: 'Photographer' },
  { id: 'e4', time: '15:30', title: 'Guests Arrive & Acoustic Welcome', location: 'Gravel Aisle', owner: 'String Trio' },
  { id: 'e5', time: '16:00', title: 'Ceremony & Exchange of Vows', location: 'Floral Arch Lawn', owner: 'Officiant' },
  { id: 'e6', time: '16:45', title: 'Champagne Coupes & Cocktail Hour', location: 'Terrace Bar', owner: 'Catering Lead' },
  { id: 'e7', time: '18:30', title: 'Candlelit Dinner & Toasts', location: 'Main Conservatory', owner: 'Coordinator' },
  { id: 'e8', time: '20:30', title: 'First Dance & Evening Celebration', location: 'Courtyard Lights', owner: 'DJ' },
];
