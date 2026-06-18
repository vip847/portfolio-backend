import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProjectDocument = Project & Document;

@Schema({ _id: false })
class Tag {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  color!: string;
}

@Schema({ timestamps: true })
export class Project {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  description!: string;

  @Prop({
    default: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
  })
  image!: string;

  @Prop({ required: true })
  source_code_link!: string;

  @Prop()
  live_demo_link?: string;

  @Prop({ type: [Tag], default: [] })
  tags!: Tag[];
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
