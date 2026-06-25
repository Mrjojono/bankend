import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, Min, MinLength } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
import { ProductBadge } from '@prisma/client';

export class CreateProductDto {
  @IsString()
  @MinLength(1)
  name: string;

  @IsString()
  @MinLength(1)
  description: string;

  @IsInt()
  @Min(0)
  price: number;

  @IsString()
  @MinLength(1)
  image: string;

  @IsString()
  @MinLength(1)
  category: string;

  @IsOptional()
  @IsBoolean()
  inStock?: boolean;

  @IsOptional()
  @IsInt()
  @Min(0)
  stock?: number;

  @IsOptional()
  @IsBoolean()
  prescription?: boolean;

  @IsOptional()
  @IsEnum(ProductBadge)
  badge?: ProductBadge;
}

export class UpdateProductDto extends PartialType(CreateProductDto) {}
