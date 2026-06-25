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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let UsersService = class UsersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list(params) {
        const q = params?.q?.trim();
        const role = params?.role;
        return this.prisma.user.findMany({
            where: {
                AND: [
                    role && role !== 'Tous' ? { role } : {},
                    q
                        ? {
                            OR: [
                                { name: { contains: q, mode: 'insensitive' } },
                                { email: { contains: q, mode: 'insensitive' } },
                                { phone: { contains: q, mode: 'insensitive' } },
                            ],
                        }
                        : {},
                ],
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    get(id) {
        return this.prisma.user.findUnique({ where: { id } });
    }
    findByEmail(email) {
        return this.prisma.user.findUnique({
            where: { email: email.toLowerCase().trim() },
        });
    }
    update(id, data) {
        return this.prisma.user.update({ where: { id }, data });
    }
    createLocalUser(input) {
        return this.prisma.user.create({
            data: {
                email: input.email.toLowerCase().trim(),
                name: input.name.trim(),
                passwordHash: input.passwordHash,
                phone: input.phone,
                emailVerificationTokenHash: input.emailVerificationTokenHash,
                emailVerificationExpiresAt: input.emailVerificationExpiresAt,
                provider: 'local',
                lastLoginAt: new Date(),
            },
        });
    }
    findByEmailVerificationToken(tokenHash) {
        return this.prisma.user.findFirst({
            where: { emailVerificationTokenHash: tokenHash },
        });
    }
    findByResetPasswordToken(tokenHash) {
        return this.prisma.user.findFirst({
            where: { resetPasswordTokenHash: tokenHash },
        });
    }
    async upsertFromProvider(input) {
        const safeName = (input.name?.trim() || input.email).trim();
        const byProvider = await this.prisma.user.findFirst({
            where: {
                providerId: input.providerId,
                provider: input.provider,
            },
        });
        if (byProvider) {
            return this.prisma.user.update({
                where: { id: byProvider.id },
                data: {
                    email: input.email,
                    name: safeName,
                    provider: input.provider,
                    providerId: input.providerId,
                    lastLoginAt: new Date(),
                },
            });
        }
        const byEmail = await this.prisma.user.findUnique({
            where: { email: input.email },
        });
        if (byEmail) {
            return this.prisma.user.update({
                where: { id: byEmail.id },
                data: {
                    provider: input.provider,
                    providerId: input.providerId,
                    name: safeName,
                    lastLoginAt: new Date(),
                },
            });
        }
        return this.prisma.user.create({
            data: {
                provider: input.provider,
                providerId: input.providerId,
                email: input.email,
                name: safeName,
                lastLoginAt: new Date(),
            },
        });
    }
    async upsertFromClerk(input) {
        const clerkUserId = input.clerkUserId.trim();
        if (!clerkUserId)
            return null;
        const email = input.email?.toLowerCase().trim() ?? null;
        const name = input.name?.trim() ?? email ?? 'Utilisateur';
        const existing = await this.prisma.user.findUnique({
            where: { clerkUserId },
        });
        if (existing) {
            return this.prisma.user.update({
                where: { id: existing.id },
                data: {
                    email: email ?? existing.email,
                    name,
                    lastLoginAt: new Date(),
                },
            });
        }
        if (email) {
            const byEmail = await this.prisma.user.findUnique({ where: { email } });
            if (byEmail) {
                return this.prisma.user.update({
                    where: { id: byEmail.id },
                    data: { clerkUserId, name, lastLoginAt: new Date() },
                });
            }
        }
        return this.prisma.user.create({
            data: {
                clerkUserId,
                email: email ?? `${clerkUserId}@clerk.local`,
                name,
                lastLoginAt: new Date(),
                provider: 'clerk',
            },
        });
    }
    async findByClerkUserId(clerkUserId) {
        return this.prisma.user.findUnique({ where: { clerkUserId } });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map