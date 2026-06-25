import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { CreateRequestDto } from '../common/dto';
import { RequestStatus } from '@prisma/client';

@Injectable()
export class RequestsService {
  constructor(
    private prisma: PrismaService,
    private users: UsersService,
  ) {}

  list(params?: { status?: string; q?: string }) {
    const q = params?.q?.trim();
    const status = params?.status;

    return this.prisma.request.findMany({
      where: {
        AND: [
          status && status !== 'Tous'
            ? { status: status as RequestStatus }
            : {},
          q
            ? {
                OR: [
                  { name: { contains: q, mode: 'insensitive' } },
                  { phone: { contains: q, mode: 'insensitive' } },
                ],
              }
            : {},
        ],
      },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  get(id: string) {
    return this.prisma.request.findUnique({
      where: { id },
      include: { items: true },
    });
  }

  async listMine(userId: string) {
    const user = await this.users.get(userId);
    if (!user?.phone) return [];

    return this.prisma.request.findMany({
      where: {
        OR: [
          { userId },
          {
            phone: {
              equals: user.phone.trim(),
              mode: 'insensitive',
            },
          },
        ],
      },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  create(data: CreateRequestDto, userId?: string) {
    const name = data.name?.trim();
    const phone = data.phone?.trim();
    if (!name) throw new BadRequestException('name is required');
    if (!phone) throw new BadRequestException('phone is required');
    if (!Array.isArray(data.items) || data.items.length === 0) {
      throw new BadRequestException('items are required');
    }

    const items = data.items.map((it) => {
      const productId = String(it.productId).trim();
      const productName = String(it.productName).trim();
      const qty = Number(it.qty);
      const unitPrice = it.unitPrice;
      if (!productId || !productName || qty <= 0 || unitPrice < 0) {
        throw new BadRequestException('invalid item payload');
      }
      return { productId, productName, qty, unitPrice };
    });

    return this.prisma.request.create({
      data: {
        name,
        phone,
        note: data.note?.trim() || undefined,
        ...(userId ? { user: { connect: { id: userId } } } : {}),
        items: {
          create: items,
        },
      },
      include: { items: true },
    });
  }

  updateStatus(id: string, status: string) {
    return this.prisma.request.update({
      where: { id },
      data: { status: status as any },
      include: { items: true },
    });
  }
}
