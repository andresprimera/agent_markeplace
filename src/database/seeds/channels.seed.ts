import { Injectable } from '@nestjs/common';
import { ChannelsService } from '../../channels/channels.service';
import { ChannelModality, ChannelDirection } from '../../channels/channel.schema';

@Injectable()
export class ChannelsSeed {
  constructor(private readonly channelsService: ChannelsService) {}

  async seed() {
    console.log('Seeding channels...');

    // Check if WhatsApp channel already exists
    const existingWhatsApp = await this.channelsService.findByKey('whatsapp');

    if (!existingWhatsApp) {
      const whatsappChannel = await this.channelsService.create({
        key: 'whatsapp',
        name: 'WhatsApp',
        modalities: [ChannelModality.CHAT],
        directions: [ChannelDirection.INBOUND, ChannelDirection.OUTBOUND],
      });
      console.log('✓ Created WhatsApp channel:', whatsappChannel._id);
    } else {
      console.log('✓ WhatsApp channel already exists');
    }

    console.log('Channels seeding completed!');
  }
}
