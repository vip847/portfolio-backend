import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Activate Global Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strips away any extra fields sent by the client that aren't in the DTO
      forbidNonWhitelisted: true, // Throws an error if extra fields are found
      transform: true, // Automatically transforms payloads to be objects typed according to their DTO classes
    }),
  );

  // Enable CORS so your Next.js frontend and Mobile app can talk to it
  // Define your allowed URLs
  const whitelistOrigins = process.env.CORS_WHITELIST_ORIGIN?.split(',') || [
    'http://localhost:3000', // Your Next.js local development
    'http://localhost:8081', // React Native / Expo local web port (if applicable)
    'https://your-production-portfolio.com', // Replace with your actual live domain
    'https://your-portfolio.vercel.app', // Replace with your Vercel deployment URL
  ];

  // Configure CORS
  app.enableCors({
    origin: (
      origin: string | undefined,
      callback: (err: Error | null, allow?: boolean) => void,
    ) => {
      // If there is no origin (e.g., mobile apps, Postman) or the origin is in our whitelist, allow it.
      if (!origin || whitelistOrigins.includes(origin)) {
        callback(null, true);
      } else {
        // If a malicious website tries to fetch your API, block it.
        callback(new Error('Blocked by CORS policy'));
      }
    },
    methods:
      process.env.CORS_METHODS?.split(',') || 'GET,HEAD,PUT,PATCH,POST,DELETE',

    allowedHeaders:
      process.env.CORS_ALLOWED_HEADERS?.split(',') ||
      'Content-Type, Accept, Authorization',
    credentials: true, // Important if you ever decide to use cookies alongside JWTs
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);

  // Create a global logger for the bootstrap process
  const logger = new Logger('Bootstrap');
  logger.log(`🚀 Application is actively running on: http://localhost:${port}`);
}
void bootstrap();
