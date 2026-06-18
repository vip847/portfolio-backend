import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TechService } from './tech.service';
import { TechController } from './tech.controller';
import { Tech, TechSchema } from './schemas/tech.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Tech.name, schema: TechSchema }]),
  ],
  providers: [TechService],
  controllers: [TechController],
})
export class TechModule {}
