// create-experience.dto.ts
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsUrl,
  IsArray,
} from 'class-validator';

export class CreateExperienceDto {
  @IsString() @IsNotEmpty() title!: string;
  @IsString() @IsNotEmpty() company_name!: string;
  @IsOptional()
  @IsUrl({}, { message: 'Icon must be a valid URL' })
  icon?: string;
  @IsString() @IsNotEmpty() date!: string;
  @IsOptional() @IsArray() @IsString({ each: true }) points?: string[];
}
