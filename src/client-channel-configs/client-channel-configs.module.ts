import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientChannelConfig, ClientChannelConfigSchema } from './client-channel-config.schema';
import { ClientChannelConfigsService } from './client-channel-configs.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ClientChannelConfig.name, schema: ClientChannelConfigSchema }]),
  ],
  providers: [ClientChannelConfigsService],
  exports: [ClientChannelConfigsService],
})
export class ClientChannelConfigsModule {}
