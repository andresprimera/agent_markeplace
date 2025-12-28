import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AgentRate, AgentRateSchema } from './agent-rate.schema';
import { AgentRatesService } from './agent-rates.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: AgentRate.name, schema: AgentRateSchema }]),
  ],
  providers: [AgentRatesService],
  exports: [AgentRatesService],
})
export class AgentRatesModule {}
