import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { WorkloadUsage } from './workload-usage.schema';

@Injectable()
export class WorkloadUsageService {
  constructor(
    @InjectModel(WorkloadUsage.name)
    private workloadUsageModel: Model<WorkloadUsage>,
  ) {}

  async create(usageData: Partial<WorkloadUsage>): Promise<WorkloadUsage> {
    const usage = new this.workloadUsageModel(usageData);
    return usage.save();
  }

  async findAll(): Promise<WorkloadUsage[]> {
    return this.workloadUsageModel.find().exec();
  }

  async findById(id: string): Promise<WorkloadUsage | null> {
    return this.workloadUsageModel.findById(id).exec();
  }

  async findByIntegrationInstance(
    integrationInstanceId: string,
  ): Promise<WorkloadUsage[]> {
    return this.workloadUsageModel
      .find({ integrationInstanceId })
      .sort({ periodStart: -1 })
      .exec();
  }

  async findByClient(clientId: string): Promise<WorkloadUsage[]> {
    return this.workloadUsageModel
      .find({ clientId })
      .sort({ periodStart: -1 })
      .exec();
  }

  async findByClientAndPeriod(
    clientId: string,
    periodStart: Date,
    periodEnd: Date,
  ): Promise<WorkloadUsage[]> {
    return this.workloadUsageModel
      .find({
        clientId,
        periodStart: { $gte: periodStart },
        periodEnd: { $lte: periodEnd },
      })
      .exec();
  }

  async findByIntegrationInstanceAndPeriod(
    integrationInstanceId: string,
    periodStart: Date,
    periodEnd: Date,
  ): Promise<WorkloadUsage | null> {
    return this.workloadUsageModel
      .findOne({
        integrationInstanceId,
        periodStart,
        periodEnd,
      })
      .exec();
  }

  async findExceededWorkloads(clientId?: string): Promise<WorkloadUsage[]> {
    const filter: any = { exceeded: true };
    if (clientId) {
      filter.clientId = clientId;
    }
    return this.workloadUsageModel.find(filter).sort({ periodStart: -1 }).exec();
  }

  async update(
    id: string,
    usageData: Partial<WorkloadUsage>,
  ): Promise<WorkloadUsage | null> {
    return this.workloadUsageModel
      .findByIdAndUpdate(id, usageData, { new: true })
      .exec();
  }

  async delete(id: string): Promise<WorkloadUsage | null> {
    return this.workloadUsageModel.findByIdAndDelete(id).exec();
  }
}
