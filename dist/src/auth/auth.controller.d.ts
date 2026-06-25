import type { RequestWithUser } from './auth.types';
import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, VerifyEmailDto, ResendVerificationDto, ForgotPasswordDto, ResetPasswordDto, UpdateMeDto } from '../common/dto';
export declare class AuthController {
    private auth;
    constructor(auth: AuthService);
    register(body: RegisterDto): Promise<{
        message: string;
        email: string;
    }>;
    login(body: LoginDto): Promise<{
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
    verifyEmail(body: VerifyEmailDto): Promise<{
        message: string;
    }>;
    resendVerification(body: ResendVerificationDto): Promise<{
        message: string;
    }>;
    forgotPassword(body: ForgotPasswordDto): Promise<{
        message: string;
    }>;
    resetPassword(body: ResetPasswordDto): Promise<{
        message: string;
    }>;
    me(req: RequestWithUser): Promise<{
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
    updateMe(req: RequestWithUser, body: UpdateMeDto): Promise<{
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
}
