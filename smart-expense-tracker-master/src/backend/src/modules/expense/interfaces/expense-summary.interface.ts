export interface ExpenseSummary {
  totalAmount: number;
  count: number;
  byCategory: Record<string, number>;
}
