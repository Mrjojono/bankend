import { IsArray, IsInt, IsOptional, IsString, Min, MinLength } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateArticleDto {
  @IsString()
  @MinLength(1)
  slug: string;

  @IsString()
  @MinLength(1)
  category: string;

  @IsString()
  @MinLength(1)
  title: string;

  @IsString()
  @MinLength(1)
  excerpt: string;

  @IsString()
  @MinLength(1)
  image: string;

  @IsString()
  @MinLength(1)
  publishedAt: string;

  @IsInt()
  @Min(0)
  readingTime: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @IsString()
  @MinLength(1)
  authorName: string;

  @IsString()
  @MinLength(1)
  authorRole: string;

  @IsOptional()
  @IsString()
  authorAvatar?: string;

  @IsOptional()
  content?: any;
}

export class UpdateArticleDto extends PartialType(CreateArticleDto) {}
