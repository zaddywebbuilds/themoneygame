/**
 * Conversion helpers added on John's review of Dec 13.
 * Every chapter number below points at a real chapter title in curriculum.ts.
 * Nothing here is a claim about results: these are learning topics only.
 */

/** "What could change": a situation the reader recognises, and the lesson that speaks to it. */
export const outcomes: { situation: string; learn: string; chapters: number[] }[] = [
  { situation: 'Your salary disappears before month-end.', learn: 'Learn how to create a realistic spending and savings plan.', chapters: [4, 5] },
  { situation: "You want to invest but don't know where to begin.", learn: 'Learn how to evaluate investment opportunities before committing money.', chapters: [11, 12] },
  { situation: 'Unexpected expenses disrupt your plans.', learn: 'Understand how to prepare an emergency fund.', chapters: [9, 22] },
  { situation: 'You borrow money to survive until payday.', learn: 'Learn how to assess borrowing costs and repayment obligations.', chapters: [7, 8, 21] },
  { situation: "Your income increases but your savings don't.", learn: 'Understand lifestyle inflation and intentional spending.', chapters: [4, 25] },
  { situation: 'You are concerned about retirement.', learn: 'Learn how to establish measurable long-term financial goals.', chapters: [19] },
  { situation: 'You are afraid of financial scams.', learn: 'Learn how to recognise suspicious financial promises.', chapters: [28] },
  { situation: 'You want your children to do better financially.', learn: 'Build the understanding you can pass on at home, starting with a practical family budget.', chapters: [5] },
];

/** The 30-second money check. Answers stay in the browser and are never sent anywhere. */
export const quiz: { question: string; chapters: number[] }[] = [
  { question: 'Do you know exactly where your money goes every month?', chapters: [3, 4, 5] },
  { question: 'Do you have money set aside for unexpected expenses?', chapters: [6, 9, 22] },
  { question: 'Can you explain how compound interest works?', chapters: [10, 11, 15] },
  { question: 'Do you know how to evaluate an investment opportunity before committing your money?', chapters: [12, 13, 16, 28] },
  { question: 'Do you have a financial plan for retirement?', chapters: [19, 23, 25, 30] },
];
export const quizAnswers = ['Yes', 'Not really', "I'm not sure"] as const;
/** Shown when every answer is Yes: the module that takes a confident reader further. */
export const quizGoFurther = [25, 26, 29, 30];

/** "What would you like to understand better?" filter on the curriculum. */
export const topics: { label: string; chapters: number[] }[] = [
  { label: 'Managing my salary', chapters: [3, 4, 5, 20, 25] },
  { label: 'Saving money', chapters: [6, 9, 19, 22] },
  { label: 'Understanding debt', chapters: [7, 8, 21, 24] },
  { label: 'Starting to invest', chapters: [11, 12, 13, 15, 16, 17, 18] },
  { label: 'Avoiding scams', chapters: [12, 14, 16, 28] },
  { label: 'Planning for retirement', chapters: [15, 19, 23, 25, 30] },
  { label: 'Building financial discipline', chapters: [3, 5, 14, 20, 29] },
];

/** Monthly contribution illustration. */
export const contributionAmounts = [5000, 10000, 25000, 50000, 100000];
export const contributionYears = [1, 5, 10, 15, 20];

/** Event to open the curriculum on a set of chapters (used by the money check). */
export const RECOMMEND_EVENT = 'mg:recommend';
export const recommend = (chapters: number[]) => {
  window.dispatchEvent(new CustomEvent(RECOMMEND_EVENT, { detail: chapters }));
  document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
