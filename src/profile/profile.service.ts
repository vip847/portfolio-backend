import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Profile, ProfileDocument } from './schemas/profile.schema';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Injectable()
export class ProfileService {
  private readonly logger = new Logger(ProfileService.name);

  constructor(
    @InjectModel(Profile.name) private profileModel: Model<ProfileDocument>,
    private cloudinaryService: CloudinaryService, // Inject Cloudinary
  ) {}

  // Helper to extract Cloudinary Public ID from a URL
  private getPublicId(url: string): string | null {
    if (!url) return null;
    try {
      const parts = url.split('/');
      const fileWithExt = parts[parts.length - 1];
      const folder = parts[parts.length - 2];
      const filename = fileWithExt.split('.')[0];
      return `${folder}/${filename}`;
    } catch {
      return null;
    }
  }

  async getProfile() {
    let profile = await this.profileModel.findOne().exec();
    if (!profile) {
      profile = new this.profileModel(); // Return defaults if none exists
    }
    return profile;
  }

  async upsertProfile(dto: UpdateProfileDto) {
    const existingProfile = await this.profileModel.findOne().exec();

    // If Avatar is being replaced, delete the old one
    if (
      existingProfile?.avatar &&
      dto.avatar &&
      existingProfile.avatar !== dto.avatar
    ) {
      const publicId = this.getPublicId(existingProfile.avatar);
      if (publicId) {
        this.logger.log(`Deleting old avatar: ${publicId}`);
        await this.cloudinaryService.deleteFile(publicId, 'image');
      }
    }

    // If Resume is being replaced, delete the old one
    if (
      existingProfile?.resume &&
      dto.resume &&
      existingProfile.resume !== dto.resume
    ) {
      const publicId = this.getPublicId(existingProfile.resume);
      if (publicId) {
        this.logger.log(`Deleting old resume: ${publicId}`);
        await this.cloudinaryService.deleteFile(publicId, 'image'); // Cloudinary usually treats PDF thumbnails as 'image'
      }
    }

    // Perform the Upsert
    const updatedProfile = await this.profileModel
      .findOneAndUpdate(
        {}, // Empty filter targets the first/only document
        { $set: dto },
        { new: true, upsert: true, setDefaultsOnInsert: true },
      )
      .exec();

    return updatedProfile;
  }
}
