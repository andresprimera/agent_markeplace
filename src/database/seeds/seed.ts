import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { ChannelsSeed } from './channels.seed';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const channelsSeed = app.get(ChannelsSeed);
    await channelsSeed.seed();

    console.log('✓ All seeds completed successfully!');
  } catch (error) {
    console.error('✗ Seeding failed:', error);
    throw error;
  } finally {
    await app.close();
  }
}

bootstrap();
