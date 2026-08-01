import { Controller, Get } from '@nestjs/common';
import { ApiResponse } from '../../shared/decorators/api-response.decorator';
import { MESSAGES } from '../../shared/constants/message.constants';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  getSummary() {
    return this.dashboardService.getSummary();
  }
}
