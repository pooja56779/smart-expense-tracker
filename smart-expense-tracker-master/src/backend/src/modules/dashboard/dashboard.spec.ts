import { Test, TestingModule } from '@nestjs/testing';
import { ExpenseService } from '../expense/expense.service';
import { DashboardService } from './dashboard.service';

describe('DashboardService', () => {
  let service: DashboardService;
  let expenseService: ExpenseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DashboardService, ExpenseService],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
    expenseService = module.get<ExpenseService>(ExpenseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('calculates totals and averages from the expense summary', () => {
    expenseService.create({
      title: 'Lunch',
      amount: 20,
      category: 'Food',
    });
    expenseService.create({
      title: 'Taxi',
      amount: 15.5,
      category: 'Transport',
    });

    expect(service.getSummary()).toEqual({
      totalAmount: 35.5,
      count: 2,
      averageExpense: 17.75,
      byCategory: {
        Food: 20,
        Transport: 15.5,
      },
    });
  });

  it('returns zero average when there are no expenses', () => {
    expect(service.getSummary()).toEqual({
      totalAmount: 0,
      count: 0,
      averageExpense: 0,
      byCategory: {},
    });
  });
});
