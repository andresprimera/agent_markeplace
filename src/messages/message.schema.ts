import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true, collection: 'messages' })
export class Message extends Document {
  @Prop({ type: Types.ObjectId, ref: 'Conversation', required: true, index: true })
  conversationId: Types.ObjectId;

  @Prop({ enum: ['inbound', 'outbound'], required: true })
  direction: 'inbound' | 'outbound';

  @Prop({ enum: ['text', 'audio', 'image', 'system', 'tool_call'], required: true })
  type: 'text' | 'audio' | 'image' | 'system' | 'tool_call';

  @Prop({ type: Object, required: true })
  payload: any; // Flexible payload for different message types

  @Prop({ default: Date.now, index: true })
  createdAt: Date;
}

export const MessageSchema = SchemaFactory.createForClass(Message);

// Compound index for conversation message retrieval (append-only, chronological)
MessageSchema.index({ conversationId: 1, createdAt: 1 });
