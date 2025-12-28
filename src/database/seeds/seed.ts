import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from '../../app.module';
import { ChannelsSeed } from './channels.seed';
import { AgentsSeed } from './agents.seed';

async function bootstrap() {
  const logger = new Logger('SeedScript');
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const channelsSeed = app.get(ChannelsSeed);
    await channelsSeed.seed();

    const agentsSeed = app.get(AgentsSeed);
    await agentsSeed.seed();

    logger.log('✓ All seeds completed successfully!');
  } catch (error) {
    logger.error('✗ Seeding failed:', error);
    throw error;
  } finally {
    await app.close();
  }
}

bootstrap();
