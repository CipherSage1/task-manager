import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// Mark this module as global so PrismaService can be injected anywhere
// without re-importing PrismaModule in every feature module.
@Global()
@Module({
  // Register PrismaService in Nest's dependency-injection container.
  providers: [PrismaService],
  // Re-export it so other modules can inject PrismaService.
  exports: [PrismaService],
})
export class PrismaModule {}
