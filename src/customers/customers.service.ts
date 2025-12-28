import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Customer } from './customer.schema';

@Injectable()
export class CustomersService {
  constructor(
    @InjectModel(Customer.name) private customerModel: Model<Customer>,
  ) {}

  async create(customerData: Partial<Customer>): Promise<Customer> {
    const customer = new this.customerModel(customerData);
    return customer.save();
  }

  async findAll(): Promise<Customer[]> {
    return this.customerModel.find().exec();
  }

  async findById(id: string): Promise<Customer | null> {
    return this.customerModel.findById(id).exec();
  }

  async findByExternalId(channel: string, value: string): Promise<Customer | null> {
    return this.customerModel.findOne({
      externalIds: { $elemMatch: { channel, value } },
    }).exec();
  }

  async findByEmail(email: string): Promise<Customer | null> {
    return this.customerModel.findOne({ email }).exec();
  }

  async findByPhone(phone: string): Promise<Customer | null> {
    return this.customerModel.findOne({ phone }).exec();
  }

  async update(id: string, customerData: Partial<Customer>): Promise<Customer | null> {
    return this.customerModel.findByIdAndUpdate(id, customerData, { new: true }).exec();
  }

  async delete(id: string): Promise<Customer | null> {
    return this.customerModel.findByIdAndDelete(id).exec();
  }
}
