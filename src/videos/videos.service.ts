import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVideoDto, UpdateVideoDto } from '../common/dto';

@Injectable()
export class VideosService {
  constructor(private prisma: PrismaService) {}

  list(params?: { q?: string; category?: string }) {
    const q = params?.q?.trim();
    const category = params?.category;

    return this.prisma.video.findMany({
      where: {
        AND: [
          category && category !== 'Tous' ? { category } : {},
          q
            ? {
                OR: [
                  { title: { contains: q, mode: 'insensitive' } },
                  { author: { contains: q, mode: 'insensitive' } },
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
    return this.prisma.video.findUnique({ where: { id } });
  }

  create(data: CreateVideoDto) {
    return this.prisma.video.create({
      data: {
        ...data,
        duration: data.duration ? Number(data.duration) : undefined,
      },
    });
  }

  update(id: string, data: UpdateVideoDto) {
    return this.prisma.video.update({
      where: { id },
      data: {
        ...data,
        duration: data.duration ? Number(data.duration) : undefined,
      },
    });
  }

  remove(id: string) {
    return this.prisma.video.delete({ where: { id } });
  }

  async categories() {
    const rows = await this.prisma.video.findMany({
      select: { category: true },
      distinct: ['category'],
      orderBy: { category: 'asc' },
    });
    return rows.map((r) => r.category);
  }
}
