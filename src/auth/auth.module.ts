import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { Admin, AdminSchema } from './schemas/admin.schema';

@Module({
  imports: [
    // 1. Register the Mongoose Schema
    MongooseModule.forFeature([{ name: Admin.name, schema: AdminSchema }]),

    // 2. Configure JWT asynchronously to read from the .env file
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '24h' },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [AuthService, JwtModule],
  controllers: [AuthController],
})
export class AuthModule {}
