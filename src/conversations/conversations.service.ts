import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Conversation } from './conversation.schema';

@Injectable()
export class ConversationsService {
  constructor(
    @InjectModel(Conversation.name) private conversationModel: Model<Conversation>,
  ) {}

  async create(conversationData: Partial<Conversation>): Promise<Conversation> {
    const conversation = new this.conversationModel(conversationData);
    return conversation.save();
  }

  async findAll(): Promise<Conversation[]> {
    return this.conversationModel.find().exec();
  }

  async findById(id: string): Promise<Conversation | null> {
    return this.conversationModel.findById(id).exec();
  }

  async findByCustomer(customerId: string): Promise<Conversation[]> {
    return this.conversationModel.find({ customerId: new Types.ObjectId(customerId) }).exec();
  }

  async findByClient(clientId: string): Promise<Conversation[]> {
    return this.conversationModel.find({ clientId: new Types.ObjectId(clientId) }).exec();
  }

  async findByStatus(status: 'open' | 'closed' | 'handoff'): Promise<Conversation[]> {
    return this.conversationModel.find({ status }).exec();
  }

  async findOpenByCustomer(customerId: string): Promise<Conversation | null> {
    return this.conversationModel.findOne({
      customerId: new Types.ObjectId(customerId),
      status: 'open',
    }).exec();
  }

  async update(id: string, conversationData: Partial<Conversation>): Promise<Conversation | null> {
    return this.conversationModel.findByIdAndUpdate(id, conversationData, { new: true }).exec();
  }

  async close(id: string): Promise<Conversation | null> {
    return this.conversationModel.findByIdAndUpdate(
      id,
      { status: 'closed', closedAt: new Date() },
      { new: true }
    ).exec();
  }

  async delete(id: string): Promise<Conversation | null> {
    return this.conversationModel.findByIdAndDelete(id).exec();
  }
}
