import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiResponse } from '../../shared/decorators/api-response.decorator';
import { MESSAGES } from '../../shared/constants/message.constants';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { DeleteExpenseDto } from './dto/delete-expense.dto';
import { ExpenseFilterDto } from './dto/expense-filter.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { ExpenseService } from './expense.service';

@Controller('expenses')
export class ExpenseController {
  constructor(private readonly expenseService: ExpenseService) {}

  @Get()
  findAll(@Query() filter: ExpenseFilterDto) {
    return this.expenseService.findAll(filter);
  }

  @Get('categories')
  findCategories() {
    return this.expenseService.getCategories();
  }

  @Get('summary')
  getSummary() {
    return this.expenseService.getSummary();
  }

  @Get(':id')
  @ApiResponse(MESSAGES.EXPENSE_FETCHED)
  findOne(@Param('id') id: string) {
    return this.expenseService.findOne(id);
  }

  @Post()
  @ApiResponse(MESSAGES.EXPENSE_CREATED)
  create(@Body() createExpenseDto: CreateExpenseDto) {
    return this.expenseService.create(createExpenseDto);
  }

  @Patch(':id')
  @ApiResponse(MESSAGES.EXPENSE_UPDATED)
  update(@Param('id') id: string, @Body() updateExpenseDto: UpdateExpenseDto) {
    return this.expenseService.update(id, updateExpenseDto);
  }

  @Delete(':id')
  @ApiResponse(MESSAGES.EXPENSE_DELETED)
  remove(@Param('id') id: string) {
    return this.expenseService.remove(id);
  }

  @Delete()
  @ApiResponse(MESSAGES.EXPENSES_DELETED)
  removeMany(@Body() deleteExpenseDto: DeleteExpenseDto) {
    return this.expenseService.removeMany(deleteExpenseDto.id);
  }
}
