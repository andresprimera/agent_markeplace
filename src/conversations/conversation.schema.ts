import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true, collection: 'conversations' })
export class Conversation extends Document {
  @Prop({ type: Types.ObjectId, required: true, index: true })
  clientId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Channel', required: true, index: true })
  channelId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Customer', required: true, index: true })
  customerId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Agent', required: true })
  agentId: Types.ObjectId;

  @Prop({ enum: ['open', 'closed', 'handoff'], default: 'open', index: true })
  status: 'open' | 'closed' | 'handoff';

  @Prop({ default: Date.now })
  startedAt: Date;

  @Prop()
  closedAt?: Date;
}

export const ConversationSchema = SchemaFactory.createForClass(Conversation);

// Compound indexes for common queries
ConversationSchema.index({ clientId: 1, status: 1 });
ConversationSchema.index({ customerId: 1, status: 1 });
