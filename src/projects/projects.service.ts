import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Project, ProjectDocument } from './schemas/project.schema';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name) private projectModel: Model<ProjectDocument>,
  ) {}

  async findAll() {
    return this.projectModel.find().sort({ createdAt: -1 }).exec();
  }

  async create(createProjectDto: CreateProjectDto) {
    const newProject = new this.projectModel(createProjectDto);
    return newProject.save();
  }

  async update(id: string, updateProjectDto: UpdateProjectDto) {
    const updated = await this.projectModel.findByIdAndUpdate(
      id,
      updateProjectDto,
      { new: true },
    );
    if (!updated) throw new NotFoundException('Project not found');
    return updated;
  }

  async remove(id: string) {
    const deleted = await this.projectModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Project not found');
    return { message: 'Project deleted successfully' };
  }
}
