/** Guides and audience pages: used by the menu, footer, home page, guides page and llms.txt. */
export const guides = [
  { href: '/guides/collect-tuition-fees', label: 'Collect tuition fees on time', text: 'A monthly routine, a one-page fee policy and four messages to copy.', minutes: 4, published: '2026-12-28', topic: 'Fees' },
  { href: '/guides/start-a-tuition-center', label: 'Start a tuition center', text: 'What to decide, set up and record before the first batch arrives.', minutes: 5, published: '2026-12-28', topic: 'Getting started' },
  { href: '/guides/parent-communication', label: 'Keep parents informed', text: 'What to send, when to send it, and the words for difficult messages.', minutes: 4, published: '2026-12-28', topic: 'Parents' },
] as const;

export const audiences = [
  { href: '/sports-and-arts-academies', label: 'Sports and arts', text: 'Karate, swimming, football, music, dance and more, tracked by level.' },
  { href: '/coaching-institutes', label: 'Coaching institutes', text: 'Several batches, weekly tests and a lot of parents to answer.' },
  { href: '/schools', label: 'Schools', text: 'Classes, sections, term results, term fees and sports teams.' },
  { href: '/home-tutors', label: 'Home tutors', text: 'You teach, mark, message and collect. Keep all of it on your phone.' },
] as const;

/** The product tour in public/media/tour.mp4. Times are in seconds. */
export const tour = {
  seconds: 79,
  chapters: [
    { at: 3, clip: 'setup', title: 'Add students', text: 'Paste rows from Excel. Each one is checked before it is added.', seconds: 8, href: '/features' },
    { at: 10, clip: 'attendance', title: 'Attendance', text: 'Tap two absent students, save, and their parents’ messages are ready.', seconds: 14, href: '/features/attendance' },
    { at: 24, clip: 'marks', title: 'Marks', text: 'Type a mark and press Enter. The class average moves as you go.', seconds: 11, href: '/features/marks-and-exams' },
    { at: 34, clip: 'parents', title: 'Parent results', text: 'A parent enters the exam password and finds their child.', seconds: 11, href: '/features/parent-results' },
    { at: 45, clip: 'fees', title: 'Fees', text: 'Open the overdue list and record a UPI payment.', seconds: 11, href: '/features/fees' },
    { at: 55, clip: 'reports', title: 'Report cards', text: 'Open one student’s card, with scores, rank and remarks.', seconds: 10, href: '/features/report-cards' },
    { at: 65, clip: 'insights', title: 'Insights', text: 'Filter to falling marks, then open the student’s profile.', seconds: 12, href: '/features/insights' },
  ],
} as const;
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
