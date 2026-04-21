import { IsEnum, IsOptional, IsString } from 'class-validator';
import { TaskStatus } from '@prisma/client';

// This DTO defines the allowed fields for PATCH /tasks/:id.
export class UpdateTaskDto {
  // Title is optional, but if provided it must be a string.
  @IsString()
  @IsOptional()
  title?: string;

  // Description is optional, but if provided it must be a string.
  @IsString()
  @IsOptional()
  description?: string;

  // Status is optional, but if provided it must match Prisma's TaskStatus enum.
  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus;
}
