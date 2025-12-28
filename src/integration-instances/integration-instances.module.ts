import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { IntegrationInstance, IntegrationInstanceSchema } from './integration-instance.schema';
import { IntegrationInstancesService } from './integration-instances.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: IntegrationInstance.name, schema: IntegrationInstanceSchema }]),
  ],
  providers: [IntegrationInstancesService],
  exports: [IntegrationInstancesService],
})
export class IntegrationInstancesModule {}
