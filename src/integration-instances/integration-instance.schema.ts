import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class IntegrationInstance extends Document {
  @Prop({ type: Types.ObjectId, ref: 'IntegrationType', required: true, index: true })
  integrationTypeId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, required: true, index: true })
  clientId: Types.ObjectId;

  @Prop({ required: true })
  credentialsRef: string; // Reference to encrypted credentials store

  @Prop({ type: Object, default: {} })
  config: Record<string, any>;

  @Prop({ default: true })
  enabled: boolean;
}

export const IntegrationInstanceSchema = SchemaFactory.createForClass(IntegrationInstance);

// Compound index for client + integrationType lookups
IntegrationInstanceSchema.index({ clientId: 1, integrationTypeId: 1 });
