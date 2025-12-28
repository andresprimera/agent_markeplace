import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { IntegrationType, IntegrationTypeSchema } from './integration-type.schema';
import { IntegrationTypesService } from './integration-types.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: IntegrationType.name, schema: IntegrationTypeSchema }]),
  ],
  providers: [IntegrationTypesService],
  exports: [IntegrationTypesService],
})
export class IntegrationTypesModule {}
