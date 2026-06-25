import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateArticleDto, UpdateArticleDto } from '../common/dto';

@Injectable()
export class ArticlesService {
  constructor(private prisma: PrismaService) {}

  list(params?: { q?: string; category?: string }) {
    const q = params?.q?.trim();
    const category = params?.category;

    return this.prisma.article.findMany({
      where: {
        AND: [
          category && category !== 'Tous' ? { category } : {},
          q
            ? {
                OR: [
                  { title: { contains: q, mode: 'insensitive' } },
                  { excerpt: { contains: q, mode: 'insensitive' } },
                ],
              }
            : {},
        ],
      },
      orderBy: { publishedAt: 'desc' },
    });
  }

  get(id: string) {
    return this.prisma.article.findUnique({ where: { id } });
  }

  create(data: CreateArticleDto) {
    if (!data.publishedAt)
      throw new BadRequestException('publishedAt is required');
    if (!data.image) throw new BadRequestException('image is required');

    return this.prisma.article.create({
      data: {
        ...data,
        publishedAt: new Date(data.publishedAt),
        content: data.content || '',
      },
    });
  }

  update(id: string, data: UpdateArticleDto) {
    const { publishedAt, ...rest } = data;
    return this.prisma.article.update({
      where: { id },
      data: {
        ...rest,
        ...(publishedAt ? { publishedAt: new Date(publishedAt) } : {}),
      },
    });
  }

  remove(id: string) {
    return this.prisma.article.delete({ where: { id } });
  }

  async categories() {
    const rows = await this.prisma.article.findMany({
      select: { category: true },
      distinct: ['category'],
      orderBy: { category: 'asc' },
    });
    return rows.map((r) => r.category);
  }
}
