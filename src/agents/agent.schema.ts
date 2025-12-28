import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true, collection: 'agents' })
export class Agent extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  systemPrompt: string;

  @Prop()
  pictureUrl?: string;

  @Prop({ type: [String], required: true })
  abilities: string[]; // e.g., ['book_meeting', 'qualify_lead']
  // NOTE: Agents only define what they can reason about (abilities).
  // They do NOT contain tools or integration logic.
}

export const AgentSchema = SchemaFactory.createForClass(Agent);
