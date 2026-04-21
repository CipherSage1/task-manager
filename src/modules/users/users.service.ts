import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma/prisma.service';

// UsersService is a small data-access layer for user records.
// Higher-level services call this instead of talking to Prisma directly.
@Injectable()
export class UsersService {
  // Nest injects PrismaService so this class can run database queries.
  constructor(private readonly prisma: PrismaService) {}

  // Find one user by email address.
  findByEmail(email: string) {
    // prisma.user.findUnique() queries the User table by a unique field.
    return this.prisma.user.findUnique({ where: { email } });
  }

  // Find one user by id.
  findById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  // Insert a new user row into the database.
  create(data: { name: string; email: string; password: string }) {
    // prisma.user.create() persists the provided data and returns the created record.
    return this.prisma.user.create({ data });
  }
}
