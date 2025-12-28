import { Module } from '@nestjs/common';
import { ChannelsModule } from '../../channels/channels.module';
import { AgentsModule } from '../../agents/agents.module';
import { AgentRatesModule } from '../../agent-rates/agent-rates.module';
import { ChannelsSeed } from './channels.seed';
import { AgentsSeed } from './agents.seed';

@Module({
  imports: [ChannelsModule, AgentsModule, AgentRatesModule],
  providers: [ChannelsSeed, AgentsSeed],
  exports: [ChannelsSeed, AgentsSeed],
})
export class SeedModule {}
