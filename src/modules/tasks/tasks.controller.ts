import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

// Apply JwtAuthGuard to every route in this controller.
// Requests must include a valid Bearer token before reaching these handlers.
@UseGuards(JwtAuthGuard)
// All routes in this controller start with /tasks.
@Controller('tasks')
export class TasksController {
  // Nest injects TasksService so the controller can delegate work to it.
  constructor(private readonly tasksService: TasksService) {}

  // Handle GET /tasks.
  @Get()
  findAll(@CurrentUser() user: { sub: string }) {
    // @CurrentUser() reads request.user, which JwtAuthGuard populated from the JWT.
    // user.sub is the authenticated user's id.
    return this.tasksService.findAll(user.sub);
  }

  // Handle GET /tasks/:id.
  @Get(':id')
  findOne(@CurrentUser() user: { sub: string }, @Param('id') id: string) {
    // @Param('id') reads the route parameter from the URL.
    return this.tasksService.findOne(user.sub, id);
  }

  // Handle POST /tasks.
  @Post()
  create(@CurrentUser() user: { sub: string }, @Body() dto: CreateTaskDto) {
    // @Body() is validated against CreateTaskDto by the global ValidationPipe.
    return this.tasksService.create(user.sub, dto);
  }

  // Handle PATCH /tasks/:id.
  @Patch(':id')
  update(
    @CurrentUser() user: { sub: string },
    @Param('id') id: string,
    @Body() dto: UpdateTaskDto,
  ) {
    // Pass the current user id, task id, and validated update payload to the service.
    return this.tasksService.update(user.sub, id, dto);
  }

  // Handle DELETE /tasks/:id.
  @Delete(':id')
  // Return 204 No Content when the delete succeeds.
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@CurrentUser() user: { sub: string }, @Param('id') id: string) {
    return this.tasksService.remove(user.sub, id);
  }
}
