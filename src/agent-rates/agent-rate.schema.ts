import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type Currency = 'USD' | 'EUR' | 'COP';
export type RateUnit = 'hour' | 'day' | 'month';
export type BillingModel = 'flat' | 'usage' | 'hybrid';

@Schema({ timestamps: true, collection: 'agent_rates' })
export class AgentRate extends Document {
  @Prop({ type: Types.ObjectId, ref: 'Agent', required: true, index: true })
  agentId: Types.ObjectId;

  @Prop({ required: true })
  value: number;

  @Prop({ required: true, enum: ['USD', 'EUR', 'COP'] })
  currency: Currency;

  @Prop({ required: true, enum: ['hour', 'day', 'month'] })
  unit: RateUnit;

  @Prop({ required: true, enum: ['flat', 'usage', 'hybrid'] })
  billingModel: BillingModel;

  @Prop({ required: true })
  validFrom: Date;

  @Prop()
  validTo?: Date;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({
    type: Number,
    required: true,
    // Represents total billable token units (input + output + others),
    // normalized at the accounting layer.
  })
  includedTokens: number;
}

export const AgentRateSchema = SchemaFactory.createForClass(AgentRate);

// Compound indexes for efficient querying
AgentRateSchema.index({ agentId: 1, isActive: 1 });
AgentRateSchema.index({ agentId: 1, validFrom: 1, validTo: 1 });
