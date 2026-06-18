// src/tech/tech.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tech, TechDocument } from './schemas/tech.schema';
import { CreateTechDto } from './dto/create-tech.dto';
import { UpdateTechDto } from './dto/update-tech.dto';

@Injectable()
export class TechService {
  constructor(@InjectModel(Tech.name) private techModel: Model<TechDocument>) {}

  async findAll() {
    return this.techModel.find().exec();
  }

  async create(dto: CreateTechDto) {
    return new this.techModel(dto).save();
  }

  async update(id: string, dto: UpdateTechDto) {
    const updated = await this.techModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!updated) throw new NotFoundException('Tech item not found');
    return updated;
  }

  async remove(id: string) {
    const deleted = await this.techModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Tech item not found');
    return { message: 'Deleted successfully' };
  }
}
