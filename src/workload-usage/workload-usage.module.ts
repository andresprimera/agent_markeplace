import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WorkloadUsage, WorkloadUsageSchema } from './workload-usage.schema';
import { WorkloadUsageService } from './workload-usage.service';
import { TokenAccountingService } from './token-accounting.service';
import { WorkloadAggregationService } from './workload-aggregation.service';
import { AgentRatesModule } from '../agent-rates/agent-rates.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: WorkloadUsage.name, schema: WorkloadUsageSchema },
    ]),
    AgentRatesModule,
  ],
  providers: [
    WorkloadUsageService,
    TokenAccountingService,
    WorkloadAggregationService,
  ],
  exports: [
    WorkloadUsageService,
    TokenAccountingService,
    WorkloadAggregationService,
  ],
})
export class WorkloadUsageModule {}
