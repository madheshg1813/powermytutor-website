# Section layouts in use

New pages should pick a different layout for similar sections. Header, footer and FAQ stay the same everywhere.

| Page | Section | Layout |
|---|---|---|
| `/` | Why choose us | Fact tiles + comparison ledger (swipe cards on phones) |
| `/` | How it works | Picture per step on dark, joined by a line that fills on scroll; swipe cards on phones |
| `/` | Features | Clock rail + sliding day stage |
| `/coaching-institutes` | Laptop and phone | Split, both screens level in one mint panel |
| `/` | Six tools | Linked cards on forest green, one large detail per tool; swipe cards on phones |
| `/features` | Why / How | Question and answer columns / icon list beside the bulk-add screen |
| `/features` | Six tools | Alternating rows, screen beside text |
| `/features` | Extra tools | Sticky heading + two-column tiles |
| `/features/attendance` | Why / How | Giant figures / dotted timeline beside a phone |
| `/features/attendance` | Signature | Working register that writes the parent messages |
| `/features/marks-and-exams` | Why / How | Sticky heading with ruled rows / stepped cards on dark |
| `/features/marks-and-exams` | Signature | Working marks sheet |
| `/features/fees` | Why / How | One large yellow panel with two small / ruled numerals beside a phone |
| `/features/fees` | Signature | Billing month calendar with sliders |
| `/features/parent-results` | Why / How | Two-tone split panel / plain numbered list beside the passwords screen |
| `/features/parent-results` | Signature | Exam password demo |
| `/features/report-cards` | Why / How | Three divided columns / cards overlapping the app window |
| `/features/report-cards` | Signature | Report card with a moving highlight |
| `/features/insights` | Why / How | Four tinted tiles / alternating app windows |
| `/features/insights` | Signature | Two limits that flag sample students |
| `/pricing` | Why / How | Centered text with linked pills / billing timeline with a small picture per step, on dark |
| `/pricing` | Signature | Plan finder by students and branches |
| `/` | Product tour | Large video with chapter buttons |
| `/` | Audience / Resources | Three tinted cards with a screen / ruled guide list beside a template card |
| `/demo` | Why / How | Heading beside one paragraph / linked mint tiles |
| `/home-tutors` | Why / How | Paper and app table / numerals under three phones |
| `/coaching-institutes` | Why / How | Four cells in one frame / week cards |
| `/schools` | Why / How | Three tinted cards by role / ruled rows by time of year |
| `/schools` | Signature | Class wall that renames every class; in-the-app and not-in-the-app lists |
| `/templates` | Why / How | Heading beside text / green-topped columns |
| `/guides/*` | Why / How | Article text with contents beside it; day strip, numbered rows, or mint tiles |

**Section height:** from 1024px up, each section should fit under the header at 1366 × 880. Vertical spacing follows the screen height, and wide pictures use `.fit` (`--rest` = the rest of the section). The six tools on `/features` are a list of six blocks, each of which fits by itself.

**Feature pages:** the hero shows a still image; the screen recording has its own section directly below it (`FeatureVideo.astro`), before Why and How. The owner asked for this order.
