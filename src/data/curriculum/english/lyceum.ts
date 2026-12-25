import type { CurriculumModule, Topic } from '@/types'

/**
 * English, grades 10–12 (lyceum, first foreign language, CEFR B1 line).
 *
 * SOURCE: the approved Editura ARC student's books written to the 2019 curriculum
 * (order no. 906 of 17.07.2019):
 *   10th form — Level B1.1 (S. Lungu, S. Cotovan-Naval, D. Munca-Aftenev), 2024, ctice id 565
 *   11th form — Level B1.2 (V. Condrat, V. Cebotaroș), 2025, ctice id 670
 *   12th form — Level B1.3 (S. Lungu, S. Cotovan-Naval, L. Șchiopu), 2023, ctice id 489
 * Each book has 6 units of 4–6 lessons; modules = units, topics = lessons (unit reviews,
 * "Check Your Progress", "Round-Up" and "Take Action" pages fall into the last lesson's span).
 * `metadata.page` = first printed page of the lesson, from the contents page and checked against
 * each lesson's own heading (printed = PDF − 1 in all three). The 12th-form contents page lists
 * lesson 3.4 at p. 18 and lesson 3.5 as "Top Teenagers"; the pages themselves say
 * "For a Better Tomorrow" (p. 66) and "Priceless Memories" (p. 70), which is what is used here.
 *
 * The A2 line (books 672, 671, 668 — English started later) is not modelled yet. Titles stay in
 * English: they are the textbook's own and are what the student sees in class.
 */

type L = [title: string, page: number]
type Unit = { en: string; ru: string; lessons: L[] }

