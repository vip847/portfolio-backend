import { PartialType } from '@nestjs/mapped-types';
import { CreateProjectDto } from './create-project.dto';

// PartialType automatically takes everything from CreateProjectDto and makes it optional,
// saving you from writing duplicate code for updates.
export class UpdateProjectDto extends PartialType(CreateProjectDto) {}
