import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { ClientChannelConfig } from './client-channel-config.schema';

@Injectable()
export class ClientChannelConfigsService {
  constructor(
    @InjectModel(ClientChannelConfig.name) private clientChannelConfigModel: Model<ClientChannelConfig>,
  ) {}

  async create(configData: Partial<ClientChannelConfig>): Promise<ClientChannelConfig> {
    const config = new this.clientChannelConfigModel(configData);
    return config.save();
  }

  async findAll(): Promise<ClientChannelConfig[]> {
    return this.clientChannelConfigModel.find().exec();
  }

  async findById(id: string): Promise<ClientChannelConfig | null> {
    return this.clientChannelConfigModel.findById(id).exec();
  }

  async findByClientAndChannel(clientId: string, channelId: string): Promise<ClientChannelConfig | null> {
    return this.clientChannelConfigModel.findOne({
      clientId: new Types.ObjectId(clientId),
      channelId: new Types.ObjectId(channelId),
    }).exec();
  }

  async findByClient(clientId: string): Promise<ClientChannelConfig[]> {
    return this.clientChannelConfigModel.find({ clientId: new Types.ObjectId(clientId) }).exec();
  }

  async update(id: string, configData: Partial<ClientChannelConfig>): Promise<ClientChannelConfig | null> {
    return this.clientChannelConfigModel.findByIdAndUpdate(id, configData, { new: true }).exec();
  }

  async delete(id: string): Promise<ClientChannelConfig | null> {
    return this.clientChannelConfigModel.findByIdAndDelete(id).exec();
  }
}
