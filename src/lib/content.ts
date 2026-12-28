/*
 * All words on the home page. Every claim matches what the app does today. Screens in
 * src/assets/product are real captures of the app with its fictional sample center, Apex Science Institute.
 */

export type ChapterId = 'attendance' | 'marks' | 'fees' | 'parents' | 'reports';

/** Plain facts about getting started; no customer numbers are claimed. */
export const facts = [
  { icon: 'wallet', title: 'From $9 a month', text: 'Starter covers up to 300 students' },
  { icon: 'timer', title: 'Two-minute setup', text: 'Sign in with Google and go' },
  { icon: 'globe', title: 'Nothing to install', text: 'Runs in the browser, for you and parents' },
  { icon: 'layers', title: 'Every feature included', text: 'Plans differ only by student count' },
] as const;

/** The work a center does by hand today, and what the app does instead. */
export const comparison: { id: ChapterId; area: string; before: string; after: string }[] = [
  { id: 'attendance', area: 'Attendance', before: 'A paper register, then calling parents one by one.', after: 'Tap who is absent. A WhatsApp message is lined up for each parent.' },
  { id: 'marks', area: 'Marks', before: 'A spreadsheet, with percentages worked out by hand.', after: 'Type a mark, press Enter. Percentages, grades and averages update live.' },
  { id: 'fees', area: 'Fees', before: 'A fee book that can’t tell you who is overdue.', after: 'Invoices made each month, with billed, collected and overdue at a glance.' },
  { id: 'parents', area: 'Results', before: 'Parents messaging at night to ask for marks.', after: 'One results link parents open on their own phone. No app, no account.' },
  { id: 'reports', area: 'Report cards', before: 'Written out by hand, student by student.', after: 'A page per student, or the whole batch as one PDF.' },
];

export const setupSteps = [
  { title: 'Sign in with Google', text: 'Use the Google account you already have. There is nothing to install.' },
  { title: 'Pick a plan', text: 'Starter, Growth or Pro, by how many active students you teach.' },
  { title: 'Set up your center', text: 'Add your batches, then paste your student list from Excel or Google Sheets.' },
];

/** A tuition center's day, from the first batch to the last parent message. */
export const day: { id: ChapterId; time: string; moment: string; label: string; title: string; text: string }[] = [
  { id: 'attendance', time: '6:00 AM', moment: 'Morning batch', label: 'Attendance', title: 'Attendance before the first sum', text: 'Everyone starts present. Tap the two who didn’t come and save. The app lines up a WhatsApp message for each of their parents; you check it and send.' },
  { id: 'marks', time: '5:30 PM', moment: 'Weekly test', label: 'Marks entry', title: 'Marks in as fast as you can type', text: 'Type a mark and press Enter for the next student. Press A for absent. Percentages, grades and the class average update as you go.' },
  { id: 'fees', time: '7:00 PM', moment: 'Fee follow-up', label: 'Fees', title: 'Know who hasn’t paid, without the fee book', text: 'Each month’s invoices are made for you, with your UPI ID on them. See who is overdue and remind a parent on WhatsApp from the same list.' },
  { id: 'parents', time: '9:00 PM', moment: 'Parents ask', label: 'Parent updates', title: 'Parents check results. Your phone stays quiet.', text: 'Share one results link. Parents enter the exam password you sent and see marks, class average and toppers for their child’s batch.' },
  { id: 'reports', time: 'Term end', moment: 'Parent-teacher meeting', label: 'Report cards', title: 'Report cards for the whole batch, in one click', text: 'One page per student with scores, grades, a trend line and remarks. Print a single card or the whole batch as a PDF.' },
];

/** The real pre-filled message the app builds on a student's profile (sample data). */
export const whatsappMessage = {
  parent: 'Deepa Gupta',
  lines: [
    'Hello Deepa Gupta, here is Tarun’s progress at Apex Science Institute:',
    '• Weekly 08 · Chemistry (26 Dec): 42/50',
    '• Mid-term · PCB (14 Dec): 168/200',
    '• Weekly 07 · Physics (14 Dec): 41/50',
    'Average this year: 80.9% · class rank 5 of 20.',
  ],
  time: '9:04 pm',
};

