export class ExpenseRepository {
  private readonly expenses: any[] = [];

  create(expense: any) {
    this.expenses.push(expense);
    return expense;
  }

  findAll() {
    return this.expenses;
  }
}
