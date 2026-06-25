"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const users_service_1 = require("../users/users.service");
const bcryptjs_1 = require("bcryptjs");
const crypto_1 = require("crypto");
const resend_1 = require("resend");
let AuthService = class AuthService {
    users;
    jwt;
    resend = process.env.RESEND_API_KEY
        ? new resend_1.Resend(process.env.RESEND_API_KEY)
        : null;
    constructor(users, jwt) {
        this.users = users;
        this.jwt = jwt;
    }
    frontendUrl() {
        return (process.env.FRONTEND_URL ||
            process.env.APP_URL ||
            'http://localhost:3000');
    }
    fromEmail() {
        return process.env.RESEND_FROM_EMAIL || 'noreply@joankekeli.tech';
    }
    hashToken(token) {
        return (0, crypto_1.createHash)('sha256').update(token).digest('hex');
    }
    createRawToken() {
        return (0, crypto_1.randomBytes)(32).toString('hex');
    }
    async sendMail(input) {
        if (!this.resend) {
            throw new common_1.BadRequestException('RESEND_API_KEY is not configured');
        }
        await this.resend.emails.send({
            from: this.fromEmail(),
            to: input.to,
            subject: input.subject,
            html: input.html,
        });
    }
    async sendVerificationEmail(email, token) {
        const verifyUrl = `${this.frontendUrl()}/verify-email?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;
        await this.sendMail({
            to: email,
            subject: 'Verification de votre email',
            html: `
        <div style="font-family:Arial,sans-serif;line-height:1.5">
          <h2>Confirmez votre adresse email</h2>
          <p>Bienvenue. Cliquez sur le bouton ci-dessous pour verifier votre compte.</p>
          <p><a href="${verifyUrl}" style="background:#ec4899;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;display:inline-block">Verifier mon email</a></p>
          <p>Si le bouton ne marche pas, copiez ce lien:</p>
          <p>${verifyUrl}</p>
        </div>
      `,
        });
    }
    async sendResetEmail(email, token) {
        const resetUrl = `${this.frontendUrl()}/reset-password?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;
        await this.sendMail({
            to: email,
            subject: 'Reinitialisation du mot de passe',
            html: `
        <div style="font-family:Arial,sans-serif;line-height:1.5">
          <h2>Reinitialiser votre mot de passe</h2>
          <p>Une demande de reinitialisation a ete effectuee.</p>
          <p><a href="${resetUrl}" style="background:#ec4899;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;display:inline-block">Changer mon mot de passe</a></p>
          <p>Si ce n'etait pas vous, ignorez cet email.</p>
          <p>Lien direct: ${resetUrl}</p>
        </div>
      `,
        });
    }
    async buildAuthResponse(userId) {
        const user = await this.users.get(userId);
        if (!user)
            throw new common_1.UnauthorizedException('User not found');
        if (!user.isActive)
            throw new common_1.UnauthorizedException('Account is inactive');
        await this.users.update(user.id, { lastLoginAt: new Date() });
        const accessToken = await this.jwt.signAsync({
            sub: user.id,
            role: user.role,
            email: user.email,
        });
        return {
            accessToken,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                phone: user.phone,
                isActive: user.isActive,
                emailVerified: user.emailVerified,
            },
        };
    }
    async register(input) {
        const email = input.email?.trim().toLowerCase();
        const name = input.name?.trim();
        const password = input.password?.trim();
        if (!email)
            throw new common_1.BadRequestException('email is required');
        if (!name)
            throw new common_1.BadRequestException('name is required');
        if (!password || password.length < 8) {
            throw new common_1.BadRequestException('password must be at least 8 characters');
        }
        const existing = await this.users.findByEmail(email);
        if (existing)
            throw new common_1.BadRequestException('email already exists');
        const passwordHash = await (0, bcryptjs_1.hash)(password, 10);
        const rawVerificationToken = this.createRawToken();
        const emailVerificationTokenHash = this.hashToken(rawVerificationToken);
        const emailVerificationExpiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24);
        const created = await this.users.createLocalUser({
            email,
            name,
            passwordHash,
            phone: input.phone?.trim() || undefined,
            emailVerificationTokenHash,
            emailVerificationExpiresAt,
        });
        await this.sendVerificationEmail(created.email, rawVerificationToken);
        return {
            message: 'Account created. Please verify your email.',
            email: created.email,
        };
    }
    async login(input) {
        const email = input.email?.trim().toLowerCase();
        const password = input.password?.trim();
        if (!email || !password) {
            throw new common_1.BadRequestException('email and password are required');
        }
        const user = await this.users.findByEmail(email);
        if (!user?.passwordHash)
            throw new common_1.UnauthorizedException('Invalid credentials');
        if (!user.isActive)
            throw new common_1.UnauthorizedException('Account is inactive');
        if (!user.emailVerified) {
            throw new common_1.UnauthorizedException('Email not verified');
        }
        const passwordOk = await (0, bcryptjs_1.compare)(password, user.passwordHash);
        if (!passwordOk)
            throw new common_1.UnauthorizedException('Invalid credentials');
        return this.buildAuthResponse(user.id);
    }
    async me(userId) {
        return this.buildAuthResponse(userId);
    }
    async updateMe(userId, body) {
        const user = await this.users.get(userId);
        if (!user)
            throw new common_1.UnauthorizedException('User not found');
        const updated = await this.users.update(user.id, {
            phone: body.phone?.trim() || undefined,
        });
        return {
            user: {
                id: updated.id,
                email: updated.email,
                name: updated.name,
                role: updated.role,
                phone: updated.phone,
                isActive: updated.isActive,
                emailVerified: updated.emailVerified,
            },
        };
    }
    async verifyEmail(input) {
        const token = input.token?.trim();
        if (!token)
            throw new common_1.BadRequestException('token is required');
        const now = new Date();
        const tokenHash = this.hashToken(token);
        const user = await this.users.findByEmailVerificationToken(tokenHash);
        if (!user || !user.emailVerificationExpiresAt || user.emailVerificationExpiresAt < now) {
            throw new common_1.BadRequestException('Invalid or expired verification token');
        }
        await this.users.update(user.id, {
            emailVerified: true,
            emailVerifiedAt: now,
            emailVerificationTokenHash: undefined,
            emailVerificationExpiresAt: undefined,
        });
        return { message: 'Email verified successfully' };
    }
    async resendVerification(input) {
        const email = input.email?.trim().toLowerCase();
        if (!email)
            throw new common_1.BadRequestException('email is required');
        const user = await this.users.findByEmail(email);
        if (!user) {
            return { message: 'If the account exists, a verification email has been sent.' };
        }
        if (user.emailVerified) {
            return { message: 'Email already verified' };
        }
        const rawToken = this.createRawToken();
        const tokenHash = this.hashToken(rawToken);
        const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24);
        await this.users.update(user.id, {
            emailVerificationTokenHash: tokenHash,
            emailVerificationExpiresAt: expiresAt,
        });
        await this.sendVerificationEmail(user.email, rawToken);
        return { message: 'Verification email sent' };
    }
    async forgotPassword(input) {
        const email = input.email?.trim().toLowerCase();
        if (!email)
            throw new common_1.BadRequestException('email is required');
        const user = await this.users.findByEmail(email);
        if (!user) {
            return { message: 'If the account exists, a reset email has been sent.' };
        }
        const rawToken = this.createRawToken();
        const tokenHash = this.hashToken(rawToken);
        const expiresAt = new Date(Date.now() + 1000 * 60 * 30);
        await this.users.update(user.id, {
            resetPasswordTokenHash: tokenHash,
            resetPasswordExpiresAt: expiresAt,
        });
        await this.sendResetEmail(user.email, rawToken);
        return { message: 'Reset email sent' };
    }
    async resetPassword(input) {
        const token = input.token?.trim();
        const password = input.password?.trim();
        if (!token)
            throw new common_1.BadRequestException('token is required');
        if (!password || password.length < 8) {
            throw new common_1.BadRequestException('password must be at least 8 characters');
        }
        const tokenHash = this.hashToken(token);
        const user = await this.users.findByResetPasswordToken(tokenHash);
        if (!user || !user.resetPasswordExpiresAt || user.resetPasswordExpiresAt < new Date()) {
            throw new common_1.BadRequestException('Invalid or expired reset token');
        }
        const passwordHash = await (0, bcryptjs_1.hash)(password, 10);
        await this.users.update(user.id, {
            passwordHash,
            resetPasswordTokenHash: undefined,
            resetPasswordExpiresAt: undefined,
        });
        return { message: 'Password reset successfully' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map