export const tools = [
  { icon: 'layers', title: 'Classes and batches', text: 'Days, timing, teacher, room, seats and fee' },
  { icon: 'clipboard', title: 'Exam plans', text: 'Your own test types, with a target for each' },
  { icon: 'user', title: 'Student profiles', text: 'Score trend, rank, attendance and contact' },
  { icon: 'bulb', title: 'Insights', text: 'Who is slipping and who is missing class' },
  { icon: 'upload', title: 'Bulk add', text: 'Paste students from Excel or Google Sheets' },
  { icon: 'building', title: 'Branches', text: 'One login for all; $5 a month per extra branch' },
  { icon: 'download', title: 'Exports and backups', text: 'CSV files, or a full backup any time' },
  { icon: 'shield', title: 'Your data, kept apart', text: 'Each center has its own workspace' },
] as const;

/** Each point is a screen or behaviour the app has today. */
export const devicePoints = [
  { icon: 'laptop', title: 'At your desk', text: 'Search students, exams and batches. Add a student, schedule an exam or enter marks in one click.' },
  { icon: 'phone', title: 'In class', text: 'A bottom tab bar keeps Home, Students, Marks and Exams under your thumb.' },
] as const;

/* Keep in step with power-my-tutor/src/lib/plans.ts (prices are set up in Dodo Payments). */
export const plans = [
  { id: 'starter', name: 'Starter', monthly: 9, yearly: 90, students: 300, blurb: 'For a single tutor or a small center.' },
  { id: 'growth', name: 'Growth', monthly: 19, yearly: 190, students: 1000, blurb: 'For established centers with several batches.' },
  { id: 'pro', name: 'Pro', monthly: 49, yearly: 490, students: null, blurb: 'For large centers. No student limit.' },
] as const;

export const branchAddon = { monthly: 5, yearly: 50 };

/**
 * Monthly prices in rupees, shown to visitors in India. While this is null, everyone sees dollars.
 * A year costs ten times the month, as in dollars. The app must charge these same amounts.
 */
const rupees = null as { starter: number; growth: number; pro: number; branch: number } | null;

/** Every dollar amount on the site and its rupee price, for lib/currency.ts. */
export const inRupees: Record<number, number> | null = rupees && Object.fromEntries([
  ...plans.map((p) => [p.monthly, p.yearly, rupees[p.id]]),
  [branchAddon.monthly, branchAddon.yearly, rupees.branch],
].flatMap(([month, year, inr]) => [[month, inr], [year, inr * 10], [month * 12, inr * 12]]));

export const included = ['Attendance and batches', 'Marks entry and exams', 'Report cards', 'Fees and invoices', 'Results link for parents', 'WhatsApp messages', 'CSV exports and backups'];

/** Ten questions: the first list fills the left column, the second the right. See docs/faq-index.md. */
export const faqs: { q: string; a: string }[] = [
  { q: 'Who is Power My Tutor for?', a: 'Tuition centers, coaching institutes, academies and test-prep centers, from a single tutor with a few batches to centers with several branches.' },
  { q: 'Does Power My Tutor have a free trial?', a: 'No. Plans start at $9 a month and you choose one right after signing up. You can change plan or cancel any time from Settings → Billing.' },
  { q: 'Can I use the tuition management app on my phone?', a: 'Yes. It runs in the browser on any phone or laptop, with nothing to install. On a phone you get a bottom tab bar for Home, Students, Marks and Exams.' },
  { q: 'How do parents see their child’s results?', a: 'You share one results link. Parents enter the exam password you send them and see their child’s batch: marks, class average and rankings. They don’t need an account.' },
  { q: 'Can I bring my existing student list?', a: 'Yes. Copy the rows from Excel or Google Sheets and paste them into Bulk add. Marks can be pasted or imported from a CSV file in the same way.' },
  { q: 'Is my center’s data private with Power My Tutor?', a: 'Each center gets its own workspace, and the server only reads and writes the signed-in center’s data. You can download a full backup whenever you like.' },
  { q: 'Does Power My Tutor keep my data if I stop paying?', a: 'Yes. The app locks, but your data is kept. Restart your plan and everything is where you left it.' },
  { q: 'What counts as an active student?', a: 'Any student marked active in your center. Students you mark inactive, for example after they leave, don’t count towards your plan’s limit.' },
  { q: 'Can I manage more than one tuition center branch?', a: 'Yes. Every plan includes one branch, and each extra branch costs $5 a month ($50 a year). Switch between branches from the top bar.' },
  { q: 'Which currency are the prices in?', a: 'Prices are in US dollars. Paying yearly costs ten times the monthly price, so you get two months free.' },
];
