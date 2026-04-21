import { Module } from '@nestjs/common';
import { UsersService } from './users.service';

// UsersModule groups user-related data access logic.
@Module({
  // Register UsersService so Nest can inject it into other classes.
  providers: [UsersService],
  // Export it so AuthService can use it.
  exports: [UsersService],
})
export class UsersModule {}