const BOOKS: Record<10 | 11 | 12, { src: string; units: Unit[] }> = {
  10: {
    src: 'English Student’s Book, Level B1.1, 10th Form, Editura ARC, 2024 (ctice id 565)',
    units: [
      { en: 'Learn. Perform. Excel', ru: 'Учись, действуй, достигай', lessons: [
        ['Our School Community', 6], ['Learners Today, Leaders Tomorrow!', 10], ['Student Council – A Voice for Students', 14],
        ['Find Yourself and Be That!', 18], ['Job Hunting', 22], ['Set Your Goals High', 26]] },
      { en: 'Cherish Every Moment', ru: 'Цени каждый момент', lessons: [
        ['Always There to Always Care', 34], ['Behind the Scenes', 38], ['Family-Friendly Homes', 42],
        ['Letter Writing – an Endangered Art', 46], ['Letters to My Son', 50]] },
      { en: 'Be What You Are!', ru: 'Будь собой!', lessons: [
        ['Healthy Living', 58], ['Life in the Extreme', 62], ['Generation Like', 66], ['Cross the Line', 70]] },
      { en: 'Live and Breathe!', ru: 'Живи и дыши!', lessons: [
        ['A Taste for Adventure', 78], ['Holiday Reading', 82], ['Discover Moldova', 86], ['It’s Our Planet!', 90],
        ['Be Part of the Solution!', 94]] },
      { en: 'Destination UK', ru: 'Направление — Великобритания', lessons: [
        ['Destination UK', 102], ['Bridges to the Past', 106], ['Bright Lights, Big City', 110],
        ['Preserving the Past for the Future', 114], ['People Change the World', 118]] },
      { en: 'Consumer Society', ru: 'Общество потребления', lessons: [
        ['Going Shopping', 126], ['Shopping from Home', 130], ['A Cashless Society', 134],
        ['The Art and Business of Advertising', 138], ['Clothing – a Form of Self-Expression', 142]] },
    ],
  },
  11: {
    src: 'English Student’s Book, Level B1.2, 11th Form, Editura ARC, 2025 (ctice id 670)',
    units: [
      { en: 'Knowledge, Skills and Attitudes', ru: 'Знания, умения, отношения', lessons: [
        ['English as a Lingua Franca', 6], ['The More We Study, the More…', 10], ['Choosing the Color of Your Parachute', 14],
        ['Career Portfolio Ideas', 18], ['The Very Core of Being Human', 22]] },
      { en: 'Shaping the Future', ru: 'Создавая будущее', lessons: [
        ['The Future We Live In', 28], ['Environmental Sustainability Matters', 32], ['What’s Your Carbon Footprint?', 36],
        ['Empowering Dreams', 40], ['Finding the Spark', 44]] },
      { en: 'All I Want Is…', ru: 'Всё, чего я хочу…', lessons: [
        ['The Pursuit of Happiness', 50], ['A Fundamental Human Right', 54], ['All I Want Is Education', 58],
        ['The Magic of the Book', 62], ['All I Want for Christmas Is…', 66]] },
      { en: 'What Matters Most', ru: 'Что важнее всего', lessons: [
        ['Blood Is Thicker than Water', 72], ['Reaching a Common Understanding', 76], ['The Cost of Love', 80],
        ['In the News', 84], ['Digital Literacy', 88]] },
      { en: 'Yes, You Can!', ru: 'Да, ты можешь!', lessons: [
        ['Wind of Change', 94], ['The Romantic Change', 98], ['Generation Equality', 102], ['RBG', 106],
        ['Chariots of Fire', 110]] },
      { en: 'What a Wonderful World!', ru: 'Какой чудесный мир!', lessons: [
        ['Cross-Cultural Exchanges', 116], ['Diversity. Inclusion. Equity.', 120], ['Defining Beauty Standards', 124],
        ['Rethinking Museums', 128], ['The Last Frontier', 132]] },
    ],
  },
  12: {
    src: 'English Student’s Book, Level B1.3, 12th Form, Editura ARC, 2023 (ctice id 489)',
    units: [
      { en: 'Because We Are Young', ru: 'Потому что мы молоды', lessons: [
        ['Tomorrow’s Changemakers', 6], ['Life and Style', 10], ['Learn to Say No', 14], ['Career Path', 18],
        ['Top Teenagers', 22]] },
      { en: 'Safe, Warm and Loved', ru: 'В безопасности, тепле и любви', lessons: [
        ['Break the Silence', 30], ['Men Are from Mars, Women Are from Venus', 34], ['Father and Mother, I Love You!', 38],
        ['Beauty Lies in Details', 42], ['Living Smart', 46]] },
      { en: 'Keep Going, Keep Growing', ru: 'Иди вперёд, расти', lessons: [
        ['Education That Inspires', 54], ['Never Stop Learning', 58], ['Believe Bigger, Aim Higher!', 62],
        ['For a Better Tomorrow', 66], ['Priceless Memories', 70]] },
      { en: 'Countries and Cultures', ru: 'Страны и культуры', lessons: [
        ['Canada', 78], ['The Wide Brown Land', 82], ['Land of the Long White Cloud', 86], ['Digging for Identity', 90],
        ['Building a Culture of Dignity', 94]] },
      { en: 'Collect Moments, Not Things', ru: 'Собирай моменты, а не вещи', lessons: [
        ['Explore, Discover!', 102], ['Here, There, and Everywhere', 106], ['Inspiring Destinations', 110],
        ['Only One Earth', 114], ['Choices for Tomorrow', 118]] },
      { en: 'Better Vision for Better Connection', ru: 'Ясный взгляд — крепкие связи', lessons: [
        ['The Miracles of Science', 126], ['Our Changing World', 130], ['We Make IT Happen', 134], ['Mass Media', 138],
        ['Global Challenges', 142]] },
    ],
  },
}

function build(grade: 10 | 11 | 12): { modules: CurriculumModule[]; topics: Topic[] } {
  const { src, units } = BOOKS[grade]
  const modules = units.map((u, i): CurriculumModule => ({
    id: `en${grade}-m${i + 1}`,
    subjectId: 'english',
    gradeLevel: grade,
    order: i + 1,
    title: { en: u.en, ru: u.ru },
    source: `${src}, Unit ${i + 1}`,
  }))
  const topics = units.flatMap((u, i) =>
    u.lessons.map(([title, page], k): Topic => ({
      id: `en${grade}-m${i + 1}-t${k + 1}`,
      subjectId: 'english',
      moduleId: `en${grade}-m${i + 1}`,
      title: { en: title },
      skillArea: `english-${grade}`,
      prerequisites: [],
      difficulty: grade === 10 ? 'basic' : 'intermediate',
      gradeLevel: grade,
      // Unknown until mapped against the BAC specification; "medium" avoids overstating.
      examRelevance: 'medium',
      metadata: { page, source: src },
    })),
  )
  return { modules, topics }
}

const g10 = build(10)
const g11 = build(11)
const g12 = build(12)

export const english10Modules = g10.modules
export const english10Topics = g10.topics
export const english11Modules = g11.modules
export const english11Topics = g11.topics
export const english12Modules = g12.modules
export const english12Topics = g12.topics
