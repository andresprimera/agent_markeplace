import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Message } from './message.schema';

@Injectable()
export class MessagesService {
  constructor(
    @InjectModel(Message.name) private messageModel: Model<Message>,
  ) {}

  async create(messageData: Partial<Message>): Promise<Message> {
    const message = new this.messageModel(messageData);
    return message.save();
  }

  async findAll(): Promise<Message[]> {
    return this.messageModel.find().exec();
  }

  async findById(id: string): Promise<Message | null> {
    return this.messageModel.findById(id).exec();
  }

  async findByConversation(conversationId: string): Promise<Message[]> {
    return this.messageModel
      .find({ conversationId: new Types.ObjectId(conversationId) })
      .sort({ createdAt: 1 })
      .exec();
  }

  async findByConversationPaginated(
    conversationId: string,
    limit: number = 50,
    beforeTimestamp?: Date
  ): Promise<Message[]> {
    const query: any = { conversationId: new Types.ObjectId(conversationId) };

    if (beforeTimestamp) {
      query.createdAt = { $lt: beforeTimestamp };
    }

    return this.messageModel
      .find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .exec();
  }

  // Note: Messages are append-only, so update and delete are typically not used
  // but included for completeness
  async delete(id: string): Promise<Message | null> {
    return this.messageModel.findByIdAndDelete(id).exec();
  }
}
