import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { RegisterDTO } from 'src/auth/DTO/register.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email },
    });
  }

  async createUser(registerDto: RegisterDTO): Promise<User> {
    const newUser = this.userRepository.create({
      name: registerDto.name,
      email: registerDto.email,
      password: registerDto.password,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return this.userRepository.save(newUser);
  }

  async findOne(name: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { name },
    });
  }
}
