import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

// This is the application's entry point.
// Node runs this function first, and Nest builds the app from here.
async function bootstrap() {
  // Create the Nest application from the root module.
  // Nest reads AppModule, builds the dependency-injection container,
  // and registers the modules, controllers, and providers it finds.
  const app = await NestFactory.create(AppModule);

  // Apply validation to every request body in the app.
  // When a controller uses @Body() with a DTO class, this pipe:
  // 1. turns plain JSON into the DTO class,
  // 2. validates it using decorators from class-validator,
  // 3. removes properties not declared on the DTO,
  // 4. rejects requests with unexpected properties.
  app.useGlobalPipes(
    new ValidationPipe({
      // Keep only properties declared on the DTO.
      whitelist: true,
      // Throw an error instead of silently ignoring extra fields.
      forbidNonWhitelisted: true,
      // Convert plain objects into DTO instances.
      transform: true,
    }),
  );

  // Start the HTTP server on the environment port or fall back to 3000.
  await app.listen(process.env.PORT ?? 3000);
}

// Actually start the application.
bootstrap();
