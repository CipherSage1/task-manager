import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from './database/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { TasksModule } from './modules/tasks/tasks.module';

// AppModule is the root module for the whole application.
// Nest starts here and loads every module listed in "imports".
@Module({
  imports: [
    // Load .env into process.env and make ConfigService injectable everywhere.
    ConfigModule.forRoot({ isGlobal: true }),

    // Register JwtService once at the app level so any module can inject it.
    JwtModule.registerAsync({
      global: true,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: '7d' },
      }),
    }),

    // Shared database access.
    PrismaModule,
    // User data-access logic.
    UsersModule,
    // /auth routes and auth business logic.
    AuthModule,
    // /tasks routes and task business logic.
    TasksModule,
  ],
})
export class AppModule {}
