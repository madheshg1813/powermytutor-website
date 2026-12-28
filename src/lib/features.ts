/** The six feature pages: used by the menu, footer, home page, related links, sitemap text and llms.txt. */
export const features = [
  { id: 'attendance', href: '/features/attendance', label: 'Attendance', menu: 'Mark a batch and tell absent students’ parents', title: 'Attendance', text: 'Everyone starts present. Tap who is missing, save, and message their parents.', replaces: 'the paper register' },
  { id: 'marks', href: '/features/marks-and-exams', label: 'Marks and exams', menu: 'Schedule tests and enter marks at typing speed', title: 'Marks and exams', text: 'Type a mark, press Enter. Percentages, grades and averages are worked out.', replaces: 'the marks spreadsheet' },
  { id: 'fees', href: '/features/fees', label: 'Fees and invoices', menu: 'Monthly invoices, UPI details and overdue lists', title: 'Fees and invoices', text: 'An invoice for each student every month, and a list of who hasn’t paid.', replaces: 'the fee book' },
  { id: 'parents', href: '/features/parent-results', label: 'Parent results', menu: 'One link where parents check marks and ranks', title: 'Parent results', text: 'Parents open one link, enter the exam password and see their child’s batch.', replaces: 'late-night messages' },
  { id: 'reports', href: '/features/report-cards', label: 'Report cards', menu: 'Printable cards and ranked result sheets', title: 'Report cards', text: 'A page for each student with scores, rank, trend and remarks. Print or save as PDF.', replaces: 'handwritten cards' },
  { id: 'insights', href: '/features/insights', label: 'Insights', menu: 'See who is slipping, by marks and attendance', title: 'Student insights', text: 'Low marks, falling scores, poor attendance and missed exams, flagged for you.', replaces: 'guesswork' },
] as const;

export type FeatureId = (typeof features)[number]['id'];
export const feature = (id: FeatureId) => features.find((f) => f.id === id)!;
