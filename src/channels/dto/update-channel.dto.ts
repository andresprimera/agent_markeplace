import { IsString, IsArray, IsEnum, ArrayMinSize, IsOptional } from 'class-validator';
import { ChannelModality, ChannelDirection } from '../channel.schema';

export class UpdateChannelDto {
  @IsString()
  @IsOptional()
  key?: string;

  @IsString()
  @IsOptional()
  name?: string;

  @IsArray()
  @ArrayMinSize(1)
  @IsEnum(ChannelModality, { each: true })
  @IsOptional()
  modalities?: ChannelModality[];

  @IsArray()
  @ArrayMinSize(1)
  @IsEnum(ChannelDirection, { each: true })
  @IsOptional()
  directions?: ChannelDirection[];
}
