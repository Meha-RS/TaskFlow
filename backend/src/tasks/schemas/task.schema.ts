import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TaskDocument = HydratedDocument<Task>;

@Schema()
export class Task {
  @Prop({ required: true })
  todo: string;

  @Prop({ default: false })
  completed: boolean;

  @Prop()
  userId: number;
}

export const TaskSchema = SchemaFactory.createForClass(Task);