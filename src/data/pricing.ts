/** The value breakdown table from Block 11 of the client's document. */
export const valueBreakdown: { item: string; value: string; strong?: boolean }[] = [
  { item: '30 supporting explainer videos', value: '₦150,000' },
  { item: '10 additional bonus eBooks', value: '₦50,000' },
  { item: 'Total stated value', value: '₦200,000', strong: true },
  { item: 'Main 30-chapter eBook', value: 'Included' },
  { item: 'Leadership training and certification opportunity', value: 'Additional privilege' },
  { item: 'Affiliate opportunity', value: 'Additional privilege' },
  { item: 'Founding network opportunity', value: 'Additional privilege' },
];

/** Comparison from the brief (Section 22), consistent with Block 12. */
export const offerComparison: { feature: string; founding: string; after: string }[] = [
  { feature: 'Payment illustrated', founding: '₦10,000', after: '₦10,000' },
  { feature: 'Chapters', founding: '30', after: '2' },
  { feature: 'Explainer videos', founding: '30', after: '2' },
  { feature: 'Bonus eBooks', founding: '10', after: 'Not included' },
  { feature: 'Leadership opportunity', founding: 'Eligible', after: 'Not included under this offer' },
  { feature: 'Affiliate opportunity', founding: 'Eligible', after: 'Not included under this offer' },
];

/** Block 12 of the client's document. */
export const futurePricing: { chapters: number; price: string }[] = [
  { chapters: 1, price: '₦5,000' },
  { chapters: 2, price: '₦10,000' },
  { chapters: 5, price: '₦25,000' },
  { chapters: 10, price: '₦50,000' },
  { chapters: 15, price: '₦75,000' },
  { chapters: 20, price: '₦100,000' },
  { chapters: 30, price: '₦150,000' },
];

export const commissionExamples = [1, 10, 20, 50, 100];
