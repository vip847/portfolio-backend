import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TechDocument = Tech & Document;

@Schema({ timestamps: true })
export class Tech {
  @Prop({ required: true }) name!: string;
  @Prop({ required: true }) icon!: string;
  @Prop({ default: 'General' }) category!: string;
}
export const TechSchema = SchemaFactory.createForClass(Tech);
