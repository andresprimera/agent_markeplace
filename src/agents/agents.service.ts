import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Agent } from './agent.schema';

@Injectable()
export class AgentsService {
  constructor(
    @InjectModel(Agent.name) private agentModel: Model<Agent>,
  ) {}

  async create(agentData: Partial<Agent>): Promise<Agent> {
    const agent = new this.agentModel(agentData);
    return agent.save();
  }

  async findAll(): Promise<Agent[]> {
    return this.agentModel.find().exec();
  }

  async findById(id: string): Promise<Agent | null> {
    return this.agentModel.findById(id).exec();
  }

  async update(id: string, agentData: Partial<Agent>): Promise<Agent | null> {
    return this.agentModel.findByIdAndUpdate(id, agentData, { new: true }).exec();
  }

  async delete(id: string): Promise<Agent | null> {
    return this.agentModel.findByIdAndDelete(id).exec();
  }
}
