import { IsEmail, IsString, MinLength } from 'class-validator';

// This DTO defines the expected request body for POST /auth/login.
export class LoginDto {
  // The login route expects a valid email address.
  @IsEmail()
  email: string;

  // The login route expects a string password with at least 8 characters.
  @IsString()
  @MinLength(8)
  password: string;
}
