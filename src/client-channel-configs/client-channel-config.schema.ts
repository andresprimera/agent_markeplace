import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

class ToolBinding {
  @Prop({ required: true })
  ability: string;

  @Prop({ type: Types.ObjectId, ref: 'IntegrationInstance', required: true })
  integrationInstanceId: Types.ObjectId;

  @Prop({ required: true })
  tool: string;
}

class Rules {
  @Prop({ default: true })
  inbound: boolean;

  @Prop({ default: true })
  outbound: boolean;

  @Prop({ type: Object })
  businessHours?: any; // Can be expanded to a more specific schema if needed
}

@Schema({ timestamps: true, collection: 'client_channel_configs' })
export class ClientChannelConfig extends Document {
  @Prop({ type: Types.ObjectId, required: true, index: true })
  clientId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Channel', required: true, index: true })
  channelId: Types.ObjectId;

  @Prop({ default: true })
  enabled: boolean;

  @Prop({ type: Types.ObjectId, ref: 'Agent', required: true })
  agentId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Agent' })
  fallbackAgentId?: Types.ObjectId;

  @Prop({ type: [ToolBinding], default: [] })
  toolBindings: ToolBinding[];

  @Prop({ type: Rules, default: () => ({}) })
  rules: Rules;
}

export const ClientChannelConfigSchema = SchemaFactory.createForClass(ClientChannelConfig);

// Compound index for client + channel lookups
ClientChannelConfigSchema.index({ clientId: 1, channelId: 1 });
