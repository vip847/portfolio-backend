import { Controller, Post, Get, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // GET: http://localhost:3000/auth/seed
  @Get('seed')
  async seed() {
    return this.authService.seedAdmin();
  }

  // POST: http://localhost:3000/auth/login
  @Post('login')
  async login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }
}
