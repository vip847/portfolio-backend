import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  async getProfile() {
    return this.profileService.getProfile();
  }

  @UseGuards(AuthGuard('jwt'))
  @Put()
  async updateProfile(@Body() updateProfileDto: UpdateProfileDto) {
    return this.profileService.upsertProfile(updateProfileDto);
  }
}
