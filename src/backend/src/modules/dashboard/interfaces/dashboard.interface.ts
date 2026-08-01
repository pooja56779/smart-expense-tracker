export interface DashboardSummary {
  totalAmount: number;
  count: number;
  averageExpense: number;
  byCategory: Record<string, number>;
}
