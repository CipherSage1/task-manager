import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

// Extend PrismaClient so the generated Prisma API becomes a Nest service.
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  // Nest calls this lifecycle hook once the module is initialized.
  // Connecting here opens the database connection during app startup.
  async onModuleInit() {
    await this.$connect();
  }
}
