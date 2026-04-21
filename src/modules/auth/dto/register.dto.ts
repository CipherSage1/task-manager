import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

// DTO = Data Transfer Object.
// This class defines the expected request body for POST /auth/register.
export class RegisterDto {
  // Require a non-empty string for the user's name.
  @IsString()
  @IsNotEmpty()
  name: string;

  // Require a valid email address.
  @IsEmail()
  email: string;

  // Require a string password that is at least 8 characters long.
  @IsString()
  @MinLength(8)
  password: string;
}
