import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Channel } from './channel.schema';

@Injectable()
export class ChannelsService {
  constructor(
    @InjectModel(Channel.name) private channelModel: Model<Channel>,
  ) {}

  async create(channelData: Partial<Channel>): Promise<Channel> {
    const channel = new this.channelModel(channelData);
    return channel.save();
  }

  async findAll(): Promise<Channel[]> {
    return this.channelModel.find().exec();
  }

  async findById(id: string): Promise<Channel | null> {
    return this.channelModel.findById(id).exec();
  }

  async findByKey(key: string): Promise<Channel | null> {
    return this.channelModel.findOne({ key }).exec();
  }

  async update(id: string, channelData: Partial<Channel>): Promise<Channel | null> {
    return this.channelModel.findByIdAndUpdate(id, channelData, { new: true }).exec();
  }

  async delete(id: string): Promise<Channel | null> {
    return this.channelModel.findByIdAndDelete(id).exec();
  }
}
