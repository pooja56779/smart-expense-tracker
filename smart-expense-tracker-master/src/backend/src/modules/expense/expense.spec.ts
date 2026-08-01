import { Test, TestingModule } from '@nestjs/testing';
import { ExpenseService } from './expense.service';

describe('ExpenseService', () => {
  let service: ExpenseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ExpenseService],
    }).compile();

    service = module.get<ExpenseService>(ExpenseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates an expense with timestamps and defaults', () => {
    const before = Date.now();
    const expense = service.create({
      title: 'Lunch',
      amount: 20,
      category: 'Food',
    });
    const after = Date.now();

    expect(expense.title).toBe('Lunch');
    expect(expense.amount).toBe(20);
    expect(expense.category).toBe('Food');
    expect(expense.spentAt).toBeDefined();
    expect(new Date(expense.spentAt).toISOString()).toBe(expense.spentAt);
    expect(new Date(expense.createdAt).getTime()).toBeGreaterThanOrEqual(
      before,
    );
    expect(new Date(expense.createdAt).getTime()).toBeLessThanOrEqual(after);
    expect(service.findAll()).toHaveLength(1);
  });

  it('uses the provided spentAt when creating an expense', () => {
    const expense = service.create({
      title: 'Subscription',
      amount: 10,
      category: 'Other',
      spentAt: '2026-08-01T10:00:00.000Z',
    });

    expect(expense.spentAt).toBe('2026-08-01T10:00:00.000Z');
  });

  it('filters expenses by category, date range, and amount', () => {
    const food = service.create({
      title: 'Lunch',
      amount: 20,
      category: 'Food',
      spentAt: '2026-08-01T10:00:00.000Z',
    });
    const transport = service.create({
      title: 'Taxi',
      amount: 15,
      category: 'Transport',
      spentAt: '2026-08-02T10:00:00.000Z',
    });
    const utilities = service.create({
      title: 'Power bill',
      amount: 100,
      category: 'Utilities',
      spentAt: '2026-08-03T10:00:00.000Z',
    });

    expect(service.findAll({ category: 'Food' })).toEqual([food]);
    expect(
      service.findAll({
        from: '2026-08-02T00:00:00.000Z',
        to: '2026-08-03T00:00:00.000Z',
      }),
    ).toEqual([transport]);
    expect(service.findAll({ minAmount: 20, maxAmount: 100 })).toEqual([
      food,
      utilities,
    ]);
  });

  it('updates and removes expenses', () => {
    const expense = service.create({
      title: 'Lunch',
      amount: 20,
      category: 'Food',
    });

    const updated = service.update(expense.id, {
      title: 'Team lunch',
      amount: 25,
      category: undefined as unknown as string,
    });

    expect(updated).toMatchObject({
      id: expense.id,
      title: 'Team lunch',
      amount: 25,
      category: 'Food',
    });

    expect(service.remove(expense.id)).toMatchObject({ id: expense.id });
    expect(service.findOne(expense.id)).toBeUndefined();
    expect(service.remove(expense.id)).toBeUndefined();
    expect(service.update('missing', { title: 'Nope' })).toBeUndefined();
  });

  it('removes multiple expenses from a comma-separated id list', () => {
    const first = service.create({
      title: 'Lunch',
      amount: 20,
      category: 'Food',
    });
    const second = service.create({
      title: 'Taxi',
      amount: 15,
      category: 'Transport',
    });
    const third = service.create({
      title: 'Coffee',
      amount: 5,
      category: 'Food',
    });

    expect(
      service.removeMany(`${first.id}, ${second.id}, ${third.id}`),
    ).toMatchObject({
      id: first.id,
    });
    expect(service.findAll()).toHaveLength(0);
  });

  it('summarizes expenses and returns known categories', () => {
    service.create({ title: 'Lunch', amount: 20, category: 'Food' });
    service.create({ title: 'Taxi', amount: 15, category: 'Transport' });
    service.create({ title: 'Coffee', amount: 5, category: 'Food' });

    expect(service.getSummary()).toEqual({
      totalAmount: 40,
      count: 3,
      byCategory: {
        Food: 25,
        Transport: 15,
      },
    });

    expect(service.getCategories()).toEqual([
      'Food',
      'Transport',
      'Utilities',
      'Entertainment',
      'Health',
      'Other',
    ]);
  });
});
