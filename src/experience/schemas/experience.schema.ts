import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ExperienceDocument = Experience & Document;

@Schema({ timestamps: true })
export class Experience {
  @Prop({ required: true }) title!: string;
  @Prop({ required: true }) company_name!: string;
  @Prop({ default: 'https://cdn-icons-png.flaticon.com/512/25/25231.png' })
  icon!: string;
  @Prop({ required: true }) date!: string;
  @Prop({ type: [String], default: [] }) points!: string[];
}
export const ExperienceSchema = SchemaFactory.createForClass(Experience);
