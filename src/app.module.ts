// src/app.module.ts
import { Logger, Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { InjectConnection, MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { Connection, ConnectionStates } from 'mongoose';
import { ProjectsModule } from './projects/projects.module';
import { ExperienceModule } from './experience/experience.module';
import { TechModule } from './tech/tech.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { UploadController } from './upload/upload.controller';
import { ProfileModule } from './profile/profile.module';

@Module({
  imports: [
    // 1. Load the .env file globally
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 2. Connect to MongoDB using the URI from the config
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
      }),
      inject: [ConfigService],
    }),

    AuthModule,

    ProjectsModule,

    ExperienceModule,

    TechModule,

    CloudinaryModule,

    ProfileModule,
  ],
  controllers: [AppController, UploadController],
  providers: [AppService],
})
export class AppModule implements OnModuleInit {
  // 1. Instantiate the Logger with the context 'Database'
  private readonly logger = new Logger('Database');

  // 2. Inject the active Mongoose connection
  constructor(@InjectConnection() private readonly connection: Connection) {}

  onModuleInit() {
    // 3. Log the connection states
    if (this.connection.readyState === ConnectionStates.connected) {
      this.logger.log('MongoDB connected successfully');
    }

    this.connection.on('connected', () => {
      this.logger.log('MongoDB connected successfully');
    });

    this.connection.on('error', (err) => {
      this.logger.error(`MongoDB connection error: ${err}`);
    });

    this.connection.on('disconnected', () => {
      this.logger.warn('MongoDB disconnected');
    });
  }
}
