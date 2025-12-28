import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true, collection: 'workload_usage' })
export class WorkloadUsage extends Document {
  @Prop({ type: Types.ObjectId, required: true, index: true })
  clientId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Agent', required: true, index: true })
  agentId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'IntegrationInstance', required: true, index: true })
  integrationInstanceId: Types.ObjectId;

  @Prop({ required: true, index: true })
  periodStart: Date;

  @Prop({ required: true, index: true })
  periodEnd: Date;

  @Prop({
    type: Number,
    required: true,
    default: 0,
    // Represents total billable token units (input + output + others),
    // normalized at the accounting layer.
  })
  tokensUsed: number;

  @Prop({
    type: Number,
    required: true,
    // Snapshot from AgentRate at period start.
    // Represents total billable token units (input + output + others),
    // normalized at the accounting layer.
  })
  includedTokens: number;

  @Prop({ required: true })
  workloadRatio: number; // tokensUsed / includedTokens

  @Prop({ required: true, default: false })
  exceeded: boolean; // workloadRatio > 1

  @Prop({ required: true, default: () => new Date() })
  createdAt: Date;
}

export const WorkloadUsageSchema = SchemaFactory.createForClass(WorkloadUsage);

// Compound indexes for efficient querying
WorkloadUsageSchema.index({ clientId: 1, periodStart: 1, periodEnd: 1 });
WorkloadUsageSchema.index({ agentId: 1, periodStart: 1, periodEnd: 1 });
WorkloadUsageSchema.index({ integrationInstanceId: 1, periodStart: 1, periodEnd: 1 });
WorkloadUsageSchema.index({ clientId: 1, agentId: 1, periodStart: 1 });
