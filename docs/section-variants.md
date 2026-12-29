# Section layouts in use

New pages should pick a different layout for similar sections. Header, footer and FAQ stay the same everywhere.

| Page | Section | Layout |
|---|---|---|
| `/` | Hero | Centred on a faint grid: label, two-line heading, buttons and ticks, with the film framed below (tall cut on phones) |
| `/` | Why choose us | Comparison where our column is a raised card with the logo on top (swipe cards on phones) |
| `/` | How it works | Picture per step on dark, joined by a line that fills on scroll; swipe cards on phones |
| `/` | Features | Clock rail + sliding day stage |
| `/coaching-institutes` | Laptop and phone | Split, both screens level in one mint panel |
| `/` | Eight tools | Linked cards on cream, four in a row, one wordless 3D picture per tool (`Look.astro`); swipe cards on phones |
| `/features` | Why / How | Question cards with app details / icon list beside the bulk-add screen |
| `/features` | Eight tools | Alternating rows, screen beside text |
| `/features` | Extra tools | Small tiles, three in a row |
| `/features/attendance` | Why / How | Giant figures / dotted timeline beside a phone |
| `/features/attendance` | Signature | Working register that writes the parent messages |
| `/features/marks-and-exams` | Why / How | Ruled rows / stepped cards on dark |
| `/features/marks-and-exams` | Signature | Working marks sheet |
| `/features/fees` | Why / How | One large yellow panel with two small / ruled numerals beside a phone |
| `/features/fees` | Signature | Billing month calendar with sliders |
| `/features/parent-results` | Why / How | Two-tone split panel / plain numbered list beside the passwords screen |
| `/features/parent-results` | Signature | Exam password demo |
| `/features/parent-results` | Parent portal | Eight small tiles, one per thing a family sees |
| `/features/levels-and-progress` | Why / How | Small app details above each reason / three steps that climb, each with the next belt colour |
| `/features/levels-and-progress` | Signature | Working belt test beside a staircase of belts; ready-made levels as eight small staircases |
| `/features/teachers-and-staff` | Why / How | What a teacher sees beside what only the owner sees / clock cards on dark |
| `/features/teachers-and-staff` | Signature | Salary worked out with leave |
| `/sports-and-arts-academies` | Why / How | Tinted cards with app details / sample month calendar beside a colour key |
| `/sports-and-arts-academies` | Signature | Activity chips in four coloured panels, each with a staircase; events with results |
| `/features/report-cards` | Why / How | Three divided columns / cards overlapping the app window |
| `/features/report-cards` | Signature | Report card with a moving highlight |
| `/features/insights` | Why / How | Four tinted tiles / alternating app windows |
| `/features/insights` | Signature | Two limits that flag sample students |
| `/pricing` | Why / How | Centered text with linked pills / billing timeline with a small picture per step, on dark |
| `/pricing` | Signature | Plan finder by students and branches |
| `/` | Product tour | Large video with chapter buttons |
| `/` | Audience / Resources | Four tinted cards, each with its own drawing (levels, rank list, class wall, phone) / ruled guide list beside a template card |
| `/demo` | Signature | Six app close-ups in tabs, with an activity picker (`Showcase.astro`) |
| `/demo` | Why / How | One short paragraph / linked mint tiles |
| `/home-tutors` | Why / How | Paper and app table / numbered tinted cards with app details |
| `/coaching-institutes` | Why / How | Four tinted cards with app details at the side / week cards |
| `/schools` | Why / How | Three tinted cards by role / ruled rows by time of year |
| `/schools` | Signature | Class wall that renames every class; in-the-app and not-in-the-app lists |
| `/templates` | Why / How | Two short paragraphs / green-topped columns |
| `/guides/*` | Why / How | Article text with contents beside it; day strip, numbered rows, or mint tiles |

**Section height:** from 1024px up, each section should fit under the header at 1366 × 880. Vertical spacing follows the screen height, and wide pictures use `.fit` (`--rest` = the rest of the section). The eight tools on `/features` are a list of eight blocks, each of which fits by itself.

**Feature pages:** the hero shows a still image; the screen recording has its own section directly below it (`FeatureVideo.astro`), before Why and How. The owner asked for this order.

**Headings:** centred, with the description centred below, never beside (the owner's choice). `global.css` does this for a heading placed straight in `.shell`; use the class `head` for a wrapped one. A heading that shares its row with a picture or a tool stays left.

**Colour:** no green backgrounds (the owner's choice). Sections are white, cream, `mist`, pale yellow, peach or, for one How section, ink. Green is for ticks, small labels and links.

**Shared drawings:** `Stairs.astro` (levels), `Mini.astro` (app rows), `Look.astro` (one 3D picture per tool). Related links are three picture cards, and `Closing.astro` takes a `phone` that suits the page.
