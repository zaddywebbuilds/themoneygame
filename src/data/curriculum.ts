
export type Chapter = { number: number; title: string; description: string[] };
export type Module = { number: string; title: string; from: number; to: number; chapters: Chapter[] };

/** Chapter titles and descriptions: Block 5 of the client's document. */
const chapter: Record<number, [string, string]> = {
  1: ["What Is Money, Really?", "Discover what money actually represents, why it exists and how it functions as a medium of exchange, a unit of account and a store of value. Understand why money is much more than the notes in your wallet or the balance in your bank account."],
  2: ["Where Does Money Come From, and Why Do People Get Paid Differently?", "Explore the different ways people receive money, including labour, business and ownership. Understand the relationship between value creation, economic exchange and the different ways people earn income."],
  3: ["What Is the Difference Between a Need, a Want and a Financial Choice?", "Learn to distinguish between what you genuinely need, what you desire and the choices you make with limited financial resources. Discover the importance of opportunity cost and how to become more intentional about spending."],
  4: ["Why Is Earning Money Not the Same as Keeping Money?", "Understand why receiving an income doesn't automatically translate into financial progress. Learn about expenses, surplus, lifestyle inflation, paying yourself first and allocating money towards your financial future."],
  5: ["What Is a Budget, and Why Does Every Person Need One?", "Discover how to give your money direction before it arrives. Learn how to organise your income, plan essential expenses, allocate resources towards financial goals and create a practical family budget."],
  6: ["Why Should I Save Money, and How Much Should I Save?", "Understand why saving is about more than putting money aside. Discover how to save with purpose, prepare for future needs and create a financial bridge between your present circumstances and future responsibilities."],
  7: ["What Is Debt, and When Can Borrowing Help Me — Or Hurt Me?", "Understand what borrowing really means, why people borrow and how borrowed money can either help you acquire something valuable or create financial obligations that become difficult to manage."],
  8: ["How Can I Use Debt Wisely Without Allowing It to Control My Life?", "Explore the five tests of wise borrowing: purpose, cost, capacity, risk and value. Understand repayment planning, debt-to-income considerations and the importance of maintaining financial breathing room."],
  9: ["Why Is an Emergency Fund So Important?", "Learn why unexpected expenses should not be allowed to destroy your financial plans. Understand how to prepare for emergencies, establish a financial safety reserve and reduce the need for expensive borrowing when life happens."],
  10: ["How Do I Make My Money Work for Me Instead of Working Only for Money?", "Discover the difference between earning money through your labour and building productive ownership. Explore how your time, business activities and assets can become different engines of income generation."],
  11: ["What Is Investing, and Why Should I Invest My Money?", "Understand what investing means, why people invest and how putting money into productive opportunities can help you work towards long-term financial goals. Explore the importance of knowing what you are investing in."],
  12: ["What Should I Understand Before Putting My Money into Any Investment?", "Learn the important questions to ask before investing. Understand the investment itself, who is offering it, how returns are generated, what risks exist and what evidence supports the opportunity."],
  13: ["Why Shouldn't I Put All My Money into One Investment?", "Discover the importance of diversification. Learn why spreading your investments across different opportunities can help reduce your dependence on one company, asset or investment outcome."],
  14: ["How Do Emotions Affect the Way I Handle Money and Investments?", "Understand how fear, greed, excitement and social pressure influence financial decisions. Learn why you should pause, examine the evidence and avoid allowing emotions to make important money decisions for you."],
  15: ["What Is Compound Interest, and Why Is Time So Important to My Money?", "Discover the difference between simple interest and compound growth. Understand the importance of time, consistency, reinvesting returns, fees and inflation in determining how your money grows."],
  16: ["Why Does Higher Potential Return Usually Come with Higher Risk?", "Explore the relationship between potential returns and uncertainty. Understand why higher-return opportunities may involve greater risks and why chasing extraordinary returns without understanding the underlying investment can be dangerous."],
  17: ["What Is the Difference Between Price and Value?", "Learn why the amount something costs is not necessarily what it is worth. Understand how to examine what you receive in exchange for your money and why a low price doesn't automatically represent good value."],
  18: ["When Should I Buy, Hold or Sell an Investment?", "Understand that investing involves more than knowing what to buy. Learn to examine why you bought an investment, what would change your mind and when the evidence may justify holding or selling."],
  19: ["How Do I Turn My Financial Dreams into Real Money Goals?", "Move beyond wishing for a better financial future. Learn to translate financial dreams into measurable goals with clear amounts, timelines, reasons and practical plans."],
  20: ["How Do I Learn to Delay Gratification and Stop Spending Everything I Have Today?", "Discover the importance of resisting unnecessary immediate spending. Learn how to examine your financial priorities and understand why the ability to postpone certain pleasures can support long-term financial progress."],
  21: ["When Is Borrowing Money Smart — And When Does Debt Become a Trap?", "Explore the difference between borrowing that serves a productive purpose and borrowing that creates long-term financial pressure. Understand how borrowing decisions affect future income and financial freedom."],
  22: ["Why Do I Need an Emergency Fund?", "Discover the importance of preparing for unexpected financial situations. Explore the consequences of being financially unprepared and why having an emergency reserve can give you greater control when unexpected expenses arise."],
  23: ["What Is Insurance, and Why Should I Have It?", "Understand the purpose of insurance, the importance of knowing what is covered and excluded, and how financial protection can help individuals and families manage unexpected losses."],
  24: ["How Do Banks, Credit, Digital Payments and \"Easy Money\" Change the Way I Spend?", "Explore how modern banking, credit facilities, digital payments and convenient financial services influence spending behaviour. Learn why convenience can make spending easier and financial discipline more important."],
  25: ["Why Does Earning More Money Not Necessarily Make Me Wealthy?", "Understand the difference between income and wealth. Discover why what you own, what you owe, what you retain and how you allocate your resources all matter when evaluating your financial position."],
  26: ["How Should I Think About Giving, Generosity and Using Money to Help Other People?", "Explore the place of generosity in personal finance. Understand how money can become a tool for kindness, responsibility, contribution and positive change beyond your immediate needs."],
  27: ["What Are Taxes, and Why Do I Need to Understand Them?", "Understand why taxes are part of the financial system, why individuals need to know their tax responsibilities and how understanding taxation can help you make more informed financial decisions."],
  28: ["How Do I Protect My Money from Scams, Fraud and Financial Manipulation?", "Learn to recognise financial warning signs, question unrealistic promises, examine evidence and protect your hard-earned money from fraudulent schemes and financial manipulation."],
  29: ["How Do My Emotions, Habits and the People Around Me Affect My Money?", "Discover how personal habits, social pressure, relationships, emotions and everyday influences shape your financial behaviour and the decisions you make with money."],
  30: ["What Is Money Really For — And How Do I Know When I Have Enough?", "Go beyond the endless pursuit of more money. Reflect on the purpose of wealth, the meaning of enough and how to make financial decisions that support a meaningful and fulfilling life."],
};

const chapters = (from: number, to: number): Chapter[] =>
  Array.from({ length: to - from + 1 }, (_, i) => ({ number: from + i, title: chapter[from + i][0], description: [chapter[from + i][1]] }));

export const modules: Module[] = [
  { number: '01', title: 'Understanding Money and Making Financial Decisions', from: 1, to: 5, chapters: chapters(1, 5) },
  { number: '02', title: 'Saving, Debt and Financial Security', from: 6, to: 10, chapters: chapters(6, 10) },
  { number: '03', title: 'Investing and Wealth Creation', from: 11, to: 18, chapters: chapters(11, 18) },
  { number: '04', title: 'Financial Discipline and Protecting Your Future', from: 19, to: 24, chapters: chapters(19, 24) },
  { number: '05', title: 'Financial Wisdom for Life', from: 25, to: 30, chapters: chapters(25, 30) },
];
