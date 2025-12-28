import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { ChannelsSeed } from './database/seeds/channels.seed';
import { AgentsSeed } from './database/seeds/agents.seed';
import { AppLoggerService } from './logger/logger.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Set up global logger
  const logger = app.get(AppLoggerService);
  app.useLogger(logger);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Run seeds on startup
  const channelsSeed = app.get(ChannelsSeed);
  await channelsSeed.seed();

  const agentsSeed = app.get(AgentsSeed);
  await agentsSeed.seed();

  const port = process.env.PORT || 3000;
  await app.listen(port);
  logger.log(`Application is running on: http://localhost:${port}`, 'Bootstrap');
}
bootstrap();
