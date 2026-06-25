import { IsOptional, IsString } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  role?: string;

  @IsOptional()
  isActive?: boolean;

  @IsOptional()
  lastLoginAt?: Date;

  @IsOptional()
  emailVerified?: boolean;

  @IsOptional()
  @IsString()
  emailVerificationTokenHash?: string;

  @IsOptional()
  @IsString()
  resetPasswordTokenHash?: string;

  @IsOptional()
  @IsString()
  passwordHash?: string;

  @IsOptional()
  emailVerificationExpiresAt?: Date;

  @IsOptional()
  resetPasswordExpiresAt?: Date;

  @IsOptional()
  emailVerifiedAt?: Date;
}
