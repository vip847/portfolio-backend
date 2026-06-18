// create-tech.dto.ts
import { IsString, IsNotEmpty, IsOptional, IsUrl } from 'class-validator';

export class CreateTechDto {
  @IsString() @IsNotEmpty() name!: string;
  @IsOptional()
  @IsUrl({}, { message: 'Icon must be a valid URL' })
  icon?: string;
  @IsOptional() @IsString() category?: string;
}
