import { Body, Controller, Post } from '@nestjs/common';
import { Request } from '@nestjs/common';
import { RegisterDTO } from './DTO/register.dto';
import { AuthService } from './auth.service';
import { LoginDTO } from './DTO/login.dto';

@Controller('api')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register')
  register(@Body() registerDto: RegisterDTO) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  login(@Body() loginDto: LoginDTO) {
    return this.authService.login(loginDto);
  }
}
