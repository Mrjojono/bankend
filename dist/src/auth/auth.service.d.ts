import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
export declare class AuthService {
    private users;
    private jwt;
    private readonly resend;
    constructor(users: UsersService, jwt: JwtService);
    private frontendUrl;
    private fromEmail;
    private hashToken;
    private createRawToken;
    private sendMail;
    private sendVerificationEmail;
    private sendResetEmail;
    private buildAuthResponse;
    register(input: {
        name?: string;
        email?: string;
        password?: string;
        phone?: string;
    }): Promise<{
        message: string;
        email: string;
    }>;
    login(input: {
        email?: string;
        password?: string;
    }): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
            name: string;
            role: string;
            phone: string | null;
            isActive: true;
            emailVerified: boolean;
        };
    }>;
    me(userId: string): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
            name: string;
            role: string;
            phone: string | null;
            isActive: true;
            emailVerified: boolean;
        };
    }>;
    updateMe(userId: string, body: {
        phone?: string;
    }): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
            role: string;
            phone: string | null;
            isActive: boolean;
            emailVerified: boolean;
        };
    }>;
    verifyEmail(input: {
        token?: string;
    }): Promise<{
        message: string;
    }>;
    resendVerification(input: {
        email?: string;
    }): Promise<{
        message: string;
    }>;
    forgotPassword(input: {
        email?: string;
    }): Promise<{
        message: string;
    }>;
    resetPassword(input: {
        token?: string;
        password?: string;
    }): Promise<{
        message: string;
    }>;
}
