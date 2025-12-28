import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export enum ChannelModality {
  CHAT = 'chat',
  VOICE = 'voice',
}

export enum ChannelDirection {
  INBOUND = 'inbound',
  OUTBOUND = 'outbound',
}

@Schema({ timestamps: true, collection: 'channels' })
export class Channel extends Document {
  @Prop({ required: true, unique: true, index: true })
  key: string;

  @Prop({ required: true })
  name: string;

  @Prop({ type: [String], enum: Object.values(ChannelModality), required: true })
  modalities: ChannelModality[];

  @Prop({ type: [String], enum: Object.values(ChannelDirection), required: true })
  directions: ChannelDirection[];
}

export const ChannelSchema = SchemaFactory.createForClass(Channel);
