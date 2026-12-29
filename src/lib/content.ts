/*
 * All words on the home page. Every claim matches what the app does today. Screens in
 * src/assets/product are real captures of the app with made-up sample centers.
 */

export type ChapterId = 'attendance' | 'marks' | 'fees' | 'parents' | 'reports';

/** The free trial: on the plan you pick, no card, once per academy (TRIAL_DAYS in the app). */
export const trialDays = 5;

/** The work a center does by hand today, and what the app does instead. */
export const comparison: { id: ChapterId | 'levels'; area: string; before: string; win: string }[] = [
  { id: 'attendance', area: 'Taking attendance', before: 'Call parents one by one', win: 'Tap who is absent' },
  { id: 'levels', area: 'Belts and levels', before: 'Notes in one coach’s book', win: 'See who is ready to move up' },
  { id: 'marks', area: 'Marks and reports', before: 'Add up every mark by hand', win: 'Grades and report cards made for you' },
  { id: 'fees', area: 'Fees', before: 'Hunt for who hasn’t paid', win: 'Late fees listed for you' },
  { id: 'parents', area: 'Parents', before: 'Answer messages at night', win: 'Parents look it up themselves' },
];

export const setupSteps = [
  { title: 'Sign up free', text: 'Use Google. No card needed.' },
  { title: 'Say what you teach', text: 'Pick one activity or several.' },
  { title: 'Add your students', text: 'Paste your list from Excel.' },
];

/** A center's day, from the first batch to the last parent message. The clips show a tuition center. */
export const day: { id: ChapterId; time: string; moment: string; label: string; title: string; text: string }[] = [
  { id: 'attendance', time: '6:00 AM', moment: 'Morning batch', label: 'Attendance', title: 'Attendance before the lesson starts', text: 'Everyone starts present. Tap the two who didn’t come and save. The app lines up a WhatsApp message for each of their parents; you check it and send.' },
  { id: 'marks', time: '5:30 PM', moment: 'Weekly test', label: 'Marks entry', title: 'Marks in as fast as you can type', text: 'Type a mark and press Enter for the next student. Press A for absent. Percentages, grades and the class average update as you go.' },
  { id: 'fees', time: '7:00 PM', moment: 'Fee follow-up', label: 'Fees', title: 'Know who hasn’t paid, without the fee book', text: 'Each month’s invoices are made for you, with your UPI ID on them. See who is overdue and remind a parent on WhatsApp from the same list.' },
  { id: 'parents', time: '9:00 PM', moment: 'Parents ask', label: 'Parent updates', title: 'Parents look it up. Your phone stays quiet.', text: 'Parents sign in to see attendance, homework, fees and progress. For exams you can also share one link that opens with a password.' },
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
  { icon: 'trophy', title: 'Events', text: 'Recitals, tournaments and gradings, with results' },
  { icon: 'notice', title: 'Notices', text: 'Tell teachers, parents or everyone at once' },
  { icon: 'clipboard', title: 'Homework and practice', text: 'Given by teachers, with photos or a PDF' },
  { icon: 'video', title: 'Online classes', text: 'Your Meet or Zoom link, with a Join button' },
  { icon: 'leave', title: 'Leave requests', text: 'From parents and teachers, to approve' },
  { icon: 'money', title: 'Expenses and profit', text: 'Rent, salaries and bills beside your fees' },
  { icon: 'building', title: 'Branches', text: 'Each one kept apart, under a single login' },
  { icon: 'download', title: 'Exports and backups', text: 'CSV files, or a full backup any time' },
] as const;

/** Each point is a screen or behaviour the app has today. */
export const devicePoints = [
  { icon: 'laptop', title: 'At the front desk', text: 'Search students, exams and batches. Add a student, schedule an exam or enter marks in one click.' },
  { icon: 'phone', title: 'In class', text: 'Teachers open today’s batches on their own phone and mark attendance from there.' },
] as const;

/* Keep in step with power-my-tutor/src/lib/plans.ts (prices are set up in Dodo Payments). */
export const plans = [
  { id: 'starter', name: 'Starter', monthly: 9, yearly: 90, students: 300, blurb: 'For a single teacher or a small academy.' },
  { id: 'growth', name: 'Growth', monthly: 19, yearly: 190, students: 1000, blurb: 'For established centers with several batches.' },
  { id: 'pro', name: 'Pro', monthly: 49, yearly: 490, students: null, blurb: 'For large centers. No student limit.' },
] as const;

/** An extra branch costs the same again as the plan (BRANCH prices in the app). */
export const branchAddon = 'the same price as your plan';

/**
 * Dollar price on the left, rupee price on the right. Visitors in India see the rupees (lib/currency.ts).
 * Every dollar amount written anywhere on the site needs a line here, and the app must charge the same.
 */
export const inRupees: Record<number, number> = {
  9: 899, 90: 8399, // Starter, a month and a year
  19: 1799, 190: 17699, // Growth
  49: 4599, 490: 45599, // Pro
  228: 12 * 1799, // twelve months of Growth, in the yearly FAQ
};

export const included = ['Attendance and batches', 'Levels, belts and badges', 'Exams and report cards', 'Fees and invoices', 'Parent portal', 'Teacher logins and pay', 'Events and notices'];

/** Ten questions: the first list fills the left column, the second the right. See docs/faq-index.md. */
export const faqs: { q: string; a: string }[] = [
  { q: 'Who is Power My Tutor for?', a: 'Anyone who teaches in batches: tuition centers, coaching institutes, schools, and academies for sports, music, dance, martial arts, art, chess, abacus or yoga. If yours isn’t on the list, you can type its name.' },
  { q: 'Does Power My Tutor have a free trial?', a: 'Yes, 5 days on whichever plan you pick, and no card is needed. After that, plans start at $9 a month. Each academy gets one trial.' },
  { q: 'Can I use the academy management app on my phone?', a: 'Yes. It runs in the browser on any phone or laptop, with nothing to install. Teachers and parents open their own pages in the same way.' },
  { q: 'Does it track belts and levels as well as marks?', a: 'Yes. Tuition and schools use marks. Karate uses belts, music uses grades, and most sports use levels, each with skills your teachers tick off.' },
  { q: 'Can I bring my existing student list?', a: 'Yes. Copy the rows from Excel or Google Sheets and paste them into Bulk add. Marks can be pasted in the same way.' },
  { q: 'Is my center’s data private with Power My Tutor?', a: 'Each center gets its own workspace, and the server only reads and writes the signed-in center’s data. You can download a full backup whenever you like.' },
  { q: 'Does Power My Tutor keep my data if I stop paying?', a: 'Yes. The app locks, but your data is kept. Restart your plan and everything is where you left it.' },
  { q: 'What counts as an active student?', a: 'Any student marked active in your center. Students you mark inactive, for example after they leave, don’t count towards your plan’s limit.' },
  { q: 'Can one academy teach more than one activity?', a: 'Yes. Choose every activity you offer and say which one each batch is. A karate batch then shows belts while a tuition batch shows marks.' },
  { q: 'Which currency are the prices in?', a: 'Prices are in US dollars. Pay yearly and you get two months free.' },
];

/** The film at the top of the home page. */
export const explainer = {
  seconds: 45,
  label: 'Power My Tutor explained in 45 seconds',
  description: 'A 45-second film: a teacher swaps the register, the fee book and the calls for one app that handles attendance, levels, invoices and what parents see.',
};
