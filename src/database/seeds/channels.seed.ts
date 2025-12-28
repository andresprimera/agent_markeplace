import { Injectable } from '@nestjs/common';
import { ChannelsService } from '../../channels/channels.service';
import { ChannelModality, ChannelDirection } from '../../channels/channel.schema';
import { AppLoggerService } from '../../logger/logger.service';

@Injectable()
export class ChannelsSeed {
  constructor(
    private readonly channelsService: ChannelsService,
    private readonly logger: AppLoggerService,
  ) {
    this.logger.setContext('ChannelsSeed');
  }

  async seed() {
    this.logger.log('Seeding channels...');

    // Check if WhatsApp channel already exists
    const existingWhatsApp = await this.channelsService.findByKey('whatsapp');

    if (!existingWhatsApp) {
      const whatsappChannel = await this.channelsService.create({
        key: 'whatsapp',
        name: 'WhatsApp',
        modalities: [ChannelModality.CHAT],
        directions: [ChannelDirection.INBOUND, ChannelDirection.OUTBOUND],
      });
      this.logger.log(`✓ Created WhatsApp channel: ${whatsappChannel._id}`);
    } else {
      this.logger.log('✓ WhatsApp channel already exists');
    }

    this.logger.log('Channels seeding completed!');
  }
}
