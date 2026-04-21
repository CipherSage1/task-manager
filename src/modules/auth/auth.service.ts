import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

// AuthService contains the auth business rules.
// The controller calls this service; this service then talks to UsersService,
// bcrypt, and JwtService.
@Injectable()
export class AuthService {
  // Nest injects UsersService for user lookups/creation and JwtService for token work.
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  // Register a new user account.
  async register(dto: RegisterDto) {
    // First check whether the email is already in use.
    const existing = await this.users.findByEmail(dto.email);

    if (existing) {
      throw new ConflictException('Email already in use');
    }

    // Hash the plain-text password before saving it.
    // The value 10 is bcrypt's cost factor.
    const hashed = await bcrypt.hash(dto.password, 10);

    // Delegate persistence to the user data-access layer.
    const user = await this.users.create({
      name: dto.name,
      email: dto.email,
      password: hashed,
    });

    // Do not send the password hash back to the client.
    const { password: _, ...result } = user;
    return result;
  }

  // Validate credentials and issue a signed JWT on success.
  async login(dto: LoginDto) {
    // Find the user by the submitted email.
    const user = await this.users.findByEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Compare the submitted password against the stored bcrypt hash.
    const passwordMatch = await bcrypt.compare(dto.password, user.password);

    if (!passwordMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Build the payload that will be stored in the JWT.
    // "sub" is the standard JWT subject claim and holds the user id here.
    const payload = { sub: user.id, email: user.email };

    // Sign the payload into a token using the globally configured JwtService.
    const token = await this.jwt.signAsync(payload);

    // Return the token so the client can send it in later Authorization headers.
    return { accessToken: token };
  }
}
