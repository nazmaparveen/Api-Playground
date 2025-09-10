import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, IsObject } from 'class-validator';

export class CreateProfileDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  education?: string;

  @ApiPropertyOptional({ 
    description: 'Social media links', 
    example: { github: 'https://github.com/johndoe', linkedin: 'https://linkedin.com/in/johndoe',portfolio: 'https://portfolio.com/in/johndoe'  }
  })
  @IsObject()
  @IsOptional()
  links?: Record<string, any>;
}