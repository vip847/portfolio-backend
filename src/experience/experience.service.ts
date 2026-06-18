// src/experience/experience.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Experience, ExperienceDocument } from './schemas/experience.schema';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';

@Injectable()
export class ExperienceService {
  constructor(
    @InjectModel(Experience.name) private expModel: Model<ExperienceDocument>,
  ) {}

  async findAll() {
    return this.expModel.find().sort({ createdAt: 1 }).exec();
  }

  async create(dto: CreateExperienceDto) {
    return new this.expModel(dto).save();
  }

  async update(id: string, dto: UpdateExperienceDto) {
    const updated = await this.expModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!updated) throw new NotFoundException('Experience not found');
    return updated;
  }

  async remove(id: string) {
    const deleted = await this.expModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Experience not found');
    return { message: 'Deleted successfully' };
  }
}
