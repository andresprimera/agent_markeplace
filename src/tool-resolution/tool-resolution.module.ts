import { Module } from '@nestjs/common';
import { ToolResolutionService } from './tool-resolution.service';
import { ClientChannelConfigsModule } from '../client-channel-configs/client-channel-configs.module';

@Module({
  imports: [ClientChannelConfigsModule],
  providers: [ToolResolutionService],
  exports: [ToolResolutionService],
})
export class ToolResolutionModule {}
