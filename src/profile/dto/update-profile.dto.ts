import {
  IsString,
  IsOptional,
  IsUrl,
  IsArray,
  ValidateNested,
  IsBoolean,
} from 'class-validator';
import { Type } from 'class-transformer';

class SocialLinkDto {
  @IsString() platform!: string;
  @IsUrl() url!: string;
  @IsOptional() @IsBoolean() showOnHeader?: boolean;
  @IsOptional() @IsBoolean() showOnProfile?: boolean;
}

export class UpdateProfileDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsString() headline?: string;
  @IsOptional() @IsString() status?: string;
  @IsOptional() @IsString() bio?: string;
  @IsOptional() @IsString() email?: string;
  @IsOptional() @IsString() location?: string;
  @IsOptional()
  @IsUrl({}, { message: 'Avatar must be a valid URL' })
  avatar?: string;
  @IsOptional()
  @IsUrl({}, { message: 'Resume must be a valid URL' })
  resume?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) tags?: string[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SocialLinkDto)
  socials?: SocialLinkDto[];
}
