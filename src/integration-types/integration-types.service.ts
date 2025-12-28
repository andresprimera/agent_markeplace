import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IntegrationType } from './integration-type.schema';

@Injectable()
export class IntegrationTypesService {
  constructor(
    @InjectModel(IntegrationType.name) private integrationTypeModel: Model<IntegrationType>,
  ) {}

  async create(integrationTypeData: Partial<IntegrationType>): Promise<IntegrationType> {
    const integrationType = new this.integrationTypeModel(integrationTypeData);
    return integrationType.save();
  }

  async findAll(): Promise<IntegrationType[]> {
    return this.integrationTypeModel.find().exec();
  }

  async findById(id: string): Promise<IntegrationType | null> {
    return this.integrationTypeModel.findById(id).exec();
  }

  async findByKey(key: string): Promise<IntegrationType | null> {
    return this.integrationTypeModel.findOne({ key }).exec();
  }

  async update(id: string, integrationTypeData: Partial<IntegrationType>): Promise<IntegrationType | null> {
    return this.integrationTypeModel.findByIdAndUpdate(id, integrationTypeData, { new: true }).exec();
  }

  async delete(id: string): Promise<IntegrationType | null> {
    return this.integrationTypeModel.findByIdAndDelete(id).exec();
  }
}
