import { IsString, IsOptional, IsNumber, IsPositive, IsEnum, IsDateString } from 'class-validator';
import { ExpenseCategory } from '../../../shared/enums/expense-category.enum';

export class UpdateExpenseDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  amount?: number;

  @IsOptional()
  @IsEnum(ExpenseCategory)
  category?: string;

  @IsOptional()
  @IsString()
  personalization?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsDateString()
  spentAt?: string;
}
