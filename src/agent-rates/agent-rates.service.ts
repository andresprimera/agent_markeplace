import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AgentRate } from './agent-rate.schema';

@Injectable()
export class AgentRatesService {
  constructor(
    @InjectModel(AgentRate.name) private agentRateModel: Model<AgentRate>,
  ) {}

  async create(rateData: Partial<AgentRate>): Promise<AgentRate> {
    const rate = new this.agentRateModel(rateData);
    return rate.save();
  }

  async findAll(): Promise<AgentRate[]> {
    return this.agentRateModel.find().exec();
  }

  async findById(id: string): Promise<AgentRate | null> {
    return this.agentRateModel.findById(id).exec();
  }

  async findByAgentId(agentId: string): Promise<AgentRate[]> {
    return this.agentRateModel.find({ agentId }).exec();
  }

  async findActiveByAgentId(agentId: string): Promise<AgentRate[]> {
    return this.agentRateModel.find({ agentId, isActive: true }).exec();
  }

  async update(id: string, rateData: Partial<AgentRate>): Promise<AgentRate | null> {
    return this.agentRateModel.findByIdAndUpdate(id, rateData, { new: true }).exec();
  }

  async delete(id: string): Promise<AgentRate | null> {
    return this.agentRateModel.findByIdAndDelete(id).exec();
  }
}
