import { Injectable } from '@nestjs/common';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { ExpenseFilterDto } from './dto/expense-filter.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { Expense } from './interfaces/expense.interface';
import { ExpenseSummary } from './interfaces/expense-summary.interface';
import { ExpenseCategory } from '../../shared/enums/expense-category.enum';

@Injectable()
export class ExpenseService {
  private readonly expenses: Expense[] = [];

  findAll(filter?: ExpenseFilterDto): Expense[] {
    return this.expenses.filter((expense) => this.matchesFilter(expense, filter));
  }

  findOne(id: string): Expense | undefined {
    return this.expenses.find((expense) => expense.id === id);
  }

  create(createExpenseDto: CreateExpenseDto): Expense {
    const expense: Expense = {
      id: Date.now().toString(),
      title: createExpenseDto.title,
      amount: createExpenseDto.amount,
      category: createExpenseDto.category,
      personalization: createExpenseDto.personalization,
      description: createExpenseDto.description,
      spentAt: createExpenseDto.spentAt ?? new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
    this.expenses.push(expense);
    return expense;
  }

  update(id: string, updateExpenseDto: UpdateExpenseDto): Expense | undefined {
    const index = this.expenses.findIndex((expense) => expense.id === id);
    if (index === -1) {
      return undefined;
    }
    const updates = Object.fromEntries(
      Object.entries(updateExpenseDto).filter(([, value]) => value !== undefined),
    ) as Partial<Expense>;

    this.expenses[index] = { ...this.expenses[index], ...updates };
    return this.expenses[index];
  }

  remove(id: string): Expense | undefined {
    const index = this.expenses.findIndex((expense) => expense.id === id);
    if (index === -1) {
      return undefined;
    }
    const [removed] = this.expenses.splice(index, 1);
    return removed;
  }

  removeMany(ids: string): Expense | undefined {
    const idList = ids.split(',').map((value) => value.trim()).filter(Boolean);
    const removed: Expense[] = [];
    for (const id of idList) {
      const expense = this.remove(id);
      if (expense) {
        removed.push(expense);
      }
    }
    return removed[0];
  }

  getSummary(): ExpenseSummary {
    const totalAmount = this.expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const byCategory = this.expenses.reduce<Record<string, number>>((acc, expense) => {
      acc[expense.category] = (acc[expense.category] ?? 0) + expense.amount;
      return acc;
    }, {});

    return {
      totalAmount,
      count: this.expenses.length,
      byCategory,
    };
  }

  getCategories(): string[] {
    return Object.values(ExpenseCategory);
  }

  private matchesFilter(expense: Expense, filter?: ExpenseFilterDto): boolean {
    if (!filter) {
      return true;
    }

    if (filter.category && expense.category !== filter.category) {
      return false;
    }
    if (filter.from && expense.spentAt < filter.from) {
      return false;
    }
    if (filter.to && expense.spentAt > filter.to) {
      return false;
    }
    if (filter.minAmount && expense.amount < filter.minAmount) {
      return false;
    }
    if (filter.maxAmount && expense.amount > filter.maxAmount) {
      return false;
    }
    return true;
  }
}
