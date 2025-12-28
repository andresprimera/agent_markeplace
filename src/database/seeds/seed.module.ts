import { Module } from '@nestjs/common';
import { ChannelsModule } from '../../channels/channels.module';
import { ChannelsSeed } from './channels.seed';

@Module({
  imports: [ChannelsModule],
  providers: [ChannelsSeed],
  exports: [ChannelsSeed],
})
export class SeedModule {}
