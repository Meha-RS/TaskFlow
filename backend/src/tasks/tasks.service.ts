import { Injectable } from '@nestjs/common';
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
    return newTask.save();
  }

  async remove(id: string) {
    return this.taskModel.findByIdAndDelete(id).exec();
  }
}