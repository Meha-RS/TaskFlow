import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task } from './schemas/task.schema';

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<Task>) {}

  async findAll() {
    return this.taskModel.find().exec();
  }

  async findOne(id: string) {
    return this.taskModel.findById(id).exec();
  }

  async create(todo: string) {
    const newTask = new this.taskModel({ todo, completed: false });
    if (!todo || todo.trim() === '')
      throw new BadRequestException('Текст задачи не может быть пустым');
    return newTask.save();
  }

  async remove(id: string) {
    return this.taskModel.findByIdAndDelete(id).exec();
  }

  async replace(id: string, replaceData: { todo: string; completed: boolean }) {
    if (!replaceData.todo || replaceData.todo.trim() === '') {
      throw new BadRequestException('Текст задачи не может быть пустым');
    }
    return this.taskModel.findByIdAndUpdate(id, replaceData, { new: true }).exec();
  }

  async update(id: string, updateData: { completed?: boolean; todo?: string }) {
    return this.taskModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }
}