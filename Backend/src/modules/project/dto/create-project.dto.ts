import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, IsArray } from 'class-validator';

export class CreateProjectDto {
  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @IsArray()
  skills: string[];

  @ApiProperty()
  @IsOptional()
  @IsString()
  link?: string;

  @ApiProperty()
  @IsInt()
  profileId: number;
}
