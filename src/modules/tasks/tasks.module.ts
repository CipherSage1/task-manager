import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';

// TasksModule groups the task routes and task business logic.
@Module({
  // Controller receives HTTP requests under /tasks.
  controllers: [TasksController],
  // Service performs the actual task operations.
  providers: [TasksService],
})
export class TasksModule {}
