import { PrismaService } from '../prisma/prisma.service';
import { CreateVideoDto, UpdateVideoDto } from '../common/dto';
export declare class VideosService {
    private prisma;
    constructor(prisma: PrismaService);
    list(params?: {
        q?: string;
        category?: string;
    }): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        title: string;
        description: string;
        thumbnail: string;
        videoUrl: string | null;
        category: string;
        duration: number | null;
        views: number;
        author: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    get(id: string): import("@prisma/client").Prisma.Prisma__VideoClient<{
        id: string;
        title: string;
        description: string;
        thumbnail: string;
        videoUrl: string | null;
        category: string;
        duration: number | null;
        views: number;
        author: string;
        createdAt: Date;
        updatedAt: Date;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    create(data: CreateVideoDto): import("@prisma/client").Prisma.Prisma__VideoClient<{
        id: string;
        title: string;
        description: string;
        thumbnail: string;
        videoUrl: string | null;
        category: string;
        duration: number | null;
        views: number;
        author: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, data: UpdateVideoDto): import("@prisma/client").Prisma.Prisma__VideoClient<{
        id: string;
        title: string;
        description: string;
        thumbnail: string;
        videoUrl: string | null;
        category: string;
        duration: number | null;
        views: number;
        author: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__VideoClient<{
        id: string;
        title: string;
        description: string;
        thumbnail: string;
        videoUrl: string | null;
        category: string;
        duration: number | null;
        views: number;
        author: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    categories(): Promise<string[]>;
}
