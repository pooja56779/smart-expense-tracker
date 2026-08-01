import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { ExpenseModule } from './modules/expense/expense.module';
import { HealthModule } from './modules/health/health.module';
import { SharedModule } from './shared/shared.module';

@Module({
  imports: [SharedModule, ExpenseModule, DashboardModule, HealthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
