import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

// This DTO defines the expected request body for POST /tasks.
export class CreateTaskDto {
  // A task must have a non-empty string title.
  @IsString()
  @IsNotEmpty()
  title: string;

  // Description is optional, but if provided it must be a string.
  @IsString()
  @IsOptional()
  description?: string;
}
