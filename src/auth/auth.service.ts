import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Admin, AdminDocument } from './schemas/admin.schema';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectModel(Admin.name) private adminModel: Model<AdminDocument>,
    private jwtService: JwtService,
  ) {}

  // The Seed Function
  async seedAdmin() {
    this.logger.log('Executing seed script...');

    const existingAdmin = await this.adminModel.findOne({
      email: 'viplaoitankar26@gmail.com',
    });
    if (existingAdmin) {
      this.logger.warn('Seed aborted: Admin already exists.');
      throw new ConflictException('Admin already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Viplao847526@', salt); // Change this password!

    const newAdmin = new this.adminModel({
      email: 'viplaoitankar26@gmail.com',
      password: hashedPassword,
    });

    await newAdmin.save();
    this.logger.log(`Admin account [${newAdmin.email}] successfully seeded.`);
    return {
      message: 'Admin created successfully. Disable this route immediately.',
    };
  }

  // The Login Function
  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    this.logger.log(`Login attempt initiated for: ${email}`);

    const admin = await this.adminModel.findOne({ email });
    if (!admin) {
      this.logger.error(`Login failed: No account found for ${email}`);
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);
    if (!isPasswordValid) {
      this.logger.error(`Login failed: Incorrect password for ${email}`);
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { email: admin.email, role: 'admin' };

    this.logger.log(`Login successful for: ${email}. Issuing JWT.`);
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
