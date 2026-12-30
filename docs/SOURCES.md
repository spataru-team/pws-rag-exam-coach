# Sources and their validity

Checked: **30 December 2026**, for the 2026–2027 school year and the 2027 exam session.

## Exam session 2027

| What | In force | Source |
|---|---|---|
| Exam programmes, baccalaureate | the 2021 programmes (order 1499/2021) | order of the Ministry 2046 of 08.10.2026 |
| Exam programmes, grade 9 | the 2022 programmes (order 1156/2022) | the same order |
| Timetable | see below | order 2051 of 08.10.2026 |

| Grade 9, start 9:30 | Date | Baccalaureate, start 9:00 | Date |
|---|---|---|---|
| History | 3 June 2027 | Foreign language | 2 June 2027 |
| Mathematics | 7 June 2027 | Romanian (minority-language schools) | 4 June 2027 |
| Language of instruction | 10 June 2027 | Language of instruction | 8 June 2027 |
| Romanian (minority-language schools) | 14 June 2027 | Mathematics (science) / History (humanities) | 15 June 2027 |
| | | Subject of choice | 18 June 2027 |

The orders and programmes are published by the national exam agency: <https://ance.gov.md> (sections
"Ordine și dispoziții" and "Programe de examene").

## Past papers

The agency publishes the 2026 papers with marking schemes in four sets: practice tests, pre-test, main session,
supplementary session (<https://ance.gov.md/clasa-sesiunea-examen/clasa-12>, `/clasa-9`). Take the links from
those pages, not from guessed file names. Papers in mathematics, history, Romanian (minority-language schools)
and English were downloaded for study on 30 December 2026; the trainer has the nine listed below.

## Curriculum

The ministry's page still lists the lyceum curricula our textbooks were written to. Drafts of new
curricula, "edition 2027", went to public consultation on 6 August 2026. When they are approved, the
topic lists in `src/data/curriculum` have to be compared with them again.

## Textbooks

Catalogue: <https://ctice.gov.md/?page_id=447>, copied to `corpus/manifest.json`. Compared with the copy of
23 August 2026: 6 books added, 5 withdrawn, none of them used here. Every ctice.gov.md book used by the
packs is still listed. The eight English books by Editura ARC (565, 670, 489, 672, 671, 668, 587, 588) are not on
this catalogue page, so their editions were not checked here. The older grade 10 mathematics book (id 15)
is kept on purpose for passages the 2025 edition lacks.

`npm run corpus:fetch` refreshes the copy and prints added and withdrawn books.

## What the trainer covers

`npx tsx scripts/coverage-report.ts --corpus <chunks>` counts topics with textbook material and topics
with enough exercises (5 or more).

| Subject, grade | Topics | With material | With exercises | Papers with a marking scheme |
|---|---|---|---|---|
| Romanian (minority-language schools), 9 | 9 | 2 | 9 | all 5 official papers of 2026 |
| Romanian (minority-language schools), 10 | 16 | 16 | 16 | 2 model papers |
| History, 10 / 11 / 12 | 94 / 53 / 60 | all | all | 10 module papers in grade 10; the whole 2026 baccalaureate paper, humanities profile (100 points) |
| English, 10 / 11 / 12 | 30 / 30 / 30 | all | all | none |
| Mathematics, 10 | 34 | 34 | 14 | none |
| Mathematics, 11 | 40 | 40 | 8 | none |
| Mathematics, 12 | 42 | 38 | 3 | the whole 2026 paper, science profile (100 points) |
| Mathematics, 9 | 34 | 34 | 34 | the whole 2026 paper, main session (50 points) |
| Biology, chemistry, Russian; history below grade 10 | no lyceum topic lists | textbooks are searchable | 0 | history, 9: the whole 2026 paper, main session (50 points) |

The grade 11 exercises cover the topics the 2027 mathematics programme examines most directly: progressions,
limits, derivatives, extrema, complex numbers, determinants. Solid geometry of grade 11 has no exercises yet.
Interactive lessons: 24, each four or five screens. Mathematics, grade 9: cancelling fractions, parabola,
discriminant, rational equations, systems, inequalities, probability, percentages, area of a triangle, cone; grade 10: inscribed angles, modulus, quadratic,
irrational, exponential and logarithmic topics; grade 11: progressions, limits, tangents, extrema; grade 12:
antiderivatives. Romanian, grade 9: reflexive verbs, agreement, the greeting card.
The grade 9 Romanian exercises were written after the task types of the 2026 papers, not from a textbook.

Romanian titles of mathematics 9–12 and history 10–12 are the headings of the Romanian editions (ctice ids
561, 642, 408, 518; 620, 439, 621), apart from a few listed in `src/data/curriculum/titlesRo.ts`. The grade 9
mathematics exercises also exist in Romanian, translated with the terms of book 561; a teacher has not
checked them yet.
There are no teaching videos.
