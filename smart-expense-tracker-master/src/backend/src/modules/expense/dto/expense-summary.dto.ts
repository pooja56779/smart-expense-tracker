export class ExpenseSummaryDto {
  totalAmount: number;
  count: number;
  byCategory: Record<string, number>;
}
