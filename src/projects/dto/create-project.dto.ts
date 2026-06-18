import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsUrl,
  ValidateNested,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';

// 1. Define the nested Tag structure first
class TagDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  color!: string;
}

// 2. Define the main Project DTO
export class CreateProjectDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsOptional()
  @IsUrl({}, { message: 'Image must be a valid URL' })
  image?: string;

  @IsUrl({}, { message: 'Source code link must be a valid URL' })
  @IsNotEmpty()
  source_code_link!: string;

  @IsOptional()
  @IsUrl({}, { message: 'Live demo link must be a valid URL' })
  live_demo_link?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true }) // Tells Nest to validate every item inside the array against TagDto
  @Type(() => TagDto)
  tags?: TagDto[];
}
