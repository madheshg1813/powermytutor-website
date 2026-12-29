/**
 * Links inside the answers, by question: [words already in the answer, page]. Each page gets links from sentences that talk about it.
 * The same words never lead to two pages, and never sit around a price (prices are rewritten in rupees).
 */
export const textLinks: Record<string, readonly (readonly [words: string, href: string])[]> = {
  // Home
  'Who is Power My Tutor for?': [['coaching institutes', '/coaching-institutes'], ['schools', '/schools'], ['academies for sports, music, dance', '/sports-and-arts-academies']],
  'Does it track belts and levels as well as marks?': [['Karate uses belts', '/features/levels-and-progress']],
  // Features
  'What makes Power My Tutor different from school software?': [['belts for karate, levels for football', '/sports-and-arts-academies']],
  'Who can sign in to my center’s workspace?': [['a login to each teacher', '/features/teachers-and-staff']],
  'Do the features share the same student list?': [['the parent portal', '/features/parent-results']],
  'Can I use only attendance and ignore the rest?': [['A home tutor', '/home-tutors']],
  'Will Power My Tutor message parents without asking me?': [['alerted in their portal', '/features/parent-results']],
  'Can teachers mark attendance themselves?': [['from their own login', '/features/teachers-and-staff']],
  'Do parents see their child’s level?': [['The parent portal', '/features/parent-results']],
  'Can I run a belt grading in the app?': [['plan it as an event', '/sports-and-arts-academies']],
  'Can a tuition batch use levels instead of marks?': [['Tuition and school batches use marks', '/features/marks-and-exams']],
  'Does Power My Tutor work for NEET, JEE and board exam batches?': [['coaching institutes', '/coaching-institutes']],
  'Who checks the marks before parents see them?': [['the results link', '/features/parent-results']],
  'Can I add a remark for a student with the marks?': [['the report card', '/features/report-cards']],
  'Will Power My Tutor chase parents automatically?': [['a polite message with the amount and due date', '/guides/collect-tuition-fees']],
  'How are monthly fee invoices created?': [['Schools can bill by term', '/schools']],
  'What can parents see in the parent portal?': [['fees with invoices and receipts', '/features/fees']],
  'Does Power My Tutor charge for each teacher?': [['Plans count active students only', '/pricing']],
  'How do I know if a class wasn’t marked?': [['started today without attendance', '/features/attendance']],
  'Does Power My Tutor print report cards for karate or music?': [['Activities with levels', '/features/levels-and-progress']],
  'Do I need a designer to use Power My Tutor’s report cards?': [['the marks you entered', '/features/marks-and-exams']],
  'How does the app find weak students?': [['poor attendance', '/features/attendance']],
  'Does Power My Tutor compare teachers too?': [['each teacher’s batches', '/features/teachers-and-staff']],
  // Pricing, demo and customer pages
  'Which academy software plan do I need?': [['A home tutor', '/home-tutors']],
  'Will my Power My Tutor account look like the video?': [['something like karate or football', '/sports-and-arts-academies']],
  'Can I try the attendance register before paying?': [['a working register', '/features/attendance']],
  'Does the coaching app demo show the parent’s side?': [['The parent portal', '/features/parent-results']],
  'What is the best way for a home tutor to track students?': [['Keep one list', '/templates']],
  'How can home tutors ask for fees without awkwardness?': [['Let the invoice do it', '/features/fees']],
  'What should sports academy software keep track of?': [['what each student can do', '/features/levels-and-progress']],
  'Do monthly fees work for coaching batches in sports?': [['a monthly fee', '/features/fees']],
  'Can Power My Tutor run more than one branch of an institute?': [['costs the same as your plan', '/pricing']],
  'What should coaching institute software do first?': [['marks and results', '/features/marks-and-exams']],
  'Can I compare two batches of the same class?': [['averages by batch, exam and exam type', '/features/insights']],
  'Can every teacher in our school sign in to Power My Tutor?': [['a separate login', '/features/teachers-and-staff']],
  'Can school fees be billed by term?': [['one bill for the term', '/features/fees']],
  'Does Power My Tutor print our school’s name on report cards?': [['at the top of each card', '/features/report-cards']],
  // Templates and guides
  'Why does Power My Tutor give these templates away?': [['Some centers aren’t ready for an app', '/guides/start-a-tuition-center']],
  'Is there a fee receipt in the tuition fee template?': [['Numbered invoices and receipts', '/features/fees']],
  'Can Power My Tutor follow this fee routine for me?': [['creates the invoices on your billing day', '/features/fees']],
  'When does a new tuition center need Power My Tutor?': [['a simple sheet works', '/templates']],
  'Should I rent a room or start a tuition center at home?': [['Start at home', '/home-tutors']],
  'Does Power My Tutor remember when I last contacted a parent?': [['The insights list', '/features/insights']],
  'What should I say at a tuition parent-teacher meeting?': [['Show the report card', '/features/report-cards']],
  'Is there a parent app from Power My Tutor to promote?': [['a parent portal that opens in the browser', '/features/parent-results']],
  'Will parents think a home tuition app is complicated?': [['a WhatsApp message or an invoice', '/guides/parent-communication']],
};

/** Splits an answer into plain text and links. Stops the build when the words are no longer in the answer. */
export function withLinks(q: string, a: string) {
  const parts: { text: string; href?: string }[] = [];
  let rest = a;
  for (const [words, href] of textLinks[q] ?? []) {
    const at = rest.indexOf(words);
    if (at < 0) throw new Error(`src/lib/text-links.ts: "${words}" is not in the answer to "${q}"`);
    parts.push({ text: rest.slice(0, at) }, { text: words, href });
    rest = rest.slice(at + words.length);
  }
  return [...parts, { text: rest }];
}
