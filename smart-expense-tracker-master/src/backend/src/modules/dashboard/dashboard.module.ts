import { Module } from '@nestjs/common';
import { ExpenseModule } from '../expense/expense.module';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';

@Module({
  imports: [ExpenseModule],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
