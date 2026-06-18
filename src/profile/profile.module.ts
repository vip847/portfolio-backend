import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProfileService } from './profile.service';
import { ProfileController } from './profile.controller';
import { Profile, ProfileSchema } from './schemas/profile.schema';
import { CloudinaryModule } from '../cloudinary/cloudinary.module'; // <-- Add this

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Profile.name, schema: ProfileSchema }]),
    CloudinaryModule, // <-- Add this to give the service access to Cloudinary logic
  ],
  providers: [ProfileService],
  controllers: [ProfileController],
})
export class ProfileModule {}
