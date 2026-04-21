import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

// TasksService contains the business logic for task CRUD operations.
@Injectable()
export class TasksService {
  // Nest injects PrismaService so this service can query the database.
  constructor(private readonly prisma: PrismaService) {}

  // Return every task that belongs to the authenticated user.
  findAll(userId: string) {
    return this.prisma.task.findMany({ where: { userId } });
  }

  // Return one task, but only if it belongs to the authenticated user.
  async findOne(userId: string, taskId: string) {
    // findFirst() checks both the task id and owner id in a single query.
    const task = await this.prisma.task.findFirst({
      where: { id: taskId, userId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  // Create a new task for the authenticated user.
  create(userId: string, dto: CreateTaskDto) {
    return this.prisma.task.create({
      // Spread the DTO fields into the data object and attach the owning user id.
      data: { ...dto, userId },
    });
  }

  // Update an existing task, but only after verifying ownership.
  async update(userId: string, taskId: string, dto: UpdateTaskDto) {
    // Reuse findOne() so we throw 404 if the task does not exist
    // or belongs to a different user.
    await this.findOne(userId, taskId);

    return this.prisma.task.update({
      where: { id: taskId },
      data: dto,
    });
  }

  // Delete an existing task, again only after verifying ownership.
  async remove(userId: string, taskId: string) {
    await this.findOne(userId, taskId);

    return this.prisma.task.delete({ where: { id: taskId } });
  }
}
