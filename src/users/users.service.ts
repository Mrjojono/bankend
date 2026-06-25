import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateUserDto } from '../common/dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  list(params?: { q?: string; role?: string }) {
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

  get(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });
  }

  update(id: string, data: UpdateUserDto) {
    return this.prisma.user.update({ where: { id }, data });
  }

  createLocalUser(input: {
    email: string;
    name: string;
    passwordHash: string;
    phone?: string;
    emailVerificationTokenHash?: string;
    emailVerificationExpiresAt?: Date;
  }) {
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

  findByEmailVerificationToken(tokenHash: string) {
    return this.prisma.user.findFirst({
      where: { emailVerificationTokenHash: tokenHash },
    });
  }

  findByResetPasswordToken(tokenHash: string) {
    return this.prisma.user.findFirst({
      where: { resetPasswordTokenHash: tokenHash },
    });
  }

  async upsertFromProvider(input: {
    provider: string;
    providerId: string;
    email: string;
    name?: string;
    image?: string;
  }) {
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

  async upsertFromClerk(input: {
    clerkUserId: string;
    email?: string;
    name?: string;
    image?: string;
  }) {
    const clerkUserId = input.clerkUserId.trim();
    if (!clerkUserId) return null;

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

  async findByClerkUserId(clerkUserId: string) {
    return this.prisma.user.findUnique({ where: { clerkUserId } });
  }
}
