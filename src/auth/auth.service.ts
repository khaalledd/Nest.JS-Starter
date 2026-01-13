import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt/dist/jwt.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwtService: JwtService) {}
  // handle user registration, login, and authentication logic here

  async registerUser(registerDto: RegisterDto) {
    const { email, password } = registerDto;
    // check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // create user in the database
    const newUser = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
    // remove password field before returning user data
    const { password: _, ...result } = newUser;
    return result;
  }

  async loginUser(loginDto: LoginDto) {
    const { email, password } = loginDto;
    // find user by email
    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    // compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    // generate JWT token
    const token = this.jwtService.sign({ userId: user.id, email: user.email });

    const { password: _, ...result } = user;
    return { ...result, token };
    
  }
}
