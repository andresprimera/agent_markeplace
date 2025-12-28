import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { IntegrationInstance } from './integration-instance.schema';

@Injectable()
export class IntegrationInstancesService {
  constructor(
    @InjectModel(IntegrationInstance.name) private integrationInstanceModel: Model<IntegrationInstance>,
  ) {}

  async create(instanceData: Partial<IntegrationInstance>): Promise<IntegrationInstance> {
    const instance = new this.integrationInstanceModel(instanceData);
    return instance.save();
  }

  async findAll(): Promise<IntegrationInstance[]> {
    return this.integrationInstanceModel.find().exec();
  }

  async findById(id: string): Promise<IntegrationInstance | null> {
    return this.integrationInstanceModel.findById(id).exec();
  }

  async findByClient(clientId: string): Promise<IntegrationInstance[]> {
    return this.integrationInstanceModel.find({ clientId: new Types.ObjectId(clientId) }).exec();
  }

  async findByClientAndType(clientId: string, integrationTypeId: string): Promise<IntegrationInstance[]> {
    return this.integrationInstanceModel.find({
      clientId: new Types.ObjectId(clientId),
      integrationTypeId: new Types.ObjectId(integrationTypeId),
    }).exec();
  }

  async update(id: string, instanceData: Partial<IntegrationInstance>): Promise<IntegrationInstance | null> {
    return this.integrationInstanceModel.findByIdAndUpdate(id, instanceData, { new: true }).exec();
  }

  async delete(id: string): Promise<IntegrationInstance | null> {
    return this.integrationInstanceModel.findByIdAndDelete(id).exec();
  }
}
