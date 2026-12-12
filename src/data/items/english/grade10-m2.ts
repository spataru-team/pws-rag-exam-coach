import type { QuickItem } from '@/types'

/**
 * English grade 10 (B1), Unit 2 "Family and communication".
 * Written from the lessons of the grade-10 English textbook; every item cites the printed page.
 */
const b = { subjectId: 'english', status: 'approved', lang: 'en' } as const
const T = (n: number) => `en10-m2-t${n}`

export const english10M2Items: QuickItem[] = [
  // t1 Family types, possessive case (p. 34–37)
  { ...b, id: 'e10m2-t1-1', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 34 },
    prompt: 'Complete the phrase that means "having a good relationship with someone": "someone you get on ___ with".',
    options: ['well', 'up', 'after', 'for'], correct: 0 },
  { ...b, id: 'e10m2-t1-2', topicId: T(1), difficulty: 'intermediate', type: 'match', source: { page: 34 },
    prompt: 'Match the phrases with their meanings.',
    left: ['someone who drives you mad', 'someone you look up to', 'someone you take after'],
    right: ['someone who makes you very angry', 'someone you have a great deal of respect for', 'someone you resemble in appearance or character', 'someone you rarely see'],
    pairs: [0, 1, 2] },
  { ...b, id: 'e10m2-t1-3', topicId: T(1), difficulty: 'intermediate', type: 'mcq', source: { page: 35 },
    prompt: 'According to the text, what percentage of American children were living with their two parents by 1960?',
    options: ['78 percent', '75 percent', '50 percent', '7 or 8 percent'], correct: 0 },
  { ...b, id: 'e10m2-t1-4', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 36 },
    prompt: 'Complete: "Men are often expected to be the ___ in a family."',
    options: ['breadwinner', 'resilience', 'togetherness', 'claim'], correct: 0 },
  { ...b, id: 'e10m2-t1-5', topicId: T(1), difficulty: 'intermediate', type: 'mcq', source: { page: 37 },
    prompt: 'Choose the correct form: "Our organisation strives towards ___."',
    options: ['the elimination of poverty', 'poverty\'s elimination', 'poverties elimination', 'the poverty elimination\'s'], correct: 0 },

  // t2 Family idioms, parents and teens (p. 38–41)
  { ...b, id: 'e10m2-t2-1', topicId: T(2), difficulty: 'basic', type: 'match', source: { page: 38 },
    prompt: 'Match the idioms with their meanings.',
    left: ['as different as chalk and cheese', 'like two peas in a pod', 'to get on like a house on fire', 'the spitting image of'],
    right: ['completely different', 'very similar', 'to be very good friends quickly', 'looking exactly like', 'to argue all the time'],
    pairs: [0, 1, 2, 3] },
  { ...b, id: 'e10m2-t2-2', topicId: T(2), difficulty: 'intermediate', type: 'mcq', source: { page: 39 },
    prompt: 'According to the text, why do children need their parents to make decisions?',
    options: ['They are not mature enough to take care of themselves.', 'Parents enjoy controlling them.', 'Schools require it.', 'Children prefer not to choose.'], correct: 0 },
  { ...b, id: 'e10m2-t2-3', topicId: T(2), difficulty: 'basic', type: 'mcq', source: { page: 41 },
    prompt: 'Choose the article: "I never saw ___ ugly thing in my life."',
    options: ['an', 'a', 'the', '—'], correct: 0 },
  { ...b, id: 'e10m2-t2-4', topicId: T(2), difficulty: 'intermediate', type: 'order', source: { page: 41 },
    prompt: 'Put the parts of a pie-chart description in the right order.',
    items: ['Introduction: one sentence explaining what the graph shows', 'Body: key features with more details', 'Conclusion: two sentences summarising the main trends'] },
  { ...b, id: 'e10m2-t2-5', topicId: T(2), difficulty: 'intermediate', type: 'mcq', source: { page: 39 },
    prompt: 'What does the text say is "totally normal" for teens?',
    options: ['to form their own opinions, thoughts and values', 'to stop talking to their parents', 'to leave home at 14', 'to agree with everything parents say'], correct: 0 },

  // t3 Smart homes, sequence of tenses (p. 42–45)
  { ...b, id: 'e10m2-t3-1', topicId: T(3), difficulty: 'intermediate', type: 'mcq', source: { page: 45 },
    prompt: 'Choose the correct tense: "The old lady wanted to know exactly who ___ into her flat while she was away."',
    options: ['had broken', 'breaks', 'would break', 'has broken'], correct: 0 },
  { ...b, id: 'e10m2-t3-2', topicId: T(3), difficulty: 'intermediate', type: 'mcq', source: { page: 45 },
    prompt: 'Choose the correct tense: "Who told you that we ___ for London?"',
    options: ['were leaving', 'will leave', 'leave', 'have left'], correct: 0 },
  { ...b, id: 'e10m2-t3-3', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 45 },
    prompt: 'Choose the correct tense: "Look at the clouds, do you think it ___?"',
    options: ['will rain', 'rained', 'had rained', 'was raining'], correct: 0 },
  { ...b, id: 'e10m2-t3-4', topicId: T(3), difficulty: 'intermediate', type: 'multi', source: { page: 43 },
    prompt: 'What can the smart home owner from San Francisco do with her smartphone, according to the text? Choose all correct.',
    options: ['turn off the light', 'turn on the oven', 'watch the children through video surveillance', 'cook dinner without any food'], correct: [0, 1, 2] },
  { ...b, id: 'e10m2-t3-5', topicId: T(3), difficulty: 'intermediate', type: 'mcq', source: { page: 43 },
    prompt: 'Why was nothing taken when the house was broken into?',
    options: ['the security system set off the alarm and the police came on time', 'the door was too strong', 'the family was at home', 'the burglars changed their minds'], correct: 0 },

  // t4 Letters vs digital communication, modal verbs of probability (p. 46–49)
  { ...b, id: 'e10m2-t4-1', topicId: T(4), difficulty: 'intermediate', type: 'mcq', source: { page: 48 },
    prompt: 'Choose the modal: "Irene is happy. She ___ done well on the test." (almost certain)',
    options: ['must have', 'can\'t have', 'mustn\'t', 'should'], correct: 0 },
  { ...b, id: 'e10m2-t4-2', topicId: T(4), difficulty: 'intermediate', type: 'mcq', source: { page: 48 },
    prompt: 'Which form do we use when we are almost 100 percent sure about something in the PRESENT?',
    options: ['must + verb', 'must have + past participle', 'might have + past participle', 'can\'t have + past participle'], correct: 0 },
  { ...b, id: 'e10m2-t4-3', topicId: T(4), difficulty: 'basic', type: 'multi', source: { page: 46 },
    prompt: 'Which words belong to PAPER communication? Choose all correct.',
    options: ['envelope', 'postage stamp', 'stationery', 'inbox', 'emoticon'], correct: [0, 1, 2] },
  { ...b, id: 'e10m2-t4-4', topicId: T(4), difficulty: 'intermediate', type: 'mcq', source: { page: 47 },
    prompt: 'According to the article, what sign shows that people have been writing more letters recently?',
    options: ['a rise in stationery sales', 'more post offices opening', 'cheaper stamps', 'fewer emails sent'], correct: 0 },
  { ...b, id: 'e10m2-t4-5', topicId: T(4), difficulty: 'intermediate', type: 'mcq', source: { page: 47 },
    prompt: 'What is the main difference between letters and emails, according to the text?',
    options: ['Emails are quickly deleted, while letters stay around for longer.', 'Letters are faster.', 'Emails are more personal.', 'There is no difference.'], correct: 0 },

  // t5 Letters to remember, informal letters, review (p. 50–57)
  { ...b, id: 'e10m2-t5-1', topicId: T(5), difficulty: 'intermediate', type: 'mcq', source: { page: 54 },
    prompt: 'Match the answer: "Where is my birthday cake?" – "___"',
    options: ['David might have forgotten to buy it.', 'She can\'t have spoken.', 'It may have begun.', 'She must have been late for work.'], correct: 0 },
  { ...b, id: 'e10m2-t5-2', topicId: T(5), difficulty: 'basic', type: 'mcq', source: { page: 54 },
    prompt: 'Complete: "Look at Jane! She is the ___ her mother."',
    options: ['spitting image of', 'chalk and cheese with', 'house on fire of', 'two peas of'], correct: 0 },
  { ...b, id: 'e10m2-t5-3', topicId: T(5), difficulty: 'intermediate', type: 'mcq', source: { page: 53 },
    prompt: 'In the letter to his daughters, why does the father say he ran for President?',
    options: ['because of what he wanted for them and for every child in the nation', 'to become famous', 'to move to a bigger house', 'because his friends asked him'], correct: 0 },
  { ...b, id: 'e10m2-t5-4', topicId: T(5), difficulty: 'intermediate', type: 'mcq', source: { page: 56 },
    prompt: 'Rewrite with a modal of probability: "Henry Ellis was born in London." →',
    options: ['He might have been born in London.', 'He must be born in London.', 'He can born in London.', 'He might born in London.'], correct: 0 },
  { ...b, id: 'e10m2-t5-5', topicId: T(5), difficulty: 'intermediate', type: 'mcq', source: { page: 56 },
    prompt: 'In the summary of "David Copperfield", who treats David unkindly?',
    options: ['his stepfather, Mr. Murdstone', 'the Peggotty family', 'his aunt', 'Dora'], correct: 0 },
]
