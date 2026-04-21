import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

// AuthModule groups the controller and service responsible for registration and login.
@Module({
  // Import UsersModule so AuthService can inject UsersService.
  imports: [UsersModule],
  // Controllers define the HTTP endpoints.
  controllers: [AuthController],
  // Providers hold injectable business logic.
  providers: [AuthService],
})
export class AuthModule {}
