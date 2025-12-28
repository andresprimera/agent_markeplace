import { Injectable } from '@nestjs/common';
import { AgentsService } from '../../agents/agents.service';
import { AgentRatesService } from '../../agent-rates/agent-rates.service';
import { AppLoggerService } from '../../logger/logger.service';

@Injectable()
export class AgentsSeed {
  constructor(
    private readonly agentsService: AgentsService,
    private readonly agentRatesService: AgentRatesService,
    private readonly logger: AppLoggerService,
  ) {
    this.logger.setContext('AgentsSeed');
  }

  async seed() {
    this.logger.log('Seeding agents...');

    // Check if any agents already exist
    const existingAgents = await this.agentsService.findAll();

    if (existingAgents.length === 0) {
      // Create a sample Sales Assistant agent
      const salesAgent = await this.agentsService.create({
        name: 'Sales Assistant',
        systemPrompt: 'You are a helpful sales assistant that can qualify leads and book meetings. Always be professional and courteous.',
        pictureUrl: 'https://example.com/avatars/sales-assistant.png',
        abilities: ['qualify_lead', 'book_meeting', 'send_email'],
      });
      this.logger.log(`✓ Created Sales Assistant agent: ${salesAgent._id}`);

      // Create rate for the Sales Assistant
      const salesAgentRate = await this.agentRatesService.create({
        agentId: salesAgent._id,
        value: 100,
        currency: 'USD',
        unit: 'hour',
        billingModel: 'usage',
        validFrom: new Date(),
        isActive: true,
        includedTokens: 1000000,
      });
      this.logger.log(`✓ Created rate for Sales Assistant: ${salesAgentRate._id}`);
    } else {
      this.logger.log('✓ Agents already exist, skipping seed');
    }

    this.logger.log('Agents seeding completed!');
  }
}
