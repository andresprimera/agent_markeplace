import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

class ExternalId {
  @Prop({ required: true })
  channel: string;

  @Prop({ required: true })
  value: string;
}

@Schema({ timestamps: true, collection: 'customers' })
export class Customer extends Document {
  @Prop()
  name?: string;

  @Prop()
  email?: string;

  @Prop()
  phone?: string;

  @Prop({ type: [ExternalId], default: [] })
  externalIds: ExternalId[];

  @Prop({ type: Object })
  metadata?: Record<string, any>;
}

export const CustomerSchema = SchemaFactory.createForClass(Customer);

// Index for external ID lookups (channel-specific customer resolution)
CustomerSchema.index({ 'externalIds.channel': 1, 'externalIds.value': 1 });
