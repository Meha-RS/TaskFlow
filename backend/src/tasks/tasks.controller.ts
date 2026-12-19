import { Controller, Get, Param, Post, Body, Delete, Put, Patch } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll() {
    return this.tasksService.findAll();
  }

  @Get('error-test')
  triggerError() {
    throw new Error('Техническая ошибка базы данных: нет соединения с БД');
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tasksService.findOne(id);
  }

  @Post()
  create(@Body() createTaskDto: { todo: string }) {
    return this.tasksService.create(createTaskDto.todo);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: { completed?: boolean; todo?: string }) {
    return this.tasksService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksService.remove(id);
  }

  @Put(':id')
  replace(@Param('id') id: string, @Body() data: { todo: string; completed: boolean }) {
    return this.tasksService.replace(id, data);
  }
}