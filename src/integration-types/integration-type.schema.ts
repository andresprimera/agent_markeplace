import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true, collection: 'integration_types' })
export class IntegrationType extends Document {
  @Prop({ required: true, unique: true, index: true })
  key: string; // e.g., 'calendly', 'google_calendar'

  @Prop({ required: true })
  category: string; // e.g., 'calendar', 'crm'

  @Prop({ type: [String], required: true })
  tools: string[]; // e.g., ['create_event', 'list_availability']
}

export const IntegrationTypeSchema = SchemaFactory.createForClass(IntegrationType);
