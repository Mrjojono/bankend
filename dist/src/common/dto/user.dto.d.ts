export declare class UpdateUserDto {
    name?: string;
    phone?: string;
    role?: string;
    isActive?: boolean;
    lastLoginAt?: Date;
    emailVerified?: boolean;
    emailVerificationTokenHash?: string;
    resetPasswordTokenHash?: string;
    passwordHash?: string;
    emailVerificationExpiresAt?: Date;
    resetPasswordExpiresAt?: Date;
    emailVerifiedAt?: Date;
}
