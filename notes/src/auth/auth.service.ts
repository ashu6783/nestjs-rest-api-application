import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import bcrypt from 'bcrypt';
import { RegisterDTO } from './DTO/register.dto';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDTO } from './DTO/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}
  async register(registerDto: RegisterDTO) {
    const user = await this.userService.getUserByEmail(registerDto.email);
    if (user) {
      throw new ConflictException('User already exists');
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(registerDto.password, saltRounds);

    const newUser = await this.userService.createUser({
      ...registerDto,
      password: hashedPassword,
    });

    const payload = { email: newUser.email, sub: newUser.id };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async login(
    loginDto: LoginDTO,
  ): Promise<{ access_token: string; message: string }> {
    const user = await this.userService.getUserByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException();
    }
    const isPasswordMatching = await bcrypt.compare(
      loginDto.password,
      user.password,
    );
    if (!isPasswordMatching) {
      throw new UnauthorizedException();
    }
    const payload = { isEmail: user.email, sub: user.id };
    return {
      access_token: await this.jwtService.signAsync(payload),
      message: 'Login successful',
    };
  }
}
