import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

// All routes in this controller start with /auth.
@Controller('auth')
export class AuthController {
  // Nest injects AuthService so the controller can delegate the real work.
  constructor(private readonly authService: AuthService) {}

  // Handle POST /auth/register.
  // @Body() reads the JSON request body and, because of the global ValidationPipe,
  // validates it against RegisterDto before this method runs.
  @Post('register')
  register(@Body() dto: RegisterDto) {
    // Pass the validated data to the service layer.
    return this.authService.register(dto);
  }

  // Handle POST /auth/login.
  @Post('login')
  // Override the default POST status code from 201 to 200.
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginDto) {
    // Delegate credential checking and token creation to the service.
    return this.authService.login(dto);
  }
}
