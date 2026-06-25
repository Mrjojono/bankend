import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto, UpdateProductDto } from '../common/dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  list(params?: { q?: string; category?: string }) {
    const q = params?.q?.trim();
    const category = params?.category;

    return this.prisma.product.findMany({
      where: {
        AND: [
          category && category !== 'Tous' ? { category } : {},
          q
            ? {
                OR: [
                  { name: { contains: q, mode: 'insensitive' } },
                  { description: { contains: q, mode: 'insensitive' } },
                ],
              }
            : {},
        ],
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  get(id: string) {
    return this.prisma.product.findUnique({ where: { id } });
  }

  create(data: CreateProductDto) {
    return this.prisma.product.create({ data });
  }

  update(id: string, data: UpdateProductDto) {
    return this.prisma.product.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.product.delete({ where: { id } });
  }

  async categories() {
    const rows = await this.prisma.product.findMany({
      select: { category: true },
      distinct: ['category'],
      orderBy: { category: 'asc' },
    });
    return rows.map((r) => r.category);
  }
}
