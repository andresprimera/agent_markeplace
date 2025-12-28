import { IsString, IsNotEmpty, IsArray, IsEnum, ArrayMinSize } from 'class-validator';
import { ChannelModality, ChannelDirection } from '../channel.schema';

export class CreateChannelDto {
  @IsString()
  @IsNotEmpty()
  key: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsArray()
  @ArrayMinSize(1)
  @IsEnum(ChannelModality, { each: true })
  modalities: ChannelModality[];

  @IsArray()
  @ArrayMinSize(1)
  @IsEnum(ChannelDirection, { each: true })
  directions: ChannelDirection[];
}
