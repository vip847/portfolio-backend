import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProfileDocument = Profile & Document;

@Schema({ _id: false })
class SocialLink {
  @Prop({ required: true }) platform!: string;
  @Prop({ required: true }) url!: string;
  @Prop({ default: false }) showOnHeader!: boolean;
  @Prop({ default: true }) showOnProfile!: boolean;
}

@Schema({ timestamps: true })
export class Profile {
  @Prop({ default: 'Viplao Itankar' }) name!: string;
  @Prop({ default: 'Software Developer | Network Administrator' })
  headline!: string;
  @Prop({ default: 'Open to Work' }) status!: string;
  @Prop({ default: '' }) bio!: string;
  @Prop({ default: 'viplaoitankar26@gmail.com' }) email!: string;
  @Prop({ default: 'India' }) location!: string;
  @Prop({ default: '' }) avatar!: string;
  @Prop({ default: '' }) resume!: string;
  @Prop({ type: [String], default: [] }) tags!: string[];
  @Prop({ type: [SocialLink], default: [] }) socials!: SocialLink[];
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);
