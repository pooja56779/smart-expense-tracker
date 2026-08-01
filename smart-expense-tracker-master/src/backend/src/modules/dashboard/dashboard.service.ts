import { Injectable } from '@nestjs/common';
import { ExpenseService } from '../expense/expense.service';
import { DashboardSummary } from './interfaces/dashboard.interface';

@Injectable()
export class DashboardService {
  constructor(private readonly expenseService: ExpenseService) {}

  getSummary(): DashboardSummary {
    const expenseSummary = this.expenseService.getSummary();
    const averageExpense = expenseSummary.count > 0
      ? Number((expenseSummary.totalAmount / expenseSummary.count).toFixed(2))
      : 0;

    return {
      totalAmount: expenseSummary.totalAmount,
      count: expenseSummary.count,
      averageExpense,
      byCategory: expenseSummary.byCategory,
    };
  }
}
